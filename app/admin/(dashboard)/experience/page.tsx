"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { Plus, Trash2, Edit2, Save, X, ChevronDown, ChevronUp } from "lucide-react";

export default function ExperienceAdmin() {
  const [experiences, setExperiences] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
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
    loadData();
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

  const inputClass = "w-full px-4 py-3 rounded-xl text-sm outline-none transition-all duration-200";
  const inputStyle = {
    background: "rgba(255,255,255,0.03)",
    border: "1px solid rgba(255,255,255,0.08)",
    color: "#f0f0f8",
  };

  return (
    <div>
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>Experience</h1>
          <p className="text-[#8888a8] text-sm mt-1">Manage your work history and education.</p>
        </div>
        <button
          onClick={() => { setIsAdding(!isAdding); setEditingId(null); setFormData(defaultForm); }}
          className="btn-primary"
        >
          <Plus size={16} /> Add New
        </button>
      </div>

      {isAdding && (
        <form onSubmit={handleSubmit} className="glass-card rounded-2xl p-6 mb-8" style={{ border: "1px solid rgba(255,255,255,0.08)" }}>
          <h2 className="text-lg font-bold mb-6">{editingId ? 'Edit Entry' : 'New Entry'}</h2>
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="text-xs text-[#8888a8] block mb-1">Type</label>
              <select value={formData.type} onChange={e => setFormData({ ...formData, type: e.target.value })} className={inputClass} style={inputStyle}>
                <option value="work" className="bg-[#111118]">Work</option>
                <option value="education" className="bg-[#111118]">Education</option>
              </select>
            </div>
            <div>
              <label className="text-xs text-[#8888a8] block mb-1">Order</label>
              <input type="number" value={formData.order_index} onChange={e => setFormData({ ...formData, order_index: parseInt(e.target.value) })} className={inputClass} style={inputStyle} />
            </div>
            <div>
              <label className="text-xs text-[#8888a8] block mb-1">Title / Role</label>
              <input type="text" value={formData.title} onChange={e => setFormData({ ...formData, title: e.target.value })} className={inputClass} style={inputStyle} required />
            </div>
            <div>
              <label className="text-xs text-[#8888a8] block mb-1">Company / Institution</label>
              <input type="text" value={formData.company} onChange={e => setFormData({ ...formData, company: e.target.value })} className={inputClass} style={inputStyle} required />
            </div>
            <div>
              <label className="text-xs text-[#8888a8] block mb-1">Location</label>
              <input type="text" value={formData.location} onChange={e => setFormData({ ...formData, location: e.target.value })} className={inputClass} style={inputStyle} required />
            </div>
            <div>
              <label className="text-xs text-[#8888a8] block mb-1">Period (e.g. Jan 2024 – Present)</label>
              <input type="text" value={formData.period} onChange={e => setFormData({ ...formData, period: e.target.value })} className={inputClass} style={inputStyle} required />
            </div>
            <div className="md:col-span-2">
              <label className="text-xs text-[#8888a8] block mb-1">Description (one point per line)</label>
              <textarea rows={5} value={formData.description} onChange={e => setFormData({ ...formData, description: e.target.value })} className={inputClass} style={inputStyle} required />
            </div>
            <div className="md:col-span-2">
              <label className="text-xs text-[#8888a8] block mb-1">Tags (comma separated)</label>
              <input type="text" value={formData.tags} onChange={e => setFormData({ ...formData, tags: e.target.value })} placeholder="React, TypeScript, Node.js" className={inputClass} style={inputStyle} required />
            </div>
          </div>
          <div className="mt-6 flex gap-3 justify-end border-t pt-6" style={{ borderColor: "rgba(255,255,255,0.08)" }}>
            <button type="button" onClick={() => { setIsAdding(false); setEditingId(null); }} className="px-4 py-2 rounded-xl border text-sm" style={{ borderColor: 'rgba(255,255,255,0.1)', color: '#8888a8' }}>
              Cancel
            </button>
            <button type="submit" className="btn-primary py-2"><Save size={16} /> {editingId ? 'Update' : 'Add Entry'}</button>
          </div>
        </form>
      )}

      <div className="space-y-4">
        {loading ? <p className="text-[#8888a8]">Loading...</p> : experiences.map(exp => (
          <div key={exp.id} className="glass-card rounded-2xl p-6" style={{ border: "1px solid rgba(255,255,255,0.08)" }}>
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1 flex-wrap">
                  <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${exp.type === 'work' ? 'bg-blue-500/10 text-[#4f9dff]' : 'bg-purple-500/10 text-[#a78bfa]'}`}>
                    {exp.type}
                  </span>
                  <span className="text-xs text-[#8888a8]">#{exp.order_index}</span>
                </div>
                <h3 className="font-bold text-lg">{exp.title}</h3>
                <p className="text-[#8888a8] text-sm">{exp.company} · {exp.period}</p>
                <div className="flex flex-wrap gap-1 mt-2">
                  {exp.tags.map((tag: string) => (
                    <span key={tag} className="text-[11px] px-2 py-0.5 rounded-full bg-[#ffffff08] text-[#8888a8]">{tag}</span>
                  ))}
                </div>
              </div>
              <div className="flex gap-2 shrink-0">
                <button onClick={() => handleEdit(exp)} className="p-2 rounded-lg hover:bg-[#ffffff10] text-[#4f9dff] transition-colors"><Edit2 size={16} /></button>
                <button onClick={() => handleDelete(exp.id)} className="p-2 rounded-lg hover:bg-[#ffffff10] text-red-400 transition-colors"><Trash2 size={16} /></button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
