"use client";

import { useState, useCallback } from "react";
import { Upload, X, Loader2, Image as ImageIcon, Music, CheckCircle2 } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import Cropper from 'react-easy-crop';
import getCroppedImg from '@/lib/utils/cropImage';

interface FileUploadProps {
  label: string;
  bucket?: string;
  folder?: string;
  accept?: string;
  onUpload: (url: string) => void;
  value: string;
  type?: "image" | "audio";
}

export default function FileUpload({
  label,
  bucket = "public",
  folder = "uploads",
  accept = "image/*",
  onUpload,
  value,
  type = "image",
}: FileUploadProps) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const supabase = createClient();

  // Cropping states
  const [imageToCrop, setImageToCrop] = useState<string | null>(null);
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [croppedAreaPixels, setCroppedAreaPixels] = useState(null);

  const onCropComplete = useCallback((croppedArea: any, croppedAreaPixels: any) => {
    setCroppedAreaPixels(croppedAreaPixels);
  }, []);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    
    // reset input value so selecting the same file works again
    e.target.value = "";

    if (type === "image") {
      const reader = new FileReader();
      reader.addEventListener('load', () => {
        setImageToCrop(reader.result as string);
      });
      reader.readAsDataURL(file);
    } else {
      await uploadFile(file);
    }
  };

  const handleCropAndUpload = async () => {
    if (!imageToCrop || !croppedAreaPixels) return;

    try {
      setUploading(true);
      setError(null);
      
      const croppedImage = await getCroppedImg(imageToCrop, croppedAreaPixels);
      if (croppedImage) {
        await uploadFile(croppedImage);
      }
      setImageToCrop(null);
    } catch (err: any) {
      setError(err.message || "Error cropping image");
      setUploading(false);
    }
  };

  const uploadFile = async (file: File | Blob) => {
    try {
      setUploading(true);
      setError(null);
      setSuccess(false);

      // Create a unique file name
      // Handle File or Blob correctly
      const fileNameStr = (file instanceof File) ? file.name : 'cropped.jpeg';
      const fileExt = fileNameStr.split(".").pop() || 'jpeg';
      const uniqueId = typeof crypto !== 'undefined' && crypto.randomUUID 
        ? crypto.randomUUID() 
        : Date.now() + '-' + Math.random().toString(36).substring(2);
      const fileName = `${uniqueId}.${fileExt}`;
      const filePath = `${folder}/${fileName}`;

      // Upload to Supabase Storage
      const { error: uploadError } = await supabase.storage
        .from(bucket)
        .upload(filePath, file);

      if (uploadError) throw uploadError;

      // Get public URL
      const { data } = supabase.storage.from(bucket).getPublicUrl(filePath);
      
      onUpload(data.publicUrl);
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    } catch (err: any) {
      setError(err.message || "Error uploading file");
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="mb-4">
      <label className="block text-xs font-medium text-[#8888a8] mb-2 uppercase tracking-wider flex items-center gap-2">
        {label}
        {success && (
          <span className="text-green-500 flex items-center gap-1 text-[10px] normal-case tracking-normal">
            <CheckCircle2 size={12} /> Berhasil diunggah!
          </span>
        )}
      </label>

      {error && (
        <div className="text-red-400 text-xs mb-2">{error}</div>
      )}

      {value ? (
        <div className="relative rounded-xl overflow-hidden border border-[#ffffff15] bg-[#ffffff05] group">
          {type === "image" ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={value} alt="Uploaded file" className="w-full h-40 object-cover" />
          ) : (
            <div className="flex flex-col items-center justify-center h-40 text-[#a78bfa]">
              <Music size={40} className="mb-2" />
              <span className="text-xs break-all px-4 text-center">{value.split("/").pop()}</span>
            </div>
          )}
          
          <div className="absolute inset-0 bg-black/60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
            <button
              type="button"
              onClick={() => onUpload("")}
              className="p-2 bg-red-500/20 text-red-400 rounded-full hover:bg-red-500/40 transition-colors"
            >
              <X size={20} />
            </button>
          </div>
        </div>
      ) : (
        <label className="relative flex flex-col items-center justify-center w-full h-40 border-2 border-dashed border-[#ffffff15] rounded-xl cursor-pointer bg-[#ffffff02] hover:bg-[#ffffff05] hover:border-[#4f9dff] transition-all">
          <div className="flex flex-col items-center justify-center pt-5 pb-6 text-[#8888a8]">
            {uploading ? (
              <Loader2 size={28} className="animate-spin text-[#4f9dff] mb-2" />
            ) : type === "image" ? (
              <ImageIcon size={28} className="mb-2" />
            ) : (
              <Upload size={28} className="mb-2" />
            )}
            <p className="text-sm font-medium">
              {uploading ? "Uploading..." : "Click to upload"}
            </p>
            <p className="text-xs mt-1 text-[#555570]">
              {type === "image" ? "SVG, PNG, JPG or GIF" : "MP3, WAV, OGG"}
            </p>
          </div>
          <input
            type="file"
            className="hidden"
            accept={accept}
            onChange={handleFileChange}
            disabled={uploading}
          />
        </label>
      )}

      {/* Cropper Modal */}
      {imageToCrop && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-4">
          <div className="bg-[#111118] border border-[#ffffff15] rounded-2xl w-full max-w-md overflow-hidden flex flex-col h-[500px]">
            <div className="p-4 border-b border-[#ffffff15] flex justify-between items-center bg-[#111118]">
              <h3 className="font-semibold text-white">Sesuaikan Foto</h3>
              <button 
                onClick={() => setImageToCrop(null)}
                className="text-[#8888a8] hover:text-white"
              >
                <X size={20} />
              </button>
            </div>
            
            <div className="relative flex-1 bg-black">
              <Cropper
                image={imageToCrop}
                crop={crop}
                zoom={zoom}
                aspect={1}
                onCropChange={setCrop}
                onCropComplete={onCropComplete}
                onZoomChange={setZoom}
              />
            </div>

            <div className="p-4 border-t border-[#ffffff15] bg-[#111118]">
              <div className="flex items-center gap-4 mb-4">
                <span className="text-xs text-[#8888a8]">Zoom</span>
                <input
                  type="range"
                  value={zoom}
                  min={1}
                  max={3}
                  step={0.1}
                  aria-labelledby="Zoom"
                  onChange={(e) => setZoom(Number(e.target.value))}
                  className="w-full h-1 bg-[#ffffff15] rounded-lg appearance-none cursor-pointer"
                />
              </div>
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setImageToCrop(null)}
                  className="px-4 py-2 rounded-lg text-sm font-medium text-[#8888a8] hover:text-white transition-colors"
                >
                  Batal
                </button>
                <button
                  type="button"
                  onClick={handleCropAndUpload}
                  disabled={uploading}
                  className="btn-primary"
                >
                  {uploading ? (
                    <><Loader2 size={16} className="animate-spin" /> Memproses...</>
                  ) : (
                    'Simpan & Unggah'
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
