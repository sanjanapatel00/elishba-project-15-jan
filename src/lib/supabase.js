import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://xwljhmqhnnzqhahlghbb.supabase.co'
const supabaseAnonKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inh3bGpobXFobm56cWhhaGxnaGJiIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjM1NDUzMzksImV4cCI6MjA3OTEyMTMzOX0.e5lIYnmFXHHSjrjKiXb59Bk3WdZOdShE6rWD0PKtW6c";

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
