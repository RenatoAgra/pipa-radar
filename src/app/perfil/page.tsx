'use client'

import { useState, useEffect } from 'react'
import { MapPin, MessageCircle, User as UserIcon, Trophy, Star, Settings, LogOut, Edit } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

type UserProfile = {
  id: string
  nome: string
  email: string
  foto?: string
  bio?: string
  regiao?: string
  pontos: number
  nivel: string
}

const niveis = [
  { nome: 'Aprendiz', min: 0, max: 100, cor: 'from-gray-400 to-gray-500' },
  { nome: 'Pipeiro', min: 100, max: 500, cor: 'from-blue-400 to-blue-500' },
  { nome: 'Mestre do Vento', min: 500, max: 1500, cor: 'from-purple-400 to-purple-500' },
  { nome: 'Lenda do Céu', min: 1500, max: 9999, cor: 'from-yellow-400 to-orange-500' }
]

export default function PerfilPage() {
  const [user, setUser] = useState<UserProfile | null>(null)
  const router = useRouter()

  useEffect(() => {
    const userData = localStorage.getItem('pipaRadarUser')
    if (userData) {
      setUser(JSON.parse(userData))
    } else {
      router.push('/login')
    }
  }, [router])

  if (!user) return null

  const nivelAtual = niveis.find(n => user.pontos >= n.min && user.pontos < n.max) || niveis[0]
  const progressoNivel = ((user.pontos - nivelAtual.min) / (nivelAtual.max - nivelAtual.min)) * 100

  const handleLogout = () => {
    localStorage.removeItem('pipaRadarUser')
    router.push('/login')
  }

  return (
    <div className="min-h-screen flex flex-col bg-gray-900">
      {/* Header com Background Gradient */}
      <div className={`bg-gradient-to-br ${nivelAtual.cor} p-6 pb-20 relative`}>
        <div className="flex justify-between items-start mb-6">
          <h1 className="text-2xl font-black text-white">Perfil</h1>
          <Button
            variant="ghost"
            size="icon"
            className="text-white hover:bg-white/20"
          >
            <Settings className="w-5 h-5" />
          </Button>
        </div>
      </div>

      {/* Profile Card */}
      <div className="px-6 -mt-16 pb-20">
        <div className="bg-gray-800 rounded-3xl p-6 shadow-2xl border border-gray-700">
          {/* Avatar e Info Principal */}
          <div className="flex items-start gap-4 mb-6">
            <Avatar className="w-24 h-24 border-4 border-white shadow-lg">
              <AvatarFallback className={`bg-gradient-to-br ${nivelAtual.cor} text-white font-black text-3xl`}>
                {user.nome.charAt(0)}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <h2 className="text-2xl font-black text-white mb-1">{user.nome}</h2>
              <p className="text-gray-400 text-sm mb-2">{user.email}</p>
              {user.regiao && (
                <p className="text-gray-400 text-sm flex items-center gap-1">
                  <MapPin className="w-4 h-4" />
                  {user.regiao}
                </p>
              )}
            </div>
            <Button
              size="icon"
              variant="ghost"
              className="text-gray-400 hover:text-white"
            >
              <Edit className="w-5 h-5" />
            </Button>
          </div>

          {/* Bio */}
          {user.bio && (
            <p className="text-gray-300 mb-6 leading-relaxed">
              {user.bio}
            </p>
          )}

          {/* Nível e Progresso */}
          <div className="bg-gray-900 rounded-2xl p-4 mb-6">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <Trophy className={`w-5 h-5 text-[#FFDD33]`} />
                <span className="font-bold text-white">{nivelAtual.nome}</span>
              </div>
              <Badge className={`bg-gradient-to-r ${nivelAtual.cor} text-white font-bold`}>
                {user.pontos} pts
              </Badge>
            </div>
            <Progress value={progressoNivel} className="h-3 bg-gray-800" />
            <p className="text-xs text-gray-500 mt-2">
              {nivelAtual.max - user.pontos} pontos para o próximo nível
            </p>
          </div>

          {/* Estatísticas */}
          <div className="grid grid-cols-3 gap-3 mb-6">
            <div className="bg-gray-900 rounded-xl p-3 text-center">
              <p className="text-2xl font-black text-[#FFDD33]">12</p>
              <p className="text-xs text-gray-400 font-bold">Posts</p>
            </div>
            <div className="bg-gray-900 rounded-xl p-3 text-center">
              <p className="text-2xl font-black text-[#00A8FF]">45</p>
              <p className="text-xs text-gray-400 font-bold">Amigos</p>
            </div>
            <div className="bg-gray-900 rounded-xl p-3 text-center">
              <p className="text-2xl font-black text-[#39FF87]">8h</p>
              <p className="text-xs text-gray-400 font-bold">Empinando</p>
            </div>
          </div>

          {/* Conquistas */}
          <div className="mb-6">
            <h3 className="text-lg font-black text-white mb-3 flex items-center gap-2">
              <Star className="w-5 h-5 text-[#FFDD33]" />
              Conquistas
            </h3>
            <div className="flex gap-2 overflow-x-auto pb-2">
              {['🏆', '🎯', '⭐', '🔥', '💎'].map((emoji, i) => (
                <div
                  key={i}
                  className="flex-shrink-0 w-16 h-16 bg-gradient-to-br from-[#FFDD33] to-[#FF6B2C] rounded-2xl flex items-center justify-center text-3xl shadow-lg"
                >
                  {emoji}
                </div>
              ))}
            </div>
          </div>

          {/* Botão Sair */}
          <Button
            onClick={handleLogout}
            variant="outline"
            className="w-full h-12 border-2 border-red-500 text-red-500 hover:bg-red-500 hover:text-white font-bold"
          >
            <LogOut className="w-5 h-5 mr-2" />
            Sair da Conta
          </Button>
        </div>
      </div>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-gray-800 border-t border-gray-700 px-2 py-3 flex justify-around items-center">
        <Link href="/mapa" className="flex flex-col items-center gap-1 text-gray-400 hover:text-white transition-colors">
          <MapPin className="w-6 h-6" />
          <span className="text-xs font-bold">Mapa</span>
        </Link>
        <Link href="/feed" className="flex flex-col items-center gap-1 text-gray-400 hover:text-white transition-colors">
          <MessageCircle className="w-6 h-6" />
          <span className="text-xs font-bold">Feed</span>
        </Link>
        <Link href="/perfil" className="flex flex-col items-center gap-1 text-[#FFDD33]">
          <UserIcon className="w-6 h-6" strokeWidth={2.5} />
          <span className="text-xs font-bold">Perfil</span>
        </Link>
      </nav>
    </div>
  )
}
