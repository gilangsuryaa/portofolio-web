import { getSupabaseBrowserClient, isSupabaseConfigured } from './supabase/client';

/**
 * Compress an image file on the client-side to keep size small for database & storage
 */
export async function compressImage(file: File, maxWidth = 1600, maxHeight = 1600, quality = 0.85): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (event) => {
      const img = new Image();
      img.onload = () => {
        let width = img.width;
        let height = img.height;

        if (width > maxWidth || height > maxHeight) {
          if (width / height > maxWidth / maxHeight) {
            height = Math.round((height * maxWidth) / width);
            width = maxWidth;
          } else {
            width = Math.round((width * maxHeight) / height);
            height = maxHeight;
          }
        }

        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(event.target?.result as string);
          return;
        }

        ctx.drawImage(img, 0, 0, width, height);
        // Convert to webp if supported, or jpeg
        const dataUrl = canvas.toDataURL('image/webp', quality);
        resolve(dataUrl);
      };
      img.onerror = () => reject(new Error('Failed to load image for compression'));
      img.src = event.target?.result as string;
    };
    reader.onerror = (err) => reject(err);
    reader.readAsDataURL(file);
  });
}

const IMAGE_TYPES = new Map([
  ['image/jpeg', 'jpg'],
  ['image/png', 'png'],
  ['image/webp', 'webp'],
  ['image/gif', 'gif'],
]);
const DOCUMENT_TYPES = new Map([['application/pdf', 'pdf']]);
const MAX_IMAGE_BYTES = 8 * 1024 * 1024;
const MAX_DOCUMENT_BYTES = 10 * 1024 * 1024;

function safeFolder(folder: string): string {
  const segments = folder
    .split('/')
    .map((segment) => segment.replace(/[^a-zA-Z0-9_-]/g, ''))
    .filter(Boolean);
  return segments.length > 0 ? segments.join('/') : 'uploads';
}

function validateFile(file: File): { extension: string } | { error: string } {
  const imageExtension = IMAGE_TYPES.get(file.type);
  if (imageExtension) {
    if (file.size > MAX_IMAGE_BYTES) return { error: 'Ukuran gambar maksimal 8 MB.' };
    return { extension: imageExtension };
  }

  const documentExtension = DOCUMENT_TYPES.get(file.type);
  if (documentExtension) {
    if (file.size > MAX_DOCUMENT_BYTES) return { error: 'Ukuran dokumen maksimal 10 MB.' };
    return { extension: documentExtension };
  }

  return { error: 'Tipe file tidak diizinkan. Gunakan JPG, PNG, WEBP, GIF, atau PDF.' };
}

/**
 * Upload a file (image or pdf) to Supabase Storage, with fallback to Base64 DataURL
 */
export async function uploadFile(
  file: File,
  folder = 'uploads',
  bucket = 'portfolio'
): Promise<{ url: string; error?: string }> {
  const supabase = getSupabaseBrowserClient();

  const validation = validateFile(file);
  if ('error' in validation) return { url: '', error: validation.error };

  const isImage = file.type.startsWith('image/');

  if (supabase && isSupabaseConfigured) {
    try {
      const fileName = `${safeFolder(folder)}/${Date.now()}-${crypto.randomUUID()}.${validation.extension}`;

      const { data, error } = await supabase.storage
        .from(bucket)
        .upload(fileName, file, {
          cacheControl: '3600',
          upsert: false,
        });

      if (!error && data) {
        const { data: publicUrlData } = supabase.storage
          .from(bucket)
          .getPublicUrl(fileName);

        if (publicUrlData?.publicUrl) {
          return { url: publicUrlData.publicUrl };
        }
      } else {
        console.warn('Supabase storage upload returned error (falling back to Base64 data):', error?.message);
      }
    } catch (err: any) {
      console.warn('Storage upload catch error, using Base64 fallback:', err?.message);
    }
  }

  // Fallback: Convert to Base64 data URL
  try {
    if (isImage) {
      const compressedDataUrl = await compressImage(file);
      return { url: compressedDataUrl };
    } else {
      // PDF or other documents
      return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = (e) => resolve({ url: e.target?.result as string });
        reader.onerror = (e) => reject({ url: '', error: 'Failed to read file' });
        reader.readAsDataURL(file);
      });
    }
  } catch (err: any) {
    return { url: '', error: err?.message || 'Gagal memproses file.' };
  }
}
