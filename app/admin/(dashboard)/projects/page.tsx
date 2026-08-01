"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { Plus, Trash2, Edit2, Save, X, Loader2 } from "lucide-react";
import PageTransition from "@/components/admin/PageTransition";
import { motion, AnimatePresence } from "framer-motion";

const GRADIENTS = [
  "from-blue-500/20 to-purple-500/20",
  "from-purple-500/20 to-cyan-500/20",
  "from-cyan-500/20 to-green-500/20",
  "from-yellow-500/20 to-orange-500/20",
  "from-pink-500/20 to-red-500/20",
  "from-indigo-500/20 to-blue-500/20",
];

export default function ProjectsAdmin() {
  const [projects, setProjects] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [isAdding, setIsAdding] = useState(false);
  const supabase = createClient();

  const defaultForm = {
    title: "",
    description: "",
    tags: "",
    live_url: "",
    github_url: "",
    featured: false,
    gradient: GRADIENTS[0],
    order_index: 0,
  };
  const [formData, setFormData] = useState(defaultForm);

  const loadData = async () => {
    setLoading(true);
    const { data } = await supabase.from('projects').select('*').order('order_index');
    if (data) setProjects(data);
    setLoading(false);
  };

  useEffect(() => { loadData(); }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const payload = {
      title: formData.title,
      description: formData.description,
      tags: formData.tags.split(',').map(s => s.trim()).filter(Boolean),
      live_url: formData.live_url || null,
      github_url: formData.github_url || null,
      featured: formData.featured,
      gradient: formData.gradient,
      order_index: formData.order_index,
    };

    if (editingId) {
      await supabase.from('projects').update(payload).eq('id', editingId);
    } else {
      await supabase.from('projects').insert([payload]);
    }

    setEditingId(null);
    setIsAdding(false);
    setFormData(defaultForm);
    loadData();
  };

  const handleEdit = (proj: any) => {
    setEditingId(proj.id);
    setIsAdding(true);
    setFormData({
      title: proj.title,
      description: proj.description,
      tags: proj.tags.join(', '),
      live_url: proj.live_url || "",
      github_url: proj.github_url || "",
      featured: proj.featured,
      gradient: proj.gradient,
      order_index: proj.order_index,
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = async (id: string) => {
    if (confirm("Delete this project?")) {
      await supabase.from('projects').delete().eq('id', id);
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
    <PageTransition>
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>Projects</h1>
          <p className="text-[#8888a8] text-sm mt-1">Manage your portfolio projects. Featured projects appear first on the website.</p>
        </div>
        <button onClick={() => { setIsAdding(!isAdding); setEditingId(null); setFormData(defaultForm); }} className="btn-primary">
          <Plus size={16} /> {isAdding ? <X size={16} /> : "Add Project"}
        </button>
      </div>

      {isAdding && (
        <form onSubmit={handleSubmit} className="glass-card rounded-2xl p-6 mb-8" style={{ border: "1px solid rgba(255,255,255,0.08)" }}>
          <h2 className="text-lg font-bold mb-6">{editingId ? 'Edit Project' : 'New Project'}</h2>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="md:col-span-2">
              <label className="text-xs text-[#8888a8] block mb-1">Project Title</label>
              <input type="text" value={formData.title} onChange={e => setFormData({ ...formData, title: e.target.value })} className={inputClass} style={inputStyle} required />
            </div>
            <div className="md:col-span-2">
              <label className="text-xs text-[#8888a8] block mb-1">Description</label>
              <textarea rows={3} value={formData.description} onChange={e => setFormData({ ...formData, description: e.target.value })} className={inputClass} style={inputStyle} required />
            </div>
            <div className="md:col-span-2">
              <label className="text-xs text-[#8888a8] block mb-1">Tags (comma separated)</label>
              <input type="text" value={formData.tags} onChange={e => setFormData({ ...formData, tags: e.target.value })} placeholder="Next.js, TypeScript, Tailwind" className={inputClass} style={inputStyle} required />
            </div>
            <div>
              <label className="text-xs text-[#8888a8] block mb-1">Live URL</label>
              <input type="url" value={formData.live_url} onChange={e => setFormData({ ...formData, live_url: e.target.value })} placeholder="https://" className={inputClass} style={inputStyle} />
            </div>
            <div>
              <label className="text-xs text-[#8888a8] block mb-1">GitHub URL</label>
              <input type="url" value={formData.github_url} onChange={e => setFormData({ ...formData, github_url: e.target.value })} placeholder="https://github.com/..." className={inputClass} style={inputStyle} />
            </div>
            <div>
              <label className="text-xs text-[#8888a8] block mb-1">Gradient Color</label>
              <select value={formData.gradient} onChange={e => setFormData({ ...formData, gradient: e.target.value })} className={inputClass} style={inputStyle}>
                {GRADIENTS.map(g => (
                  <option key={g} value={g} className="bg-[#111118]">{g}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="text-xs text-[#8888a8] block mb-1">Order</label>
              <input type="number" value={formData.order_index} onChange={e => setFormData({ ...formData, order_index: parseInt(e.target.value) })} className={inputClass} style={inputStyle} />
            </div>
            <div className="flex items-center gap-3">
              <input type="checkbox" id="featured" checked={formData.featured} onChange={e => setFormData({ ...formData, featured: e.target.checked })} className="w-4 h-4 rounded" />
              <label htmlFor="featured" className="text-sm flex items-center gap-1"> Featured Project</label>
            </div>
          </div>
          <div className="mt-6 flex gap-3 justify-end border-t pt-6" style={{ borderColor: "rgba(255,255,255,0.08)" }}>
            <button type="button" onClick={() => { setIsAdding(false); setEditingId(null); }} className="px-4 py-2 rounded-xl border text-sm" style={{ borderColor: 'rgba(255,255,255,0.1)', color: '#8888a8' }}>Cancel</button>
            <button type="submit" className="btn-primary py-2"><Save size={16} /> {editingId ? 'Update' : 'Add Project'}</button>
          </div>
        </form>
      )}

      <div className="grid md:grid-cols-2 gap-4">
        {loading ? <p className="text-[#8888a8]">Loading...</p> : projects.map(proj => (
          <div key={proj.id} className={`glass-card rounded-2xl p-5 bg-gradient-to-br ${proj.gradient}`} style={{ border: "1px solid rgba(255,255,255,0.08)" }}>
            <div className="flex justify-between items-start gap-2 mb-3">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  {proj.featured && <span className="text-[10px] bg-yellow-500/20 text-yellow-500 px-1.5 py-0.5 rounded uppercase font-bold">Featured</span>}
                  <span className="text-xs text-[#8888a8]">#{proj.order_index}</span>
                </div>
                <h3 className="font-bold text-base">{proj.title}</h3>
              </div>
              <div className="flex gap-2 shrink-0">
                <button onClick={() => handleEdit(proj)} className="p-1.5 rounded-lg hover:bg-[#ffffff10] text-[#4f9dff] transition-colors"><Edit2 size={14} /></button>
                <button onClick={() => handleDelete(proj.id)} className="p-1.5 rounded-lg hover:bg-[#ffffff10] text-red-400 transition-colors"><Trash2 size={14} /></button>
              </div>
            </div>
            <p className="text-[#8888a8] text-xs mb-3 line-clamp-2">{proj.description}</p>
            <div className="flex flex-wrap gap-1">
              {proj.tags.map((tag: string) => (
                <span key={tag} className="text-[10px] px-2 py-0.5 rounded-full bg-[#ffffff08] text-[#8888a8]">{tag}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </PageTransition>
  );
}
