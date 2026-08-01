"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { Plus, Trash2, Edit2, Save, X, Loader2 } from "lucide-react";
import FileUpload from "@/components/admin/FileUpload";
import PageTransition from "@/components/admin/PageTransition";
import { motion, AnimatePresence } from "framer-motion";

export default function ActivitiesAdmin() {
  const [activities, setActivities] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState<string | null>(null);
  const supabase = createClient();

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    photo_url: "",
    photo_position: "center",
    date_taken: "",
    order_index: 0
  });

  const loadActivities = async () => {
    setLoading(true);
    const { data } = await supabase.from('activities').select('*').order('order_index', { ascending: true });
    if (data) setActivities(data);
    setLoading(false);
  };

  useEffect(() => {
    loadActivities();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (editingId) {
      await supabase.from('activities').update(formData).eq('id', editingId);
    } else {
      await supabase.from('activities').insert([formData]);
    }
    setEditingId(null);
    setFormData({ title: "", description: "", photo_url: "", photo_position: "center", date_taken: "", order_index: 0 });
    loadActivities();
  };

  const handleEdit = (item: any) => {
    setEditingId(item.id);
    setFormData({
      title: item.title,
      description: item.description,
      photo_url: item.photo_url,
      photo_position: item.photo_position || "center",
      date_taken: item.date_taken || "",
      order_index: item.order_index
    });
  };

  const handleDelete = async (id: string) => {
    if (confirm("Are you sure you want to delete this activity?")) {
      await supabase.from('activities').delete().eq('id', id);
      loadActivities();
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
          <h1 className="text-2xl font-bold" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>Activities</h1>
          <p className="text-[#8888a8] text-sm mt-1">Manage your activities and events.</p>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Form */}
        <div className="lg:col-span-1">
          <form onSubmit={handleSubmit} className="glass-card rounded-2xl p-6 sticky top-8" style={{ border: "1px solid rgba(255,255,255,0.08)" }}>
            <h2 className="text-lg font-bold mb-4">{editingId ? 'Edit Activity' : 'Add New Activity'}</h2>
            
            <div className="space-y-4">
              <div>
                <label className="block text-xs text-[#8888a8] mb-1">Title</label>
                <input type="text" value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} className={inputClass} style={inputStyle} required />
              </div>
              
              <FileUpload 
                label="Photo" 
                value={formData.photo_url}
                onUpload={(url) => setFormData({...formData, photo_url: url})}
                folder="activities"
              />

              <div>
                <label className="block text-xs text-[#8888a8] mb-1">Photo Focus Position</label>
                <select 
                  value={formData.photo_position} 
                  onChange={e => setFormData({...formData, photo_position: e.target.value})} 
                  className={inputClass} style={inputStyle}
                >
                  <option value="center" className="bg-[#111118]">Center (Default)</option>
                  <option value="top" className="bg-[#111118]">Top</option>
                  <option value="bottom" className="bg-[#111118]">Bottom</option>
                  <option value="left" className="bg-[#111118]">Left</option>
                  <option value="right" className="bg-[#111118]">Right</option>
                </select>
              </div>

              <div>
                <label className="block text-xs text-[#8888a8] mb-1">Description</label>
                <textarea value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} className={inputClass} style={{...inputStyle, minHeight: '80px'}} required />
              </div>
              <div>
                <label className="block text-xs text-[#8888a8] mb-1">Date</label>
                <input type="date" value={formData.date_taken} onChange={e => setFormData({...formData, date_taken: e.target.value})} className={inputClass} style={inputStyle} />
              </div>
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
                <button type="button" onClick={() => { setEditingId(null); setFormData({ title: "", description: "", photo_url: "", photo_position: "center", date_taken: "", order_index: 0 }); }} className="px-4 rounded-xl border flex items-center justify-center text-sm" style={{ borderColor: 'rgba(255,255,255,0.1)' }}>
                  <X size={14} />
                </button>
              )}
            </div>
          </form>
        </div>

        {/* List */}
        <div className="lg:col-span-2">
          {loading && activities.length === 0 ? (
            <div className="flex items-center justify-center h-64 text-[#8888a8]">
              <Loader2 className="animate-spin mr-2" size={24} /> Loading...
            </div>
          ) : (
            <div className="glass-card rounded-2xl overflow-hidden" style={{ border: "1px solid rgba(255,255,255,0.08)" }}>
              <table className="w-full text-left text-sm">
                <thead className="bg-[#ffffff05] border-b" style={{ borderColor: "rgba(255,255,255,0.08)" }}>
                  <tr>
                    <th className="px-4 py-3 font-medium text-[#8888a8]">Photo</th>
                    <th className="px-4 py-3 font-medium text-[#8888a8]">Title</th>
                    <th className="px-4 py-3 font-medium text-[#8888a8]">Date</th>
                    <th className="px-4 py-3 font-medium text-[#8888a8] text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#ffffff08]">
                  <AnimatePresence>
                  {activities.map(item => (
                    <motion.tr 
                      key={item.id} 
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.2 }}
                      className="hover:bg-[#ffffff03]"
                    >
                      <td className="px-4 py-3">
                        {item.photo_url && (
                          /* eslint-disable-next-line @next/next/no-img-element */
                          <img src={item.photo_url} alt={item.title} className="w-10 h-10 rounded-lg object-cover" />
                        )}
                      </td>
                      <td className="px-4 py-3 font-medium">{item.title}</td>
                      <td className="px-4 py-3 text-[#8888a8]">{item.date_taken}</td>
                      <td className="px-4 py-3 text-right">
                        <div className="flex justify-end gap-2">
                          <button onClick={() => handleEdit(item)} className="p-1.5 rounded-lg hover:bg-[#ffffff10] text-[#4f9dff] transition-colors"><Edit2 size={14} /></button>
                          <button onClick={() => handleDelete(item.id)} className="p-1.5 rounded-lg hover:bg-[#ffffff10] text-red-400 transition-colors"><Trash2 size={14} /></button>
                        </div>
                      </td>
                    </motion.tr>
                  ))}
                  </AnimatePresence>
                  {activities.length === 0 && !loading && (
                    <motion.tr initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                      <td colSpan={4} className="px-4 py-12 text-center text-[#8888a8]">No activities added yet.</td>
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
