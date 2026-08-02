"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { Trash2, Edit2, Save, X, Music as MusicIcon, Loader2, FolderInput } from "lucide-react";
import FileUpload from "@/components/admin/FileUpload";
import PageTransition from "@/components/admin/PageTransition";
import BulkMusicImport from "@/components/admin/BulkMusicImport";
import { motion, AnimatePresence } from "framer-motion";
import { Input } from "@/components/admin/ui/Input";
import { Label } from "@/components/admin/ui/Label";
import { Button } from "@/components/admin/ui/Button";

export default function MusicAdmin() {
  const [musicList, setMusicList] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [bulkMode, setBulkMode] = useState(false);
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
    setSaving(true);
    if (editingId) {
      await supabase.from('music').update(formData).eq('id', editingId);
    } else {
      await supabase.from('music').insert([formData]);
    }
    setEditingId(null);
    setFormData({ title: "", artist: "", audio_url: "", cover_url: "", order_index: 0 });
    await loadMusic();
    setSaving(false);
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

  return (
    <PageTransition>
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>Music</h1>
          <p className="text-[#8888a8] text-sm mt-1">Manage background music for your site.</p>
        </div>
        <button
          type="button"
          onClick={() => setBulkMode((v) => !v)}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200
            ${
              bulkMode
                ? "bg-[#a78bfa20] text-[#a78bfa] border border-[#a78bfa40] hover:bg-[#a78bfa30]"
                : "bg-gradient-to-r from-[#4f9dff20] to-[#a78bfa20] text-white border border-[#ffffff15] hover:border-[#4f9dff40]"
            }`}
        >
          <FolderInput size={16} />
          {bulkMode ? "Single Entry" : "Bulk Import"}
        </button>
      </div>

      {/* Bulk Import Panel */}
      <AnimatePresence>
        {bulkMode && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            className="mb-8 glass-card rounded-2xl p-6 md:p-8"
            style={{ border: "1px solid rgba(167,139,250,0.2)" }}
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 rounded-xl bg-[#a78bfa15]">
                <FolderInput size={20} className="text-[#a78bfa]" />
              </div>
              <div>
                <h2 className="text-lg font-bold">Bulk Import</h2>
                <p className="text-[#8888a8] text-xs mt-0.5">Pilih banyak file audio sekaligus. Title &amp; artist diambil otomatis dari nama file.</p>
              </div>
            </div>
            <BulkMusicImport
              onImportComplete={() => {
                setBulkMode(false);
                loadMusic();
              }}
              onCancel={() => setBulkMode(false)}
            />
          </motion.div>
        )}
      </AnimatePresence>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Form */}
        <div className="lg:col-span-1">
          <form onSubmit={handleSubmit} className="glass-card rounded-2xl p-6 md:p-8 sticky top-8" style={{ border: "1px solid rgba(255,255,255,0.08)" }}>
            <h2 className="text-lg font-bold mb-6">{editingId ? 'Edit Track' : 'Add New Track'}</h2>
            
            <div className="space-y-5">
              <div>
                <Label required>Title</Label>
                <Input 
                  value={formData.title} 
                  onChange={e => setFormData({...formData, title: e.target.value})} 
                  required 
                  placeholder="Song Title"
                />
              </div>
              
              <div>
                <Label required>Artist</Label>
                <Input 
                  value={formData.artist} 
                  onChange={e => setFormData({...formData, artist: e.target.value})} 
                  required 
                  placeholder="Artist Name"
                />
              </div>

              <div className="pt-2">
                <FileUpload 
                  label="Audio File (MP3/WAV)" 
                  value={formData.audio_url}
                  onUpload={(url) => setFormData({...formData, audio_url: url})}
                  folder="music"
                  accept="audio/*"
                  type="audio"
                />
              </div>

              <div className="pt-2">
                <FileUpload 
                  label="Cover Art (Optional)" 
                  value={formData.cover_url}
                  onUpload={(url) => setFormData({...formData, cover_url: url})}
                  folder="music/covers"
                />
              </div>

              <div>
                <Label>Order</Label>
                <Input 
                  type="number" 
                  value={formData.order_index} 
                  onChange={e => setFormData({...formData, order_index: parseInt(e.target.value)})} 
                />
              </div>
            </div>

            <div className="mt-8 flex gap-3">
              <Button type="submit" isLoading={saving} className="flex-1">
                <Save size={16} /> {editingId ? 'Update' : 'Add'}
              </Button>
              {editingId && (
                <Button type="button" variant="ghost" onClick={() => { setEditingId(null); setFormData({ title: "", artist: "", audio_url: "", cover_url: "", order_index: 0 }); }} className="px-4">
                  <X size={16} />
                </Button>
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
              <div className="overflow-x-auto custom-scrollbar">
                <table className="w-full text-left text-sm whitespace-nowrap">
                  <thead className="bg-[#ffffff05] border-b" style={{ borderColor: "rgba(255,255,255,0.08)" }}>
                    <tr>
                      <th className="px-6 py-4 font-medium text-[#8888a8]">Track</th>
                      <th className="px-6 py-4 font-medium text-[#8888a8]">Audio</th>
                      <th className="px-6 py-4 font-medium text-[#8888a8] text-right">Actions</th>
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
                        className="hover:bg-[#ffffff03] group transition-colors"
                      >
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-4">
                            {item.cover_url ? (
                              /* eslint-disable-next-line @next/next/no-img-element */
                              <img src={item.cover_url} alt={item.title} className="w-12 h-12 rounded-lg object-cover" />
                            ) : (
                              <div className="w-12 h-12 rounded-lg bg-[#ffffff0a] flex items-center justify-center text-[#4f9dff]">
                                <MusicIcon size={18} />
                              </div>
                            )}
                            <div>
                              <div className="font-medium text-gray-200">{item.title}</div>
                              <div className="text-xs text-[#8888a8] mt-1">{item.artist}</div>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          {item.audio_url ? (
                            <audio controls className="h-9 max-w-[220px]" src={item.audio_url} />
                          ) : <span className="text-gray-500 italic">No audio</span>}
                        </td>
                        <td className="px-6 py-4 text-right">
                          <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                            <button onClick={() => handleEdit(item)} className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-[#4f9dff] transition-colors"><Edit2 size={14} /></button>
                            <button onClick={() => handleDelete(item.id)} className="p-2 rounded-lg bg-white/5 hover:bg-red-500/20 text-red-400 transition-colors"><Trash2 size={14} /></button>
                          </div>
                        </td>
                      </motion.tr>
                    ))}
                    </AnimatePresence>
                    {musicList.length === 0 && !loading && (
                      <motion.tr initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                        <td colSpan={3} className="px-6 py-12 text-center text-[#8888a8]">No music added yet.</td>
                      </motion.tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </div>
    </PageTransition>
  );
}
