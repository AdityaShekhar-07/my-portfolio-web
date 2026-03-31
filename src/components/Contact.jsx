// Replace your first two lines with these:
import { db } from '../firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { motion } from 'framer-motion';

export default function Contact() {
  const sendData = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    
    try {
      // This creates a 'messages' collection automatically if it doesn't exist
      await addDoc(collection(db, "messages"), {
        name: formData.get('name'),
        email: formData.get('email'),
        message: formData.get('message'),
        sentAt: serverTimestamp(), // Adds a global timestamp
      });
      
      alert("Quest Progress Saved to Cloud!");
      e.target.reset(); // Clears the form
    } catch (err) {
      console.error("Error saving quest:", err);
      alert("Connection Error. Check console.");
    }
  };

  return (
    <section className="py-24 bg-gaming-dark px-6">
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        className="max-w-4xl mx-auto grid md:grid-cols-2 gap-12 border border-white/10 p-12 bg-gaming-card rounded-3xl"
      >
        <div>
          <h2 className="text-5xl font-black text-white mb-6 uppercase leading-tight">Save <br /><span className="text-gaming-purple italic">Progress</span></h2>
          <p className="text-gray-400 font-mono text-sm leading-relaxed mb-8">
            Linking your terminal to mine for future collaborations. Ensure your communication protocols are clear.
          </p>
          <div className="p-4 border-l-2 border-gaming-neon bg-white/5">
            <p className="text-xs text-gaming-neon font-mono">STATUS: ONLINE</p>
          </div>
        </div>
        <form onSubmit={sendData} className="space-y-4">
          <input name="name" placeholder="PLAYER_NAME" className="w-full bg-black border border-white/10 p-4 text-white outline-none focus:border-gaming-purple" required />
          <input name="email" type="email" placeholder="EMAIL_PROTOCOL" className="w-full bg-black border border-white/10 p-4 text-white outline-none focus:border-gaming-purple" required />
          <textarea name="message" placeholder="TRANSMISSION_BODY" className="w-full bg-black border border-white/10 p-4 text-white h-32 outline-none focus:border-gaming-purple" required />
          <button className="w-full bg-gaming-purple py-4 font-bold text-white uppercase tracking-tighter hover:bg-white hover:text-black transition-all shadow-[0_0_20px_rgba(188,19,254,0.3)]">
            Send Data
          </button>
        </form>
      </motion.div>
    </section>
  );
}