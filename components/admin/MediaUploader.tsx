import React, { useState } from 'react';
import { supabase } from '@/lib/supabase';
import { Loader2, Plus, Image as ImageIcon } from 'lucide-react';
import { useLanguage } from '@/lib/LanguageContext';

interface MediaUploaderProps {
  onUploadSuccess: (url: string) => void;
  folder?: string;
  label?: string;
}

export default function MediaUploader({ onUploadSuccess, folder = 'uploads', label = 'Upload Media' }: MediaUploaderProps) {
  const { isRtl } = useLanguage();
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;
    
    setIsUploading(true);
    setError(null);

    try {
      const file = files[0];
      const fileExt = file.name.split('.').pop();
      const fileName = `${Math.random().toString(36).substring(2)}-${Date.now()}.${fileExt}`;
      const filePath = `${folder}/${fileName}`;

      const { error: uploadError } = await supabase.storage
        .from('portfolio')
        .upload(filePath, file, { cacheControl: '3600', upsert: false });

      if (uploadError) throw uploadError;

      const { data } = supabase.storage.from('portfolio').getPublicUrl(filePath);
      
      // Save to media table if needed
      await supabase.from('media').insert([{
        file_name: fileName,
        file_url: data.publicUrl,
        file_type: file.type,
      }]);

      onUploadSuccess(data.publicUrl);
    } catch (err: any) {
      setError(err?.message || 'Failed to upload media.');
      console.error(err);
    } finally {
      setIsUploading(false);
      // Reset input
      e.target.value = '';
    }
  };

  return (
    <div className="flex flex-col gap-2">
      <label className="border border-gold/25 hover:border-gold px-4 py-3 text-xs font-mono tracking-widest text-gold hover:bg-gold/5 transition-colors cursor-pointer select-none flex items-center justify-center gap-2">
        {isUploading ? (
          <Loader2 className="w-4 h-4 animate-spin" />
        ) : (
          <ImageIcon className="w-4 h-4" />
        )}
        <span>{isUploading ? (isRtl ? 'جاري الرفع...' : 'Uploading...') : label}</span>
        <input
          type="file"
          accept="image/*,video/*"
          className="hidden"
          disabled={isUploading}
          onChange={handleUpload}
        />
      </label>
      {error && <span className="text-red-500 text-[10px] uppercase font-mono">{error}</span>}
    </div>
  );
}
