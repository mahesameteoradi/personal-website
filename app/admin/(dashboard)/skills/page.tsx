"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { Plus, Trash2, Edit2, Save, X, Loader2 } from "lucide-react";
import PageTransition from "@/components/admin/PageTransition";
import { motion, AnimatePresence } from "framer-motion";

export default function SkillsAdmin() {
  const [skills, setSkills] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState<string | null>(null);
  const supabase = createClient();

  const [formData, setFormData] = useState({
    name: "",
    icon: "",
    category: "frontend",
    level: 3,
    order_index: 0
  });

  const loadSkills = async () => {
    setLoading(true);
    const { data } = await supabase.from('skills').select('*').order('order_index', { ascending: true });
    if (data) setSkills(data);
    setLoading(false);
  };

  useEffect(() => {
    loadSkills();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (editingId) {
      await supabase.from('skills').update(formData).eq('id', editingId);
    } else {
      await supabase.from('skills').insert([formData]);
    }
    setEditingId(null);
    setFormData({ name: "", icon: "", category: "frontend", level: 3, order_index: 0 });
    loadSkills();
  };

  const handleEdit = (skill: any) => {
    setEditingId(skill.id);
    setFormData({
      name: skill.name,
      icon: skill.icon,
      category: skill.category,
      level: skill.level,
      order_index: skill.order_index
    });
  };

  const handleDelete = async (id: string) => {
    if (confirm("Are you sure you want to delete this skill?")) {
      await supabase.from('skills').delete().eq('id', id);
      loadSkills();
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
          <h1 className="text-2xl font-bold" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>Skills</h1>
          <p className="text-[#8888a8] text-sm mt-1">Manage your technical skills.</p>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Form */}
        <div className="lg:col-span-1">
          <form onSubmit={handleSubmit} className="glass-card rounded-2xl p-6 sticky top-8" style={{ border: "1px solid rgba(255,255,255,0.08)" }}>
            <h2 className="text-lg font-bold mb-4">{editingId ? 'Edit Skill' : 'Add New Skill'}</h2>
            
            <div className="space-y-4">
              <div>
                <label className="block text-xs text-[#8888a8] mb-1">Name</label>
                <input type="text" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className={inputClass} style={inputStyle} required />
              </div>
              <div>
                <label className="block text-xs text-[#8888a8] mb-1">Lucide Icon Name</label>
                <input type="text" value={formData.icon} onChange={e => setFormData({...formData, icon: e.target.value})} className={inputClass} style={inputStyle} placeholder="e.g. Code2, Database" required />
              </div>
              <div>
                <label className="block text-xs text-[#8888a8] mb-1">Category</label>
                <select value={formData.category} onChange={e => setFormData({...formData, category: e.target.value})} className={inputClass} style={inputStyle}>
                  <option value="frontend" className="bg-[#111118]">Frontend</option>
                  <option value="backend" className="bg-[#111118]">Backend</option>
                  <option value="tools" className="bg-[#111118]">Tools</option>
                  <option value="design" className="bg-[#111118]">Design</option>
                </select>
              </div>
              <div>
                <label className="block text-xs text-[#8888a8] mb-1">Level (1-5)</label>
                <input type="number" min="1" max="5" value={formData.level} onChange={e => setFormData({...formData, level: parseInt(e.target.value)})} className={inputClass} style={inputStyle} required />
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
                <button type="button" onClick={() => { setEditingId(null); setFormData({ name: "", icon: "", category: "frontend", level: 3, order_index: 0 }); }} className="px-4 rounded-xl border flex items-center justify-center text-sm" style={{ borderColor: 'rgba(255,255,255,0.1)' }}>
                  <X size={14} />
                </button>
              )}
            </div>
          </form>
        </div>

        {/* List */}
        <div className="lg:col-span-2">
          {loading && skills.length === 0 ? (
            <div className="flex items-center justify-center h-64 text-[#8888a8]">
              <Loader2 className="animate-spin mr-2" size={24} /> Loading...
            </div>
          ) : (
            <div className="glass-card rounded-2xl overflow-hidden" style={{ border: "1px solid rgba(255,255,255,0.08)" }}>
              <table className="w-full text-left text-sm">
                <thead className="bg-[#ffffff05] border-b" style={{ borderColor: "rgba(255,255,255,0.08)" }}>
                  <tr>
                    <th className="px-4 py-3 font-medium text-[#8888a8]">Name</th>
                    <th className="px-4 py-3 font-medium text-[#8888a8]">Category</th>
                    <th className="px-4 py-3 font-medium text-[#8888a8]">Level</th>
                    <th className="px-4 py-3 font-medium text-[#8888a8]">Order</th>
                    <th className="px-4 py-3 font-medium text-[#8888a8] text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#ffffff08]">
                  <AnimatePresence>
                  {skills.map(skill => (
                    <motion.tr 
                      key={skill.id} 
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.2 }}
                      className="hover:bg-[#ffffff03]"
                    >
                      <td className="px-4 py-3 font-medium flex items-center gap-2">
                        {skill.name} <span className="text-[10px] text-[#8888a8] px-2 py-0.5 rounded-full bg-[#ffffff0a]">{skill.icon}</span>
                      </td>
                      <td className="px-4 py-3 capitalize">{skill.category}</td>
                      <td className="px-4 py-3">{skill.level}/5</td>
                      <td className="px-4 py-3 text-[#8888a8]">{skill.order_index}</td>
                      <td className="px-4 py-3 text-right">
                        <div className="flex justify-end gap-2">
                          <button onClick={() => handleEdit(skill)} className="p-1.5 rounded-lg hover:bg-[#ffffff10] text-[#4f9dff] transition-colors"><Edit2 size={14} /></button>
                          <button onClick={() => handleDelete(skill.id)} className="p-1.5 rounded-lg hover:bg-[#ffffff10] text-red-400 transition-colors"><Trash2 size={14} /></button>
                        </div>
                      </td>
                    </motion.tr>
                  ))}
                  </AnimatePresence>
                  {skills.length === 0 && !loading && (
                    <motion.tr initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                      <td colSpan={5} className="px-4 py-12 text-center text-[#8888a8]">No skills added yet.</td>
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
