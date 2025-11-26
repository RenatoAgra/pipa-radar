import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || ''
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ''

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Types
export type User = {
  id: string
  nome: string
  email: string
  foto?: string
  bio?: string
  regiao?: string
  pontos: number
  nivel: string
  status_online: boolean
  status_empinando: boolean
  localizacao_lat?: number
  localizacao_long?: number
  created_at: string
}

export type Post = {
  id: string
  user_id: string
  tipo: 'foto' | 'video' | 'texto'
  conteudo: string
  timestamp: string
  likes: number
  comentarios: number
  user?: User
}

export type LocalAtivo = {
  id: string
  user_id: string
  lat: number
  long: number
  timestamp: string
  status_empinando: boolean
  user?: User
}
