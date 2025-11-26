'use client'

import { useState } from 'react'
import { MapPin, MessageCircle, User as UserIcon, Heart, Share2, Camera, ChevronLeft } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import Link from 'next/link'

type Post = {
  id: string
  user: {
    nome: string
    nivel: string
    foto?: string
  }
  conteudo: string
  tipo: 'foto' | 'texto' | 'video'
  timestamp: string
  likes: number
  comentarios: number
  liked: boolean
}

export default function FeedPage() {
  const [posts, setPosts] = useState<Post[]>([
    {
      id: '1',
      user: { nome: 'João Pipeiro', nivel: 'Mestre do Vento' },
      conteudo: 'Dia perfeito pra empinar! Vento tá show 🪁',
      tipo: 'texto',
      timestamp: 'há 5 minutos',
      likes: 24,
      comentarios: 8,
      liked: false
    },
    {
      id: '2',
      user: { nome: 'Maria Sky', nivel: 'Pipeiro' },
      conteudo: 'Olha essa rabiola que eu fiz! Ficou top demais 🎨',
      tipo: 'foto',
      timestamp: 'há 15 minutos',
      likes: 45,
      comentarios: 12,
      liked: true
    },
    {
      id: '3',
      user: { nome: 'Pedro Rabiola', nivel: 'Lenda do Céu' },
      conteudo: 'Rolê de pipa amanhã no parque! Quem vai? 🔥',
      tipo: 'texto',
      timestamp: 'há 1 hora',
      likes: 67,
      comentarios: 23,
      liked: false
    }
  ])
  const [novoPost, setNovoPost] = useState('')
  const [showNewPost, setShowNewPost] = useState(false)

  const handleLike = (postId: string) => {
    setPosts(posts.map(post => 
      post.id === postId 
        ? { ...post, liked: !post.liked, likes: post.liked ? post.likes - 1 : post.likes + 1 }
        : post
    ))
  }

  const handlePublicar = () => {
    if (novoPost.trim()) {
      const newPost: Post = {
        id: Date.now().toString(),
        user: { nome: 'Você', nivel: 'Aprendiz' },
        conteudo: novoPost,
        tipo: 'texto',
        timestamp: 'agora',
        likes: 0,
        comentarios: 0,
        liked: false
      }
      setPosts([newPost, ...posts])
      setNovoPost('')
      setShowNewPost(false)
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-gray-900">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#00A8FF] to-[#39FF87] p-4 shadow-lg">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-black text-white">Feed</h1>
          <Button
            onClick={() => setShowNewPost(!showNewPost)}
            size="icon"
            className="bg-white/20 hover:bg-white/30 text-white"
          >
            <Camera className="w-5 h-5" />
          </Button>
        </div>
      </div>

      {/* New Post Form */}
      {showNewPost && (
        <div className="bg-gray-800 p-4 border-b border-gray-700 animate-in slide-in-from-top duration-300">
          <Textarea
            placeholder="O que está acontecendo?"
            value={novoPost}
            onChange={(e) => setNovoPost(e.target.value)}
            className="bg-gray-900 border-gray-700 text-white placeholder:text-gray-500 mb-3 min-h-[100px]"
          />
          <div className="flex gap-2">
            <Button
              onClick={() => setShowNewPost(false)}
              variant="outline"
              className="flex-1 border-gray-700 text-gray-400 hover:bg-gray-700"
            >
              Cancelar
            </Button>
            <Button
              onClick={handlePublicar}
              className="flex-1 bg-gradient-to-r from-[#00A8FF] to-[#39FF87] hover:opacity-90 font-bold"
            >
              Publicar
            </Button>
          </div>
        </div>
      )}

      {/* Feed */}
      <div className="flex-1 overflow-y-auto pb-20">
        {posts.map((post) => (
          <div key={post.id} className="bg-gray-800 border-b border-gray-700 p-4">
            {/* User Info */}
            <div className="flex items-start gap-3 mb-3">
              <Avatar className="w-12 h-12 border-2 border-[#FFDD33]">
                <AvatarFallback className="bg-gradient-to-br from-[#FFDD33] to-[#FF6B2C] text-gray-900 font-black">
                  {post.user.nome.charAt(0)}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <p className="font-bold text-white">{post.user.nome}</p>
                <div className="flex items-center gap-2">
                  <Badge className="bg-[#00A8FF] text-white text-xs">
                    {post.user.nivel}
                  </Badge>
                  <span className="text-xs text-gray-500">{post.timestamp}</span>
                </div>
              </div>
            </div>

            {/* Content */}
            <p className="text-white mb-3 leading-relaxed">{post.conteudo}</p>

            {/* Actions */}
            <div className="flex items-center gap-6">
              <button
                onClick={() => handleLike(post.id)}
                className={`flex items-center gap-2 transition-colors ${
                  post.liked ? 'text-red-500' : 'text-gray-400 hover:text-red-500'
                }`}
              >
                <Heart className={`w-5 h-5 ${post.liked ? 'fill-current' : ''}`} />
                <span className="font-bold text-sm">{post.likes}</span>
              </button>
              <button className="flex items-center gap-2 text-gray-400 hover:text-[#00A8FF] transition-colors">
                <MessageCircle className="w-5 h-5" />
                <span className="font-bold text-sm">{post.comentarios}</span>
              </button>
              <button className="flex items-center gap-2 text-gray-400 hover:text-[#39FF87] transition-colors ml-auto">
                <Share2 className="w-5 h-5" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Bottom Navigation */}
      <nav className="bg-gray-800 border-t border-gray-700 px-2 py-3 flex justify-around items-center">
        <Link href="/mapa" className="flex flex-col items-center gap-1 text-gray-400 hover:text-white transition-colors">
          <MapPin className="w-6 h-6" />
          <span className="text-xs font-bold">Mapa</span>
        </Link>
        <Link href="/feed" className="flex flex-col items-center gap-1 text-[#00A8FF]">
          <MessageCircle className="w-6 h-6" strokeWidth={2.5} />
          <span className="text-xs font-bold">Feed</span>
        </Link>
        <Link href="/perfil" className="flex flex-col items-center gap-1 text-gray-400 hover:text-white transition-colors">
          <UserIcon className="w-6 h-6" />
          <span className="text-xs font-bold">Perfil</span>
        </Link>
      </nav>
    </div>
  )
}
