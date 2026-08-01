"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { Trash2, Edit2, Save, X } from "lucide-react";

export default function StatsAdmin() {
  const [stats, setStats] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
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
    if (editingId) {
      await supabase.from('stats').update(formData).eq('id', editingId);
    } else {
      await supabase.from('stats').insert([formData]);
    }
    setEditingId(null);
    setFormData(defaultForm);
    loadData();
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

  const inputClass = "w-full px-4 py-3 rounded-xl text-sm outline-none transition-all duration-200";
  const inputStyle = {
    background: "rgba(255,255,255,0.03)",
    border: "1px solid rgba(255,255,255,0.08)",
    color: "#f0f0f8",
  };

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>Stats</h1>
        <p className="text-[#8888a8] text-sm mt-1">Edit the highlight numbers shown in the About section.</p>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Form */}
        <div className="lg:col-span-1">
          <form onSubmit={handleSubmit} className="glass-card rounded-2xl p-6 sticky top-8" style={{ border: "1px solid rgba(255,255,255,0.08)" }}>
            <h2 className="text-lg font-bold mb-4">{editingId ? 'Edit Stat' : 'Add Stat'}</h2>
            <div className="space-y-4">
              <div>
                <label className="text-xs text-[#8888a8] block mb-1">Value (e.g. "3+" or "40+")</label>
                <input type="text" value={formData.value} onChange={e => setFormData({ ...formData, value: e.target.value })} className={inputClass} style={inputStyle} required />
              </div>
              <div>
                <label className="text-xs text-[#8888a8] block mb-1">Label</label>
                <input type="text" value={formData.label} onChange={e => setFormData({ ...formData, label: e.target.value })} placeholder="e.g. Years Experience" className={inputClass} style={inputStyle} required />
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

        {/* Preview cards */}
        <div className="lg:col-span-2 grid sm:grid-cols-2 gap-4 content-start">
          {loading ? <p className="text-[#8888a8]">Loading...</p> : stats.map(stat => (
            <div key={stat.id} className="glass-card rounded-2xl p-6" style={{ border: "1px solid rgba(255,255,255,0.08)" }}>
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-3xl font-bold text-gradient" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>{stat.value}</p>
                  <p className="text-[#8888a8] text-sm mt-1">{stat.label}</p>
                </div>
                <div className="flex gap-2">
                  <button onClick={() => handleEdit(stat)} className="p-1.5 rounded-lg hover:bg-[#ffffff10] text-[#4f9dff] transition-colors"><Edit2 size={14} /></button>
                  <button onClick={() => handleDelete(stat.id)} className="p-1.5 rounded-lg hover:bg-[#ffffff10] text-red-400 transition-colors"><Trash2 size={14} /></button>
                </div>
              </div>
            </div>
          ))}
          {!loading && stats.length === 0 && (
            <div className="glass-card rounded-2xl p-6 text-center text-[#8888a8]" style={{ border: "1px solid rgba(255,255,255,0.08)" }}>No stats yet.</div>
          )}
        </div>
      </div>
    </div>
  );
}
