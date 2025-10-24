import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://db.lehpkstcwcnijhcgijpv.supabase.co'
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImRsLmxlaHBrc3Rjd2NuampoY2dpanB2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3MzAzNjYzMTksImV4cCI6MjA0NTk0MjMxOX0.aEaR2rJ2n3a4q5b6c7d8e9f0g1h2i3j4k5l6m7n8o9p'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)