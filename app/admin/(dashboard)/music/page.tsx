"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { Plus, Trash2, Edit2, Save, X, Music as MusicIcon, Loader2 } from "lucide-react";
import FileUpload from "@/components/admin/FileUpload";
import PageTransition from "@/components/admin/PageTransition";
import { motion, AnimatePresence } from "framer-motion";

export default function MusicAdmin() {
  const [musicList, setMusicList] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState<string | null>(null);
  const supabase = createClient();

  const [formData, setFormData] = useState({
    title: "",
    artist: "",
    audio_url: "",
    cover_url: "",
    order_index: 0
  });

  const loadMusic = async () => {
    setLoading(true);
    const { data } = await supabase.from('music').select('*').order('order_index', { ascending: true });
    if (data) setMusicList(data);
    setLoading(false);
  };

  useEffect(() => {
    loadMusic();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (editingId) {
      await supabase.from('music').update(formData).eq('id', editingId);
    } else {
      await supabase.from('music').insert([formData]);
    }
    setEditingId(null);
    setFormData({ title: "", artist: "", audio_url: "", cover_url: "", order_index: 0 });
    loadMusic();
  };

  const handleEdit = (item: any) => {
    setEditingId(item.id);
    setFormData({
      title: item.title,
      artist: item.artist,
      audio_url: item.audio_url,
      cover_url: item.cover_url || "",
      order_index: item.order_index
    });
  };

  const handleDelete = async (id: string) => {
    if (confirm("Are you sure you want to delete this track?")) {
      await supabase.from('music').delete().eq('id', id);
      loadMusic();
    }
  };

  const inputClass = "w-full px-3 py-2 rounded-lg text-sm outline-none transition-all duration-200 focus:ring-0";
  const inputStyle = {
    background: "rgba(255,255,255,0.03)",
    border: "1px solid rgba(255,255,255,0.08)",
    color: "#f0f0f8",
  };

  return (
    <PageTransition>
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>Music</h1>
          <p className="text-[#8888a8] text-sm mt-1">Manage background music for your site.</p>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Form */}
        <div className="lg:col-span-1">
          <form onSubmit={handleSubmit} className="glass-card rounded-2xl p-6 sticky top-8" style={{ border: "1px solid rgba(255,255,255,0.08)" }}>
            <h2 className="text-lg font-bold mb-4">{editingId ? 'Edit Track' : 'Add New Track'}</h2>
            
            <div className="space-y-4">
              <div>
                <label className="block text-xs text-[#8888a8] mb-1">Title</label>
                <input type="text" value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} className={inputClass} style={inputStyle} required />
              </div>
              
              <div>
                <label className="block text-xs text-[#8888a8] mb-1">Artist</label>
                <input type="text" value={formData.artist} onChange={e => setFormData({...formData, artist: e.target.value})} className={inputClass} style={inputStyle} required />
              </div>

              <FileUpload 
                label="Audio File (MP3/WAV)" 
                value={formData.audio_url}
                onUpload={(url) => setFormData({...formData, audio_url: url})}
                folder="music"
                accept="audio/*"
                type="audio"
              />

              <FileUpload 
                label="Cover Art (Optional)" 
                value={formData.cover_url}
                onUpload={(url) => setFormData({...formData, cover_url: url})}
                folder="music/covers"
              />

              <div>
                <label className="block text-xs text-[#8888a8] mb-1">Order</label>
                <input type="number" value={formData.order_index} onChange={e => setFormData({...formData, order_index: parseInt(e.target.value)})} className={inputClass} style={inputStyle} />
              </div>
            </div>

            <div className="mt-6 flex gap-2">
              <button type="submit" className="btn-primary flex-1 justify-center py-2 text-sm">
                <Save size={14} /> {editingId ? 'Update' : 'Add'}
              </button>
              {editingId && (
                <button type="button" onClick={() => { setEditingId(null); setFormData({ title: "", artist: "", audio_url: "", cover_url: "", order_index: 0 }); }} className="px-4 rounded-xl border flex items-center justify-center text-sm" style={{ borderColor: 'rgba(255,255,255,0.1)' }}>
                  <X size={14} />
                </button>
              )}
            </div>
          </form>
        </div>

        {/* List */}
        <div className="lg:col-span-2">
          {loading && musicList.length === 0 ? (
            <div className="flex items-center justify-center h-64 text-[#8888a8]">
              <Loader2 className="animate-spin mr-2" size={24} /> Loading...
            </div>
          ) : (
            <div className="glass-card rounded-2xl overflow-hidden" style={{ border: "1px solid rgba(255,255,255,0.08)" }}>
              <table className="w-full text-left text-sm">
                <thead className="bg-[#ffffff05] border-b" style={{ borderColor: "rgba(255,255,255,0.08)" }}>
                  <tr>
                    <th className="px-4 py-3 font-medium text-[#8888a8]">Track</th>
                    <th className="px-4 py-3 font-medium text-[#8888a8]">Audio</th>
                    <th className="px-4 py-3 font-medium text-[#8888a8] text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#ffffff08]">
                  <AnimatePresence>
                  {musicList.map(item => (
                    <motion.tr 
                      key={item.id} 
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.2 }}
                      className="hover:bg-[#ffffff03]"
                    >
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-3">
                          {item.cover_url ? (
                            /* eslint-disable-next-line @next/next/no-img-element */
                            <img src={item.cover_url} alt={item.title} className="w-10 h-10 rounded-lg object-cover" />
                          ) : (
                            <div className="w-10 h-10 rounded-lg bg-[#ffffff0a] flex items-center justify-center text-[#4f9dff]">
                              <MusicIcon size={16} />
                            </div>
                          )}
                          <div>
                            <div className="font-medium">{item.title}</div>
                            <div className="text-xs text-[#8888a8]">{item.artist}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        {item.audio_url ? (
                          <audio controls className="h-8 max-w-[200px]" src={item.audio_url} />
                        ) : 'No audio'}
                      </td>
                      <td className="px-4 py-3 text-right">
                        <div className="flex justify-end gap-2">
                          <button onClick={() => handleEdit(item)} className="p-1.5 rounded-lg hover:bg-[#ffffff10] text-[#4f9dff] transition-colors"><Edit2 size={14} /></button>
                          <button onClick={() => handleDelete(item.id)} className="p-1.5 rounded-lg hover:bg-[#ffffff10] text-red-400 transition-colors"><Trash2 size={14} /></button>
                        </div>
                      </td>
                    </motion.tr>
                  ))}
                  </AnimatePresence>
                  {musicList.length === 0 && !loading && (
                    <motion.tr initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                      <td colSpan={3} className="px-4 py-12 text-center text-[#8888a8]">No music added yet.</td>
                    </motion.tr>
                  )}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </PageTransition>
  );
}
