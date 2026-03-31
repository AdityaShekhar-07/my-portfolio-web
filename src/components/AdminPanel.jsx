import { useState } from 'react';
import { db } from '../firebase';
import { doc, updateDoc, collection, getDocs, query, orderBy } from 'firebase/firestore';
import { Settings, X, ShieldAlert, Save, MessageSquare, Edit3 } from 'lucide-react';

export default function AdminPanel({ currentData }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isAuth, setIsAuth] = useState(false);
  const [pass, setPass] = useState("");
  const [activeTab, setActiveTab] = useState('edit');
  const [messages, setMessages] = useState([]);
  const [editData, setEditData] = useState(currentData);

  const fetchMessages = async () => {
    const q = query(collection(db, "messages"), orderBy("sentAt", "desc"));
    const querySnapshot = await getDocs(q);
    const data = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    setMessages(data);
  };

  const checkPass = (e) => {
    e.preventDefault();
    if (pass === "Aditya@2007") {
      setIsAuth(true);
      fetchMessages();
    } else {
      alert("KEY_INCORRECT");
    }
  };

  const handleUpdate = async () => {
    try {
      const docRef = doc(db, "content", "portfolio_info");
      await updateDoc(docRef, editData);
      alert("SYNC_COMPLETE");
      window.location.reload();
    } catch (err) {
      alert("ERROR");
    }
  };

  return (
    <>
      <button onClick={() => setIsOpen(true)} className="fixed bottom-8 right-8 z-[60] p-4 bg-gaming-card border border-gaming-neon text-gaming-neon rounded-full hover:scale-110 transition-all">
        <Settings size={24} />
      </button>

      {isOpen && (
        <div className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-xl flex items-center justify-center p-4">
          <div className="w-full max-w-5xl bg-[#0d0d0d] border border-white/10 rounded flex flex-col h-[85vh] overflow-hidden shadow-2xl">
            
            {/* Header */}
            <div className="p-6 border-b border-white/5 flex justify-between items-center bg-gaming-card">
              <h2 className="text-white font-mono uppercase text-sm tracking-widest">Main_Console_v2.0</h2>
              <button onClick={() => setIsOpen(false)} className="text-gray-500 hover:text-white"><X size={24} /></button>
            </div>

            {!isAuth ? (
              <div className="flex-1 flex items-center justify-center">
                <form onSubmit={checkPass} className="w-full max-w-md text-center p-10">
                  <ShieldAlert className="mx-auto mb-6 text-gaming-purple" size={60} />
                  <input 
                    type="password"
                    placeholder="ENCRYPTION_KEY"
                    onChange={(e) => setPass(e.target.value)}
                    className="w-full bg-black border border-white/10 p-4 text-gaming-neon font-mono text-center outline-none focus:border-gaming-neon mb-4"
                  />
                  <button type="submit" className="w-full py-4 bg-gaming-neon text-black font-bold uppercase">Decrypt</button>
                </form>
              </div>
            ) : (
              <div className="flex flex-1 overflow-hidden">
                {/* Sidebar */}
                <div className="w-20 md:w-64 border-r border-white/5 bg-black p-4 space-y-2">
                  <button 
                    onClick={() => setActiveTab('edit')}
                    className={`w-full p-4 flex items-center gap-3 font-mono text-xs uppercase transition-all border-l-2 ${
                      activeTab === 'edit' ? 'bg-gaming-neon/10 border-gaming-neon text-gaming-neon' : 'border-transparent text-gray-500'
                    }`}
                  >
                    <Edit3 size={18} /> <span className="hidden md:inline">Edit_Site</span>
                  </button>
                  <button 
                    onClick={() => setActiveTab('messages')}
                    className={`w-full p-4 flex items-center gap-3 font-mono text-xs uppercase transition-all border-l-2 ${
                      activeTab === 'messages' ? 'bg-gaming-purple/10 border-gaming-purple text-gaming-purple' : 'border-transparent text-gray-500'
                    }`}
                  >
                    <MessageSquare size={18} /> <span className="hidden md:inline">Transmissions</span>
                  </button>
                </div>

                {/* Content */}
                <div className="flex-1 overflow-y-auto p-10 bg-black/40">
                  {activeTab === 'edit' ? (
                    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2">
                      <div>
                        <label className="text-[10px] text-gray-600 uppercase mb-2 block font-mono">Hero_Title</label>
                        <input value={editData.heroTitle} onChange={(e)=>setEditData({...editData, heroTitle: e.target.value})} className="w-full bg-gaming-card border border-white/5 p-4 text-white font-bold" />
                      </div>
                      <div>
                        <label className="text-[10px] text-gray-600 uppercase mb-2 block font-mono">Bio_Stream</label>
                        <textarea value={editData.bio} onChange={(e)=>setEditData({...editData, bio: e.target.value})} className="w-full bg-gaming-card border border-white/5 p-4 text-white h-32" />
                      </div>
                      <div>
                        <label className="text-[10px] text-gray-600 uppercase mb-2 block font-mono">Skill_Array (Comma Separated)</label>
                        <input value={editData.skills.join(', ')} onChange={(e)=>setEditData({...editData, skills: e.target.value.split(',').map(s=>s.trim())})} className="w-full bg-gaming-card border border-white/5 p-4 text-white font-mono" />
                      </div>
                      <button onClick={handleUpdate} className="w-full bg-white text-black py-5 font-black uppercase tracking-[0.4em] hover:bg-gaming-neon transition-all flex items-center justify-center gap-2">
                        <Save size={20}/> Sync_Database
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {messages.map((msg) => (
                        <div key={msg.id} className="p-6 bg-gaming-card border border-white/5 group hover:border-gaming-purple">
                          <p className="text-gaming-purple font-bold uppercase text-xs mb-2">{msg.name}</p>
                          <p className="text-gray-400 text-sm mb-4">{msg.message}</p>
                          <p className="text-[9px] text-gray-700 font-mono uppercase">{msg.email}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}