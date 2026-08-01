"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { Plus, Trash2, Edit2, Save, X, Loader2 } from "lucide-react";
import PageTransition from "@/components/admin/PageTransition";
import { motion, AnimatePresence } from "framer-motion";
import { Input } from "@/components/admin/ui/Input";
import { Label } from "@/components/admin/ui/Label";
import { Button } from "@/components/admin/ui/Button";

export default function SkillsAdmin() {
  const [skills, setSkills] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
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
    setSaving(true);
    if (editingId) {
      await supabase.from('skills').update(formData).eq('id', editingId);
    } else {
      await supabase.from('skills').insert([formData]);
    }
    setEditingId(null);
    setFormData({ name: "", icon: "", category: "frontend", level: 3, order_index: 0 });
    await loadSkills();
    setSaving(false);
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
          <form onSubmit={handleSubmit} className="glass-card rounded-2xl p-6 md:p-8 sticky top-8" style={{ border: "1px solid rgba(255,255,255,0.08)" }}>
            <h2 className="text-lg font-bold mb-6">{editingId ? 'Edit Skill' : 'Add New Skill'}</h2>
            
            <div className="space-y-5">
              <div>
                <Label required>Name</Label>
                <Input 
                  value={formData.name} 
                  onChange={e => setFormData({...formData, name: e.target.value})} 
                  required 
                  placeholder="React" 
                />
              </div>
              
              <div>
                <Label required>Lucide Icon Name</Label>
                <Input 
                  value={formData.icon} 
                  onChange={e => setFormData({...formData, icon: e.target.value})} 
                  placeholder="e.g. Code2, Database" 
                  required 
                />
              </div>
              
              <div>
                <Label required>Category</Label>
                <select 
                  value={formData.category} 
                  onChange={e => setFormData({...formData, category: e.target.value})} 
                  className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all duration-300 bg-[#ffffff05] border border-[#ffffff10] text-[#f0f0f8] focus:border-[#4f9dff] focus:bg-[#ffffff08]"
                >
                  <option value="frontend" className="bg-[#111118]">Frontend</option>
                  <option value="backend" className="bg-[#111118]">Backend</option>
                  <option value="tools" className="bg-[#111118]">Tools</option>
                  <option value="design" className="bg-[#111118]">Design</option>
                </select>
              </div>
              
              <div className="flex gap-4">
                <div className="flex-1">
                  <Label required>Level (1-5)</Label>
                  <Input 
                    type="number" min="1" max="5" 
                    value={formData.level} 
                    onChange={e => setFormData({...formData, level: parseInt(e.target.value)})} 
                    required 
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
                <Button type="button" variant="ghost" onClick={() => { setEditingId(null); setFormData({ name: "", icon: "", category: "frontend", level: 3, order_index: 0 }); }} className="px-4">
                  <X size={16} />
                </Button>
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
              <div className="overflow-x-auto custom-scrollbar">
                <table className="w-full text-left text-sm whitespace-nowrap">
                  <thead className="bg-[#ffffff05] border-b" style={{ borderColor: "rgba(255,255,255,0.08)" }}>
                    <tr>
                      <th className="px-6 py-4 font-medium text-[#8888a8]">Name</th>
                      <th className="px-6 py-4 font-medium text-[#8888a8]">Category</th>
                      <th className="px-6 py-4 font-medium text-[#8888a8]">Level</th>
                      <th className="px-6 py-4 font-medium text-[#8888a8]">Order</th>
                      <th className="px-6 py-4 font-medium text-[#8888a8] text-right">Actions</th>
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
                        className="hover:bg-[#ffffff03] group transition-colors"
                      >
                        <td className="px-6 py-4 font-medium flex items-center gap-3">
                          <span className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-[#8888a8]">
                            {skill.icon.slice(0, 2)}
                          </span>
                          {skill.name}
                        </td>
                        <td className="px-6 py-4 capitalize text-gray-300">{skill.category}</td>
                        <td className="px-6 py-4">
                          <div className="flex gap-1">
                            {Array.from({ length: 5 }).map((_, i) => (
                              <div key={i} className={`w-2 h-2 rounded-full ${i < skill.level ? 'bg-[#4f9dff]' : 'bg-white/10'}`} />
                            ))}
                          </div>
                        </td>
                        <td className="px-6 py-4 text-[#8888a8]">{skill.order_index}</td>
                        <td className="px-6 py-4 text-right">
                          <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                            <button onClick={() => handleEdit(skill)} className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-[#4f9dff] transition-colors"><Edit2 size={14} /></button>
                            <button onClick={() => handleDelete(skill.id)} className="p-2 rounded-lg bg-white/5 hover:bg-red-500/20 text-red-400 transition-colors"><Trash2 size={14} /></button>
                          </div>
                        </td>
                      </motion.tr>
                    ))}
                    </AnimatePresence>
                    {skills.length === 0 && !loading && (
                      <motion.tr initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                        <td colSpan={5} className="px-6 py-12 text-center text-[#8888a8]">No skills added yet.</td>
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
