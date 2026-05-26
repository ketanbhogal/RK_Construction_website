import { createClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';
dotenv.config();

const supabase = createClient(
  process.env.VITE_SUPABASE_URL,
  process.env.VITE_SUPABASE_SERVICE_ROLE_KEY // Use service role key to bypass RLS and create buckets
);

async function createBucket() {
  const { data, error } = await supabase.storage.createBucket('gallery-media', {
    public: true,
    allowedMimeTypes: ['image/*', 'video/*'],
    fileSizeLimit: 52428800 // 50MB
  });

  if (error) {
    if (error.message.includes('already exists') || error.message.includes('Duplicate')) {
      console.log('Bucket "gallery-media" already exists. Updating to public...');
      await supabase.storage.updateBucket('gallery-media', {
        public: true,
        allowedMimeTypes: ['image/*', 'video/*'],
        fileSizeLimit: 52428800
      });
      console.log('Bucket updated successfully.');
    } else {
      console.error('Error creating bucket:', error);
    }
  } else {
    console.log('Successfully created public bucket "gallery-media":', data);
  }
}

createBucket();
