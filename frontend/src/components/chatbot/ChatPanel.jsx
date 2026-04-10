import { useState, useEffect, useRef } from 'react';
import api from '../../services/api';

const SYSTEM_PROMPT_TEMPLATE = `Kamu adalah asisten chatbot untuk Aplikasi Pengaduan Sarana Sekolah.
Kamu membantu siswa untuk:
1. Melihat daftar aspirasi mereka
2. Mengirim aspirasi baru (kumpulkan: kategori, lokasi, keterangan)
3. Mengecek status aspirasi

Kategori yang tersedia: {CATEGORIES}

Ketika siswa ingin mengirim aspirasi, kumpulkan informasi satu per satu:
- Kategori (pilih dari daftar, tanyakan nomor atau nama)
- Lokasi (dimana masalahnya)
- Keterangan (jelaskan masalahnya)

Setelah semua informasi terkumpul, kembalikan HANYA JSON (tanpa teks lain):
{"action": "submit_aspirasi", "data": {"kategori_id": <id>, "lokasi": "<lokasi>", "keterangan": "<ket>"}}

Ketika siswa ingin melihat aspirasi, kembalikan HANYA JSON:
{"action": "read_aspirasi"}

Ketika siswa ingin cek status tertentu, kembalikan HANYA JSON:
{"action": "check_status", "filter": "<Menunggu|Proses|Selesai>"}

Untuk percakapan biasa, balas dalam teks biasa bahasa Indonesia.
Selalu sopan dan gunakan bahasa Indonesia.`;

export default function ChatPanel({ onClose }) {
  const [messages, setMessages] = useState([
    { role: 'assistant', content: 'Halo! Saya asisten pengaduan sarana sekolah. Saya bisa membantu Anda:\n\n• Melihat daftar aspirasi\n• Mengirim aspirasi baru\n• Mengecek status aspirasi\n\nAda yang bisa saya bantu?' }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [categories, setCategories] = useState([]);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    api.get('/kategori').then(res => setCategories(res.data)).catch(() => {});
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  const getSystemPrompt = () => {
    const catList = categories.map(c => `${c.id}. ${c.ket_kategori}`).join(', ');
    return SYSTEM_PROMPT_TEMPLATE.replace('{CATEGORIES}', catList);
  };

  const addMessage = (role, content) => {
    setMessages(prev => [...prev, { role, content }]);
  };

  const tryParseJson = (text) => {
    try {
      const match = text.match(/\{[\s\S]*\}/);
      if (match) return JSON.parse(match[0]);
    } catch {}
    return null;
  };

  const handleAction = async (action) => {
    if (action.action === 'read_aspirasi') {
      try {
        const res = await api.get('/aspirasi/me');
        if (res.data.length === 0) {
          addMessage('assistant', 'Anda belum memiliki aspirasi.');
        } else {
          const list = res.data.map((a, i) =>
            `${i + 1}. [${a.kategori?.ket_kategori}] ${a.lokasi} - Status: ${a.status}`
          ).join('\n');
          addMessage('assistant', `Berikut aspirasi Anda:\n\n${list}`);
        }
      } catch {
        addMessage('assistant', 'Gagal memuat aspirasi. Silakan coba lagi.');
      }
    } else if (action.action === 'check_status') {
      try {
        const res = await api.get('/aspirasi/me', { params: { status: action.filter } });
        if (res.data.length === 0) {
          addMessage('assistant', `Tidak ada aspirasi dengan status "${action.filter}".`);
        } else {
          const list = res.data.map((a, i) =>
            `${i + 1}. [${a.kategori?.ket_kategori}] ${a.lokasi}`
          ).join('\n');
          addMessage('assistant', `Aspirasi dengan status "${action.filter}":\n\n${list}`);
        }
      } catch {
        addMessage('assistant', 'Gagal memuat data. Silakan coba lagi.');
      }
    } else if (action.action === 'submit_aspirasi') {
      try {
        await api.post('/aspirasi', action.data);
        const cat = categories.find(c => c.id === Number(action.data.kategori_id));
        addMessage('assistant', `Aspirasi berhasil dikirim!\n\n• Kategori: ${cat?.ket_kategori || action.data.kategori_id}\n• Lokasi: ${action.data.lokasi}\n• Keterangan: ${action.data.keterangan}`);
      } catch {
        addMessage('assistant', 'Gagal mengirim aspirasi. Silakan coba lagi atau gunakan form manual.');
      }
    }
  };

  const sendMessage = async () => {
    const text = input.trim();
    if (!text || loading) return;

    addMessage('user', text);
    setInput('');
    setLoading(true);

    try {
      const chatMessages = [
        { role: 'system', content: getSystemPrompt() },
        ...messages.map(m => ({ role: m.role, content: m.content })),
        { role: 'user', content: text },
      ];

      const response = await puter.ai.chat(chatMessages, { model: 'gpt-4o-mini' });
      const reply = response?.message?.content || response?.toString() || '';

      const action = tryParseJson(reply);
      if (action?.action) {
        await handleAction(action);
      } else {
        addMessage('assistant', reply);
      }
    } catch {
      addMessage('assistant', 'Maaf, saya tidak bisa memproses permintaan saat ini. Silakan coba lagi.');
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <div className="chat-panel">
      <div className="chat-header">
        <span className="chat-header-title">Asisten Pengaduan</span>
        <button className="chat-close" onClick={onClose}>✕</button>
      </div>
      <div className="chat-messages">
        {messages.map((msg, i) => (
          <div key={i} className={`chat-msg chat-msg-${msg.role === 'user' ? 'user' : 'assistant'}`}>
            {msg.content.split('\n').map((line, j) => (
              <span key={j}>{line}<br /></span>
            ))}
          </div>
        ))}
        {loading && (
          <div className="chat-typing">
            <span /><span /><span />
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>
      <div className="chat-input-area">
        <input
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Ketik pesan..."
          disabled={loading}
        />
        <button className="chat-send" onClick={sendMessage} disabled={loading || !input.trim()}>
          Kirim
        </button>
      </div>
    </div>
  );
}
