"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { Plus, Trash2, Edit2, Save, X, Loader2 } from "lucide-react";
import FileUpload from "@/components/admin/FileUpload";
import PageTransition from "@/components/admin/PageTransition";
import { motion, AnimatePresence } from "framer-motion";
import { Input } from "@/components/admin/ui/Input";
import { Textarea } from "@/components/admin/ui/Textarea";
import { Label } from "@/components/admin/ui/Label";
import { Button } from "@/components/admin/ui/Button";

export default function ActivitiesAdmin() {
  const [activities, setActivities] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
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
    setSaving(true);
    if (editingId) {
      await supabase.from('activities').update(formData).eq('id', editingId);
    } else {
      await supabase.from('activities').insert([formData]);
    }
    setEditingId(null);
    setFormData({ title: "", description: "", photo_url: "", photo_position: "center", date_taken: "", order_index: 0 });
    await loadActivities();
    setSaving(false);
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
          <form onSubmit={handleSubmit} className="glass-card rounded-2xl p-6 md:p-8 sticky top-8" style={{ border: "1px solid rgba(255,255,255,0.08)" }}>
            <h2 className="text-lg font-bold mb-6">{editingId ? 'Edit Activity' : 'Add New Activity'}</h2>
            
            <div className="space-y-5">
              <div>
                <Label required>Title</Label>
                <Input 
                  value={formData.title} 
                  onChange={e => setFormData({...formData, title: e.target.value})} 
                  required 
                  placeholder="Beach Cleanup"
                />
              </div>
              
              <div className="pt-2">
                <FileUpload 
                  label="Photo" 
                  value={formData.photo_url}
                  onUpload={(url) => setFormData({...formData, photo_url: url})}
                  folder="activities"
                />
              </div>

              <div>
                <Label>Photo Focus Position</Label>
                <select 
                  value={formData.photo_position} 
                  onChange={e => setFormData({...formData, photo_position: e.target.value})} 
                  className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all duration-300 bg-[#ffffff05] border border-[#ffffff10] text-[#f0f0f8] focus:border-[#4f9dff] focus:bg-[#ffffff08]"
                >
                  <option value="center" className="bg-[#111118]">Center (Default)</option>
                  <option value="top" className="bg-[#111118]">Top</option>
                  <option value="bottom" className="bg-[#111118]">Bottom</option>
                  <option value="left" className="bg-[#111118]">Left</option>
                  <option value="right" className="bg-[#111118]">Right</option>
                </select>
              </div>

              <div>
                <Label required>Description</Label>
                <Textarea 
                  rows={4}
                  value={formData.description} 
                  onChange={e => setFormData({...formData, description: e.target.value})} 
                  required 
                  placeholder="Details about the activity..."
                />
              </div>
              
              <div className="flex gap-4">
                <div className="flex-1">
                  <Label>Date</Label>
                  <Input 
                    type="date" 
                    value={formData.date_taken} 
                    onChange={e => setFormData({...formData, date_taken: e.target.value})} 
                  />
                </div>
                <div className="flex-1">
                  <Label>Order</Label>
                  <Input 
                    type="number" 
                    value={formData.order_index} 
                    onChange={e => setFormData({...formData, order_index: parseInt(e.target.value)})} 
                  />
                </div>
              </div>
            </div>

            <div className="mt-8 flex gap-3">
              <Button type="submit" isLoading={saving} className="flex-1">
                <Save size={16} /> {editingId ? 'Update' : 'Add'}
              </Button>
              {editingId && (
                <Button type="button" variant="ghost" onClick={() => { setEditingId(null); setFormData({ title: "", description: "", photo_url: "", photo_position: "center", date_taken: "", order_index: 0 }); }} className="px-4">
                  <X size={16} />
                </Button>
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
              <div className="overflow-x-auto custom-scrollbar">
                <table className="w-full text-left text-sm whitespace-nowrap">
                  <thead className="bg-[#ffffff05] border-b" style={{ borderColor: "rgba(255,255,255,0.08)" }}>
                    <tr>
                      <th className="px-6 py-4 font-medium text-[#8888a8]">Photo</th>
                      <th className="px-6 py-4 font-medium text-[#8888a8]">Title</th>
                      <th className="px-6 py-4 font-medium text-[#8888a8]">Date</th>
                      <th className="px-6 py-4 font-medium text-[#8888a8] text-right">Actions</th>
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
                        className="hover:bg-[#ffffff03] group transition-colors"
                      >
                        <td className="px-6 py-4">
                          {item.photo_url ? (
                            /* eslint-disable-next-line @next/next/no-img-element */
                            <img src={item.photo_url} alt={item.title} className="w-12 h-12 rounded-lg object-cover bg-white/5" />
                          ) : (
                            <div className="w-12 h-12 rounded-lg bg-white/5 border border-white/10" />
                          )}
                        </td>
                        <td className="px-6 py-4 font-medium text-gray-200">{item.title}</td>
                        <td className="px-6 py-4 text-[#8888a8]">{item.date_taken || '-'}</td>
                        <td className="px-6 py-4 text-right">
                          <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                            <button onClick={() => handleEdit(item)} className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-[#4f9dff] transition-colors"><Edit2 size={14} /></button>
                            <button onClick={() => handleDelete(item.id)} className="p-2 rounded-lg bg-white/5 hover:bg-red-500/20 text-red-400 transition-colors"><Trash2 size={14} /></button>
                          </div>
                        </td>
                      </motion.tr>
                    ))}
                    </AnimatePresence>
                    {activities.length === 0 && !loading && (
                      <motion.tr initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                        <td colSpan={4} className="px-6 py-12 text-center text-[#8888a8]">No activities added yet.</td>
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
