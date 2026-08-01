"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { Save, AlertCircle, CheckCircle2 } from "lucide-react";
import FileUpload from "@/components/admin/FileUpload";
import PageTransition from "@/components/admin/PageTransition";

export default function PersonalInfoAdmin() {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null);
  const supabase = createClient();

  const [formData, setFormData] = useState({
    id: "",
    name: "",
    name_short: "",
    role: "",
    tagline: "",
    bio: "", // Will join/split array for textarea
    location: "",
    email: "",
    resume_url: "",
    avatar_url: "",
    available_for_work: false
  });

  useEffect(() => {
    async function loadData() {
      const { data, error } = await supabase
        .from('personal_info')
        .select('*')
        .single();
      
      if (data) {
        setFormData({
          id: data.id,
          name: data.name,
          name_short: data.name_short,
          role: data.role,
          tagline: data.tagline,
          bio: data.bio.join('\n\n'),
          location: data.location,
          email: data.email,
          resume_url: data.resume_url || "",
          avatar_url: data.avatar_url || "",
          available_for_work: data.available_for_work
        });
      }
      setLoading(false);
    }
    loadData();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setMessage(null);

    const updateData = {
      name: formData.name,
      name_short: formData.name_short,
      role: formData.role,
      tagline: formData.tagline,
      bio: formData.bio.split('\n\n').filter(p => p.trim() !== ''),
      location: formData.location,
      email: formData.email,
      resume_url: formData.resume_url,
      avatar_url: formData.avatar_url,
      available_for_work: formData.available_for_work,
      updated_at: new Date().toISOString()
    };

    let result;
    if (formData.id) {
      result = await supabase.from('personal_info').update(updateData).eq('id', formData.id);
    } else {
      result = await supabase.from('personal_info').insert([updateData]);
    }

    if (result.error) {
      setMessage({ type: 'error', text: result.error.message });
    } else {
      setMessage({ type: 'success', text: 'Personal info updated successfully!' });
      setTimeout(() => setMessage(null), 3000);
    }
    
    setSaving(false);
  };

  const inputClass = "w-full px-4 py-3 rounded-xl text-sm outline-none transition-all duration-200 focus:ring-0";
  const inputStyle = {
    background: "rgba(255,255,255,0.03)",
    border: "1px solid rgba(255,255,255,0.08)",
    color: "#f0f0f8",
  };

  if (loading) return <div>Loading...</div>;

  return (
    <PageTransition>
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>Personal Info</h1>
          <p className="text-[#8888a8] text-sm mt-1">Manage your identity and main bio.</p>
        </div>
      </div>

      {message && (
        <div 
          className="mb-6 p-4 rounded-xl flex items-center gap-3 text-sm"
          style={{
            background: message.type === 'success' ? 'rgba(34,197,94,0.1)' : 'rgba(239,68,68,0.1)',
            border: `1px solid ${message.type === 'success' ? 'rgba(34,197,94,0.2)' : 'rgba(239,68,68,0.2)'}`,
            color: message.type === 'success' ? '#22c55e' : '#ef4444'
          }}
        >
          {message.type === 'success' ? <CheckCircle2 size={16} /> : <AlertCircle size={16} />}
          {message.text}
        </div>
      )}

      <form onSubmit={handleSubmit} className="glass-card rounded-2xl p-6" style={{ border: "1px solid rgba(255,255,255,0.08)" }}>
        <div className="grid md:grid-cols-2 gap-6 mb-6">
          <div>
            <label className="block text-xs font-medium text-[#8888a8] mb-2 uppercase tracking-wider">Full Name</label>
            <input 
              type="text" 
              value={formData.name} 
              onChange={e => setFormData({...formData, name: e.target.value})} 
              className={inputClass} style={inputStyle} required 
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-[#8888a8] mb-2 uppercase tracking-wider">Short Name / Initials</label>
            <input 
              type="text" 
              value={formData.name_short} 
              onChange={e => setFormData({...formData, name_short: e.target.value})} 
              className={inputClass} style={inputStyle} required 
            />
          </div>
          <div className="md:col-span-2">
            <label className="block text-xs font-medium text-[#8888a8] mb-2 uppercase tracking-wider">Role</label>
            <input 
              type="text" 
              value={formData.role} 
              onChange={e => setFormData({...formData, role: e.target.value})} 
              className={inputClass} style={inputStyle} required 
            />
          </div>
          <div className="md:col-span-2">
            <label className="block text-xs font-medium text-[#8888a8] mb-2 uppercase tracking-wider">Tagline</label>
            <textarea 
              rows={2}
              value={formData.tagline} 
              onChange={e => setFormData({...formData, tagline: e.target.value})} 
              className={inputClass} style={inputStyle} required 
            />
          </div>
          <div className="md:col-span-2">
            <label className="block text-xs font-medium text-[#8888a8] mb-2 uppercase tracking-wider">Biography (Separate paragraphs with blank lines)</label>
            <textarea 
              rows={8}
              value={formData.bio} 
              onChange={e => setFormData({...formData, bio: e.target.value})} 
              className={inputClass} style={inputStyle} required 
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-[#8888a8] mb-2 uppercase tracking-wider">Location</label>
            <input 
              type="text" 
              value={formData.location} 
              onChange={e => setFormData({...formData, location: e.target.value})} 
              className={inputClass} style={inputStyle} required 
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-[#8888a8] mb-2 uppercase tracking-wider">Email</label>
            <input 
              type="email" 
              value={formData.email} 
              onChange={e => setFormData({...formData, email: e.target.value})} 
              className={inputClass} style={inputStyle} required 
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-[#8888a8] mb-2 uppercase tracking-wider">Resume URL</label>
            <input 
              type="url" 
              value={formData.resume_url} 
              onChange={e => setFormData({...formData, resume_url: e.target.value})} 
              className={inputClass} style={inputStyle} 
            />
          </div>
          <FileUpload 
            label="Avatar/Photo" 
            value={formData.avatar_url}
            onUpload={(url) => setFormData({...formData, avatar_url: url})}
            folder="avatars"
          />

          <div className="flex items-center gap-3 mt-8">
            <input 
              type="checkbox" 
              id="available"
              checked={formData.available_for_work} 
              onChange={e => setFormData({...formData, available_for_work: e.target.checked})} 
              className="w-4 h-4 rounded bg-[#ffffff08] border-[#ffffff15]"
            />
            <label htmlFor="available" className="text-sm">Available for new projects</label>
          </div>
        </div>

        <div className="flex justify-end border-t pt-6" style={{ borderColor: "rgba(255,255,255,0.08)" }}>
          <button 
            type="submit" 
            disabled={saving}
            className="btn-primary"
            style={{ opacity: saving ? 0.7 : 1 }}
          >
            <Save size={16} />
            {saving ? 'Saving...' : 'Save Changes'}
          </button>
        </div>
      </form>
    </PageTransition>
  );
}
