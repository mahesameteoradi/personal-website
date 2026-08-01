"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { Trash2, Edit2, Save, Plus, X } from "lucide-react";

export default function SocialLinksAdmin() {
  const [links, setLinks] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState<string | null>(null);
  const supabase = createClient();

  const defaultForm = { name: "", url: "", icon: "", order_index: 0 };
  const [formData, setFormData] = useState(defaultForm);

  const loadData = async () => {
    setLoading(true);
    const { data } = await supabase.from('social_links').select('*').order('order_index');
    if (data) setLinks(data);
    setLoading(false);
  };

  useEffect(() => { loadData(); }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (editingId) {
      await supabase.from('social_links').update(formData).eq('id', editingId);
    } else {
      await supabase.from('social_links').insert([formData]);
    }
    setEditingId(null);
    setFormData(defaultForm);
    loadData();
  };

  const handleEdit = (link: any) => {
    setEditingId(link.id);
    setFormData({ name: link.name, url: link.url, icon: link.icon, order_index: link.order_index });
  };

  const handleDelete = async (id: string) => {
    if (confirm("Delete this social link?")) {
      await supabase.from('social_links').delete().eq('id', id);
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
      <div className="mb-8">
        <h1 className="text-2xl font-bold" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>Social Links</h1>
        <p className="text-[#8888a8] text-sm mt-1">Manage your social media and contact links.</p>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Form */}
        <div className="lg:col-span-1">
          <form onSubmit={handleSubmit} className="glass-card rounded-2xl p-6 sticky top-8" style={{ border: "1px solid rgba(255,255,255,0.08)" }}>
            <h2 className="text-lg font-bold mb-4">{editingId ? 'Edit Link' : 'Add Link'}</h2>
            <div className="space-y-4">
              <div>
                <label className="text-xs text-[#8888a8] block mb-1">Platform Name</label>
                <input type="text" value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} placeholder="e.g. GitHub" className={inputClass} style={inputStyle} required />
              </div>
              <div>
                <label className="text-xs text-[#8888a8] block mb-1">URL</label>
                <input type="url" value={formData.url} onChange={e => setFormData({ ...formData, url: e.target.value })} placeholder="https://..." className={inputClass} style={inputStyle} required />
              </div>
              <div>
                <label className="text-xs text-[#8888a8] block mb-1">Icon (Lucide name)</label>
                <input type="text" value={formData.icon} onChange={e => setFormData({ ...formData, icon: e.target.value })} placeholder="e.g. Code2, Globe" className={inputClass} style={inputStyle} required />
              </div>
              <div>
                <label className="text-xs text-[#8888a8] block mb-1">Order</label>
                <input type="number" value={formData.order_index} onChange={e => setFormData({ ...formData, order_index: parseInt(e.target.value) })} className={inputClass} style={inputStyle} />
              </div>
            </div>
            <div className="mt-6 flex gap-2">
              <button type="submit" className="btn-primary flex-1 justify-center py-2 text-sm">
                <Save size={14} /> {editingId ? 'Update' : 'Add'}
              </button>
              {editingId && (
                <button type="button" onClick={() => { setEditingId(null); setFormData(defaultForm); }} className="px-4 rounded-xl border flex items-center justify-center" style={{ borderColor: 'rgba(255,255,255,0.1)' }}>
                  <X size={14} />
                </button>
              )}
            </div>
          </form>
        </div>

        {/* List */}
        <div className="lg:col-span-2">
          {loading ? <p className="text-[#8888a8]">Loading...</p> : (
            <div className="glass-card rounded-2xl overflow-hidden" style={{ border: "1px solid rgba(255,255,255,0.08)" }}>
              <table className="w-full text-left text-sm">
                <thead className="bg-[#ffffff05] border-b" style={{ borderColor: "rgba(255,255,255,0.08)" }}>
                  <tr>
                    <th className="px-4 py-3 font-medium text-[#8888a8]">Platform</th>
                    <th className="px-4 py-3 font-medium text-[#8888a8]">Icon</th>
                    <th className="px-4 py-3 font-medium text-[#8888a8]">URL</th>
                    <th className="px-4 py-3 font-medium text-[#8888a8] text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#ffffff08]">
                  {links.map(link => (
                    <tr key={link.id} className="hover:bg-[#ffffff03]">
                      <td className="px-4 py-3 font-medium">{link.name}</td>
                      <td className="px-4 py-3 text-[#8888a8] text-xs">{link.icon}</td>
                      <td className="px-4 py-3 text-[#4f9dff] text-xs truncate max-w-[180px]">
                        <a href={link.url} target="_blank" rel="noreferrer" className="hover:underline">{link.url}</a>
                      </td>
                      <td className="px-4 py-3 text-right">
                        <div className="flex justify-end gap-2">
                          <button onClick={() => handleEdit(link)} className="p-1.5 rounded-lg hover:bg-[#ffffff10] text-[#4f9dff] transition-colors"><Edit2 size={14} /></button>
                          <button onClick={() => handleDelete(link.id)} className="p-1.5 rounded-lg hover:bg-[#ffffff10] text-red-400 transition-colors"><Trash2 size={14} /></button>
                        </div>
                      </td>
                    </tr>
                  ))}
                  {links.length === 0 && <tr><td colSpan={4} className="px-4 py-8 text-center text-[#8888a8]">No links yet.</td></tr>}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
