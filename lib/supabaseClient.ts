import { createClient } from '@supabase/supabase-js';

// TODO: Reemplaza estas credenciales con las de tu proyecto
// Puedes obtenerlas en la configuración de tu proyecto de Supabase
const supabaseUrl = 'https://vqtxvftvhosmwfakbmgd.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InZxdHh2ZnR2aG9zbXdmYWtibWdkIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjEyMjUxMjksImV4cCI6MjA3NjgwMTEyOX0.NVtFkE4sKys7nSbiNn4NSrLUnIn-AasFRnb7xmJQKMw';

console.warn("Usando credenciales de Supabase de ejemplo. Por favor, actualiza lib/supabaseClient.ts con la URL y la Anon Key de tu propio proyecto.");

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
