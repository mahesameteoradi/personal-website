"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { Plus, Trash2, Edit2, Save, X, Loader2 } from "lucide-react";
import PageTransition from "@/components/admin/PageTransition";
import { Input } from "@/components/admin/ui/Input";
import { Textarea } from "@/components/admin/ui/Textarea";
import { Label } from "@/components/admin/ui/Label";
import { Button } from "@/components/admin/ui/Button";

export default function ExperienceAdmin() {
  const [experiences, setExperiences] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [isAdding, setIsAdding] = useState(false);
  const supabase = createClient();

  const defaultForm = {
    type: "work",
    title: "",
    company: "",
    location: "",
    period: "",
    description: "",
    tags: "",
    order_index: 0,
  };
  const [formData, setFormData] = useState(defaultForm);

  const loadData = async () => {
    setLoading(true);
    const { data } = await supabase.from('experiences').select('*').order('order_index');
    if (data) setExperiences(data);
    setLoading(false);
  };

  useEffect(() => { loadData(); }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    const payload = {
      type: formData.type,
      title: formData.title,
      company: formData.company,
      location: formData.location,
      period: formData.period,
      description: formData.description.split('\n').filter(s => s.trim()),
      tags: formData.tags.split(',').map(s => s.trim()).filter(Boolean),
      order_index: formData.order_index,
    };

    if (editingId) {
      await supabase.from('experiences').update(payload).eq('id', editingId);
    } else {
      await supabase.from('experiences').insert([payload]);
    }

    setEditingId(null);
    setIsAdding(false);
    setFormData(defaultForm);
    await loadData();
    setSaving(false);
  };

  const handleEdit = (exp: any) => {
    setEditingId(exp.id);
    setIsAdding(true);
    setFormData({
      type: exp.type,
      title: exp.title,
      company: exp.company,
      location: exp.location,
      period: exp.period,
      description: exp.description.join('\n'),
      tags: exp.tags.join(', '),
      order_index: exp.order_index,
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = async (id: string) => {
    if (confirm("Delete this experience entry?")) {
      await supabase.from('experiences').delete().eq('id', id);
      loadData();
    }
  };

  return (
    <PageTransition>
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>Experience</h1>
          <p className="text-[#8888a8] text-sm mt-1">Manage your work history and education.</p>
        </div>
        <Button
          onClick={() => { setIsAdding(!isAdding); setEditingId(null); setFormData(defaultForm); }}
        >
          {isAdding ? <X size={16} /> : <Plus size={16} />}
          {isAdding ? 'Cancel' : 'Add New'}
        </Button>
      </div>

      {isAdding && (
        <form onSubmit={handleSubmit} className="glass-card rounded-2xl p-6 md:p-8 mb-8" style={{ border: "1px solid rgba(255,255,255,0.08)" }}>
          <h2 className="text-lg font-bold mb-6">{editingId ? 'Edit Entry' : 'New Entry'}</h2>
          
          <div className="grid md:grid-cols-2 gap-x-8 gap-y-6">
            <div>
              <Label required>Type</Label>
              <select 
                value={formData.type} 
                onChange={e => setFormData({ ...formData, type: e.target.value })} 
                className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all duration-300 bg-[#ffffff05] border border-[#ffffff10] text-[#f0f0f8] focus:border-[#4f9dff] focus:bg-[#ffffff08]"
              >
                <option value="work" className="bg-[#111118]">Work</option>
                <option value="education" className="bg-[#111118]">Education</option>
              </select>
            </div>
            
            <div>
              <Label>Order</Label>
              <Input 
                type="number" 
                value={formData.order_index} 
                onChange={e => setFormData({ ...formData, order_index: parseInt(e.target.value) })} 
              />
            </div>
            
            <div>
              <Label required>Title / Role</Label>
              <Input 
                value={formData.title} 
                onChange={e => setFormData({ ...formData, title: e.target.value })} 
                required 
                placeholder="Software Engineer"
              />
            </div>
            
            <div>
              <Label required>Company / Institution</Label>
              <Input 
                value={formData.company} 
                onChange={e => setFormData({ ...formData, company: e.target.value })} 
                required 
                placeholder="Google"
              />
            </div>
            
            <div>
              <Label required>Location</Label>
              <Input 
                value={formData.location} 
                onChange={e => setFormData({ ...formData, location: e.target.value })} 
                required 
                placeholder="Mountain View, CA"
              />
            </div>
            
            <div>
              <Label required>Period</Label>
              <Input 
                value={formData.period} 
                onChange={e => setFormData({ ...formData, period: e.target.value })} 
                required 
                placeholder="Jan 2024 - Present"
              />
            </div>
            
            <div className="md:col-span-2">
              <Label required>Description (one point per line)</Label>
              <Textarea 
                rows={5} 
                value={formData.description} 
                onChange={e => setFormData({ ...formData, description: e.target.value })} 
                required 
                placeholder="- Developed new features...&#10;- Led a team of..."
              />
            </div>
            
            <div className="md:col-span-2">
              <Label required>Tags (comma separated)</Label>
              <Input 
                value={formData.tags} 
                onChange={e => setFormData({ ...formData, tags: e.target.value })} 
                placeholder="React, TypeScript, Node.js" 
                required 
              />
            </div>
          </div>
          
          <div className="mt-8 flex gap-3 justify-end border-t pt-6" style={{ borderColor: "rgba(255,255,255,0.08)" }}>
            <Button type="button" variant="ghost" onClick={() => { setIsAdding(false); setEditingId(null); }}>
              Cancel
            </Button>
            <Button type="submit" isLoading={saving}>
              <Save size={16} /> {editingId ? 'Update' : 'Add Entry'}
            </Button>
          </div>
        </form>
      )}

      <div className="space-y-4">
        {loading ? (
          <div className="py-12 flex justify-center text-[#8888a8]">
            <Loader2 className="animate-spin" size={24} />
          </div>
        ) : experiences.length === 0 ? (
          <div className="py-12 text-center text-[#8888a8] bg-[#ffffff05] rounded-2xl border border-[#ffffff10]">
            No experience entries found. Add your first one!
          </div>
        ) : experiences.map(exp => (
          <div key={exp.id} className="glass-card rounded-2xl p-6 group" style={{ border: "1px solid rgba(255,255,255,0.08)" }}>
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-2 flex-wrap">
                  <span className={`text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded shadow-sm ${exp.type === 'work' ? 'bg-blue-500/20 text-blue-400' : 'bg-purple-500/20 text-purple-400'}`}>
                    {exp.type}
                  </span>
                  <span className="text-xs text-[#8888a8]">#{exp.order_index}</span>
                </div>
                <h3 className="font-bold text-lg text-white">{exp.title}</h3>
                <p className="text-[#a78bfa] text-sm font-medium mb-3">{exp.company} <span className="text-[#8888a8] mx-1">·</span> <span className="text-gray-400">{exp.period}</span></p>
                <div className="flex flex-wrap gap-1.5 mt-2">
                  {exp.tags.map((tag: string) => (
                    <span key={tag} className="text-[11px] px-2 py-1 rounded bg-[#ffffff08] text-gray-300 border border-white/5">{tag}</span>
                  ))}
                </div>
              </div>
              <div className="flex gap-2 shrink-0 opacity-0 group-hover:opacity-100 transition-opacity">
                <button onClick={() => handleEdit(exp)} className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-[#4f9dff] transition-colors"><Edit2 size={16} /></button>
                <button onClick={() => handleDelete(exp.id)} className="p-2 rounded-xl bg-white/5 hover:bg-red-500/20 text-red-400 transition-colors"><Trash2 size={16} /></button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </PageTransition>
  );
}
