"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { Trash2, Edit2, Save, X, Loader2 } from "lucide-react";
import PageTransition from "@/components/admin/PageTransition";
import { Input } from "@/components/admin/ui/Input";
import { Label } from "@/components/admin/ui/Label";
import { Button } from "@/components/admin/ui/Button";

export default function SocialLinksAdmin() {
  const [links, setLinks] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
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
    setSaving(true);
    if (editingId) {
      await supabase.from('social_links').update(formData).eq('id', editingId);
    } else {
      await supabase.from('social_links').insert([formData]);
    }
    setEditingId(null);
    setFormData(defaultForm);
    await loadData();
    setSaving(false);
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

  return (
    <PageTransition>
      <div className="mb-8">
        <h1 className="text-2xl font-bold" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>Social Links</h1>
        <p className="text-[#8888a8] text-sm mt-1">Manage your social media and contact links.</p>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Form */}
        <div className="lg:col-span-1">
          <form onSubmit={handleSubmit} className="glass-card rounded-2xl p-6 md:p-8 sticky top-8" style={{ border: "1px solid rgba(255,255,255,0.08)" }}>
            <h2 className="text-lg font-bold mb-6">{editingId ? 'Edit Link' : 'Add Link'}</h2>
            
            <div className="space-y-5">
              <div>
                <Label required>Platform Name</Label>
                <Input 
                  value={formData.name} 
                  onChange={e => setFormData({ ...formData, name: e.target.value })} 
                  placeholder="e.g. GitHub" 
                  required 
                />
              </div>
              
              <div>
                <Label required>URL</Label>
                <Input 
                  type="url" 
                  value={formData.url} 
                  onChange={e => setFormData({ ...formData, url: e.target.value })} 
                  placeholder="https://..." 
                  required 
                />
              </div>
              
              <div>
                <Label required>Icon (Lucide name)</Label>
                <Input 
                  value={formData.icon} 
                  onChange={e => setFormData({ ...formData, icon: e.target.value })} 
                  placeholder="e.g. Code2, Globe" 
                  required 
                />
              </div>
              
              <div>
                <Label>Order</Label>
                <Input 
                  type="number" 
                  value={formData.order_index} 
                  onChange={e => setFormData({ ...formData, order_index: parseInt(e.target.value) })} 
                />
              </div>
            </div>
            
            <div className="mt-8 flex gap-3">
              <Button type="submit" isLoading={saving} className="flex-1">
                <Save size={16} /> {editingId ? 'Update' : 'Add'}
              </Button>
              {editingId && (
                <Button type="button" variant="ghost" onClick={() => { setEditingId(null); setFormData(defaultForm); }} className="px-4">
                  <X size={16} />
                </Button>
              )}
            </div>
          </form>
        </div>

        {/* List */}
        <div className="lg:col-span-2">
          {loading ? (
            <div className="flex items-center justify-center h-64 text-[#8888a8]">
              <Loader2 className="animate-spin mr-2" size={24} /> Loading...
            </div>
          ) : (
            <div className="glass-card rounded-2xl overflow-hidden" style={{ border: "1px solid rgba(255,255,255,0.08)" }}>
              <div className="overflow-x-auto custom-scrollbar">
                <table className="w-full text-left text-sm whitespace-nowrap">
                  <thead className="bg-[#ffffff05] border-b" style={{ borderColor: "rgba(255,255,255,0.08)" }}>
                    <tr>
                      <th className="px-6 py-4 font-medium text-[#8888a8]">Platform</th>
                      <th className="px-6 py-4 font-medium text-[#8888a8]">Icon</th>
                      <th className="px-6 py-4 font-medium text-[#8888a8]">URL</th>
                      <th className="px-6 py-4 font-medium text-[#8888a8] text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#ffffff08]">
                    {links.map(link => (
                      <tr key={link.id} className="hover:bg-[#ffffff03] group transition-colors">
                        <td className="px-6 py-4 font-medium text-gray-200">{link.name}</td>
                        <td className="px-6 py-4 text-[#8888a8] text-xs">{link.icon}</td>
                        <td className="px-6 py-4 text-[#4f9dff] text-xs truncate max-w-[200px]">
                          <a href={link.url} target="_blank" rel="noreferrer" className="hover:underline">{link.url}</a>
                        </td>
                        <td className="px-6 py-4 text-right">
                          <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                            <button onClick={() => handleEdit(link)} className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-[#4f9dff] transition-colors"><Edit2 size={14} /></button>
                            <button onClick={() => handleDelete(link.id)} className="p-2 rounded-lg bg-white/5 hover:bg-red-500/20 text-red-400 transition-colors"><Trash2 size={14} /></button>
                          </div>
                        </td>
                      </tr>
                    ))}
                    {links.length === 0 && <tr><td colSpan={4} className="px-6 py-12 text-center text-[#8888a8]">No links yet.</td></tr>}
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
