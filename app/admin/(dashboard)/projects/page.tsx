"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { Plus, Trash2, Edit2, Save, X, Loader2 } from "lucide-react";
import PageTransition from "@/components/admin/PageTransition";
import { motion, AnimatePresence } from "framer-motion";
import { Input } from "@/components/admin/ui/Input";
import { Textarea } from "@/components/admin/ui/Textarea";
import { Label } from "@/components/admin/ui/Label";
import { Button } from "@/components/admin/ui/Button";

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
  const [saving, setSaving] = useState(false);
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
    setSaving(true);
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
    await loadData();
    setSaving(false);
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

  return (
    <PageTransition>
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>Projects</h1>
          <p className="text-[#8888a8] text-sm mt-1">Manage your portfolio projects. Featured projects appear first on the website.</p>
        </div>
        <Button onClick={() => { setIsAdding(!isAdding); setEditingId(null); setFormData(defaultForm); }}>
          {isAdding ? <X size={16} /> : <Plus size={16} />}
          {isAdding ? "Cancel" : "Add Project"}
        </Button>
      </div>

      <AnimatePresence>
        {isAdding && (
          <motion.div
            initial={{ opacity: 0, y: -20, height: 0 }}
            animate={{ opacity: 1, y: 0, height: 'auto' }}
            exit={{ opacity: 0, y: -20, height: 0 }}
            className="overflow-hidden"
          >
            <form onSubmit={handleSubmit} className="glass-card rounded-2xl p-6 md:p-8 mb-8" style={{ border: "1px solid rgba(255,255,255,0.08)" }}>
              <h2 className="text-lg font-bold mb-6">{editingId ? 'Edit Project' : 'New Project'}</h2>
              
              <div className="grid md:grid-cols-2 gap-x-8 gap-y-6">
                <div className="md:col-span-2">
                  <Label required>Project Title</Label>
                  <Input 
                    value={formData.title} 
                    onChange={e => setFormData({ ...formData, title: e.target.value })} 
                    required 
                    placeholder="e.g. My Awesome App"
                  />
                </div>
                
                <div className="md:col-span-2">
                  <Label required>Description</Label>
                  <Textarea 
                    rows={3} 
                    value={formData.description} 
                    onChange={e => setFormData({ ...formData, description: e.target.value })} 
                    required 
                    placeholder="Describe what the project does..."
                  />
                </div>
                
                <div className="md:col-span-2">
                  <Label required>Tags (comma separated)</Label>
                  <Input 
                    value={formData.tags} 
                    onChange={e => setFormData({ ...formData, tags: e.target.value })} 
                    placeholder="Next.js, TypeScript, Tailwind" 
                    required 
                  />
                </div>
                
                <div>
                  <Label>Live URL</Label>
                  <Input 
                    type="url" 
                    value={formData.live_url} 
                    onChange={e => setFormData({ ...formData, live_url: e.target.value })} 
                    placeholder="https://" 
                  />
                </div>
                
                <div>
                  <Label>GitHub URL</Label>
                  <Input 
                    type="url" 
                    value={formData.github_url} 
                    onChange={e => setFormData({ ...formData, github_url: e.target.value })} 
                    placeholder="https://github.com/..." 
                  />
                </div>
                
                <div>
                  <Label>Gradient Color</Label>
                  <select 
                    value={formData.gradient} 
                    onChange={e => setFormData({ ...formData, gradient: e.target.value })} 
                    className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all duration-300 bg-[#ffffff05] border border-[#ffffff10] text-[#f0f0f8] focus:border-[#4f9dff] focus:bg-[#ffffff08]"
                  >
                    {GRADIENTS.map(g => (
                      <option key={g} value={g} className="bg-[#111118]">{g}</option>
                    ))}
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
                
                <div className="md:col-span-2 flex items-center gap-3 p-4 rounded-xl bg-[#ffffff05] border border-[#ffffff10]">
                  <input 
                    type="checkbox" 
                    id="featured" 
                    checked={formData.featured} 
                    onChange={e => setFormData({ ...formData, featured: e.target.checked })} 
                    className="w-5 h-5 rounded bg-[#ffffff10] border-[#ffffff20] text-[#4f9dff] focus:ring-[#4f9dff] focus:ring-offset-0 transition-colors" 
                  />
                  <label htmlFor="featured" className="text-sm font-medium cursor-pointer flex items-center gap-2"> 
                    Featured Project
                    <span className="text-[10px] bg-yellow-500/20 text-yellow-500 px-2 py-0.5 rounded uppercase font-bold">Featured</span>
                  </label>
                </div>
              </div>
              
              <div className="mt-8 flex gap-3 justify-end border-t pt-6" style={{ borderColor: "rgba(255,255,255,0.08)" }}>
                <Button type="button" variant="ghost" onClick={() => { setIsAdding(false); setEditingId(null); }}>
                  Cancel
                </Button>
                <Button type="submit" isLoading={saving}>
                  <Save size={16} /> {editingId ? 'Update Project' : 'Add Project'}
                </Button>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="grid md:grid-cols-2 gap-4">
        {loading ? (
          <div className="col-span-2 py-12 flex justify-center text-[#8888a8]">
            <Loader2 className="animate-spin" size={24} />
          </div>
        ) : projects.length === 0 ? (
          <div className="col-span-2 py-12 text-center text-[#8888a8] bg-[#ffffff05] rounded-2xl border border-[#ffffff10]">
            No projects found. Add your first one!
          </div>
        ) : projects.map(proj => (
          <div key={proj.id} className={`glass-card rounded-2xl p-5 bg-gradient-to-br ${proj.gradient} group`} style={{ border: "1px solid rgba(255,255,255,0.08)" }}>
            <div className="flex justify-between items-start gap-2 mb-3">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  {proj.featured && <span className="text-[10px] bg-yellow-500/20 text-yellow-500 px-1.5 py-0.5 rounded uppercase font-bold shadow-sm">Featured</span>}
                  <span className="text-xs text-[#8888a8]">#{proj.order_index}</span>
                </div>
                <h3 className="font-bold text-base truncate">{proj.title}</h3>
              </div>
              <div className="flex gap-2 shrink-0 opacity-0 group-hover:opacity-100 transition-opacity">
                <button onClick={() => handleEdit(proj)} className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-[#4f9dff] transition-colors"><Edit2 size={14} /></button>
                <button onClick={() => handleDelete(proj.id)} className="p-1.5 rounded-lg bg-white/10 hover:bg-red-500/20 text-red-400 transition-colors"><Trash2 size={14} /></button>
              </div>
            </div>
            <p className="text-gray-300 text-xs mb-4 line-clamp-2">{proj.description}</p>
            <div className="flex flex-wrap gap-1.5">
              {proj.tags.map((tag: string) => (
                <span key={tag} className="text-[10px] px-2 py-1 rounded-full bg-black/20 text-gray-200 border border-white/5">{tag}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </PageTransition>
  );
}
