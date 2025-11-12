
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://iplqnbscmrsrwwrlfdad.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImlwbHFuYnNjbXJzcnd3cmxmZGFkIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjI4NjU5MTksImV4cCI6MjA3ODQ0MTkxOX0.wilRWz4mlIW2o0Difhnx7paFSx4WvJcqcr5P5xPF5VU';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);