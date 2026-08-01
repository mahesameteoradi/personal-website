"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { Save, AlertCircle, CheckCircle2 } from "lucide-react";
import FileUpload from "@/components/admin/FileUpload";
import PageTransition from "@/components/admin/PageTransition";
import { Input } from "@/components/admin/ui/Input";
import { Textarea } from "@/components/admin/ui/Textarea";
import { Label } from "@/components/admin/ui/Label";
import { Button } from "@/components/admin/ui/Button";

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
    bio: "",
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
          className="mb-6 p-4 rounded-xl flex items-center gap-3 text-sm border bg-opacity-10"
          style={{
            backgroundColor: message.type === 'success' ? 'rgba(34,197,94,0.1)' : 'rgba(239,68,68,0.1)',
            borderColor: message.type === 'success' ? 'rgba(34,197,94,0.2)' : 'rgba(239,68,68,0.2)',
            color: message.type === 'success' ? '#22c55e' : '#ef4444'
          }}
        >
          {message.type === 'success' ? <CheckCircle2 size={16} /> : <AlertCircle size={16} />}
          {message.text}
        </div>
      )}

      <form onSubmit={handleSubmit} className="glass-card rounded-2xl p-6 md:p-8" style={{ border: "1px solid rgba(255,255,255,0.08)" }}>
        <div className="grid md:grid-cols-2 gap-x-8 gap-y-6 mb-8">
          <div>
            <Label required>Full Name</Label>
            <Input 
              value={formData.name} 
              onChange={e => setFormData({...formData, name: e.target.value})} 
              required 
              placeholder="John Doe"
            />
          </div>
          
          <div>
            <Label required>Short Name / Initials</Label>
            <Input 
              value={formData.name_short} 
              onChange={e => setFormData({...formData, name_short: e.target.value})} 
              required 
              placeholder="John"
            />
          </div>
          
          <div className="md:col-span-2">
            <Label required>Role</Label>
            <Input 
              value={formData.role} 
              onChange={e => setFormData({...formData, role: e.target.value})} 
              required 
              placeholder="Software Engineer"
            />
          </div>
          
          <div className="md:col-span-2">
            <Label required>Tagline</Label>
            <Textarea 
              rows={2}
              value={formData.tagline} 
              onChange={e => setFormData({...formData, tagline: e.target.value})} 
              required 
              placeholder="A brief catchy sentence about what you do..."
            />
          </div>
          
          <div className="md:col-span-2">
            <Label required>Biography (Separate paragraphs with blank lines)</Label>
            <Textarea 
              rows={8}
              value={formData.bio} 
              onChange={e => setFormData({...formData, bio: e.target.value})} 
              required 
              placeholder="Tell your story..."
            />
          </div>
          
          <div>
            <Label required>Location</Label>
            <Input 
              value={formData.location} 
              onChange={e => setFormData({...formData, location: e.target.value})} 
              required 
              placeholder="City, Country"
            />
          </div>
          
          <div>
            <Label required>Email</Label>
            <Input 
              type="email" 
              value={formData.email} 
              onChange={e => setFormData({...formData, email: e.target.value})} 
              required 
              placeholder="hello@example.com"
            />
          </div>
          
          <div>
            <Label>Resume URL</Label>
            <Input 
              type="url" 
              value={formData.resume_url} 
              onChange={e => setFormData({...formData, resume_url: e.target.value})} 
              placeholder="https://..."
            />
          </div>
          
          <div className="md:col-span-2 mt-2">
            <FileUpload 
              label="Avatar/Photo" 
              value={formData.avatar_url}
              onUpload={(url) => setFormData({...formData, avatar_url: url})}
              folder="avatars"
            />
          </div>

          <div className="md:col-span-2 flex items-center gap-3 mt-4 p-4 rounded-xl bg-[#ffffff05] border border-[#ffffff10]">
            <input 
              type="checkbox" 
              id="available"
              checked={formData.available_for_work} 
              onChange={e => setFormData({...formData, available_for_work: e.target.checked})} 
              className="w-5 h-5 rounded bg-[#ffffff10] border-[#ffffff20] text-[#4f9dff] focus:ring-[#4f9dff] focus:ring-offset-0 transition-colors"
            />
            <label htmlFor="available" className="text-sm font-medium cursor-pointer">Available for new projects</label>
          </div>
        </div>

        <div className="flex justify-end border-t pt-6" style={{ borderColor: "rgba(255,255,255,0.08)" }}>
          <Button type="submit" isLoading={saving}>
            <Save size={16} /> Save Changes
          </Button>
        </div>
      </form>
    </PageTransition>
  );
}
