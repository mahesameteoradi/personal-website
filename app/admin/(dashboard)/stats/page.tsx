"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { Trash2, Edit2, Save, X, Loader2 } from "lucide-react";
import PageTransition from "@/components/admin/PageTransition";
import { Input } from "@/components/admin/ui/Input";
import { Label } from "@/components/admin/ui/Label";
import { Button } from "@/components/admin/ui/Button";

export default function StatsAdmin() {
  const [stats, setStats] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const supabase = createClient();

  const defaultForm = { label: "", value: "", order_index: 0 };
  const [formData, setFormData] = useState(defaultForm);

  const loadData = async () => {
    setLoading(true);
    const { data } = await supabase.from('stats').select('*').order('order_index');
    if (data) setStats(data);
    setLoading(false);
  };

  useEffect(() => { loadData(); }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    if (editingId) {
      await supabase.from('stats').update(formData).eq('id', editingId);
    } else {
      await supabase.from('stats').insert([formData]);
    }
    setEditingId(null);
    setFormData(defaultForm);
    await loadData();
    setSaving(false);
  };

  const handleEdit = (stat: any) => {
    setEditingId(stat.id);
    setFormData({ label: stat.label, value: stat.value, order_index: stat.order_index });
  };

  const handleDelete = async (id: string) => {
    if (confirm("Delete this stat?")) {
      await supabase.from('stats').delete().eq('id', id);
      loadData();
    }
  };

  return (
    <PageTransition>
      <div className="mb-8">
        <h1 className="text-2xl font-bold" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>Stats</h1>
        <p className="text-[#8888a8] text-sm mt-1">Edit the highlight numbers shown in the About section.</p>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Form */}
        <div className="lg:col-span-1">
          <form onSubmit={handleSubmit} className="glass-card rounded-2xl p-6 md:p-8 sticky top-8" style={{ border: "1px solid rgba(255,255,255,0.08)" }}>
            <h2 className="text-lg font-bold mb-6">{editingId ? 'Edit Stat' : 'Add Stat'}</h2>
            
            <div className="space-y-5">
              <div>
                <Label required>Value (e.g. "3+" or "40+")</Label>
                <Input 
                  value={formData.value} 
                  onChange={e => setFormData({ ...formData, value: e.target.value })} 
                  required 
                />
              </div>
              
              <div>
                <Label required>Label</Label>
                <Input 
                  value={formData.label} 
                  onChange={e => setFormData({ ...formData, label: e.target.value })} 
                  placeholder="e.g. Years Experience" 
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

        {/* Preview cards */}
        <div className="lg:col-span-2 grid sm:grid-cols-2 gap-4 content-start">
          {loading ? (
            <div className="col-span-2 flex items-center justify-center h-64 text-[#8888a8]">
              <Loader2 className="animate-spin mr-2" size={24} /> Loading...
            </div>
          ) : stats.map(stat => (
            <div key={stat.id} className="glass-card rounded-2xl p-6 group transition-colors hover:bg-white/5" style={{ border: "1px solid rgba(255,255,255,0.08)" }}>
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-4xl font-bold text-gradient mb-2" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>{stat.value}</p>
                  <p className="text-[#8888a8] text-sm font-medium">{stat.label}</p>
                </div>
                <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button onClick={() => handleEdit(stat)} className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-[#4f9dff] transition-colors"><Edit2 size={14} /></button>
                  <button onClick={() => handleDelete(stat.id)} className="p-2 rounded-lg bg-white/5 hover:bg-red-500/20 text-red-400 transition-colors"><Trash2 size={14} /></button>
                </div>
              </div>
            </div>
          ))}
          {!loading && stats.length === 0 && (
            <div className="col-span-2 glass-card rounded-2xl p-12 text-center text-[#8888a8]" style={{ border: "1px solid rgba(255,255,255,0.08)" }}>No stats yet.</div>
          )}
        </div>
      </div>
    </PageTransition>
  );
}
