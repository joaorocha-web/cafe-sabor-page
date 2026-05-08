import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://leaunnfrzgbbbdkuzslu.supabase.co'
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImxlYXVubmZyemdiYmJka3V6c2x1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzgxNjc2MzgsImV4cCI6MjA5Mzc0MzYzOH0.8vBxK00-ln-f9OYx6r3uQPLnHSqzRkFSFKWj0gpwGMI'

export const supabase = createClient(supabaseUrl, supabaseKey)