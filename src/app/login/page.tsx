'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Mail, Lock, User, MapPin, ChevronLeft } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'

export default function LoginPage() {
  const [isLogin, setIsLogin] = useState(true)
  const [formData, setFormData] = useState({
    nome: '',
    email: '',
    senha: '',
    bio: '',
    regiao: ''
  })
  const router = useRouter()

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Simulação de login/cadastro
    localStorage.setItem('pipaRadarUser', JSON.stringify({
      id: '1',
      nome: formData.nome || 'Pipeiro',
      email: formData.email,
      foto: '',
      bio: formData.bio,
      regiao: formData.regiao,
      pontos: 0,
      nivel: 'Aprendiz'
    }))
    router.push('/mapa')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 flex flex-col">
      {/* Header */}
      <div className="p-6 flex items-center gap-4">
        <Button
          onClick={() => router.push('/')}
          variant="ghost"
          size="icon"
          className="text-white"
        >
          <ChevronLeft className="w-6 h-6" />
        </Button>
        <h1 className="text-2xl font-black text-white">PIPA RADAR</h1>
      </div>

      {/* Form Container */}
      <div className="flex-1 flex items-center justify-center px-6 pb-20">
        <div className="w-full max-w-md">
          {/* Toggle Login/Cadastro */}
          <div className="flex gap-2 mb-8 bg-gray-800 p-1 rounded-2xl">
            <button
              onClick={() => setIsLogin(true)}
              className={`flex-1 py-3 rounded-xl font-bold transition-all ${
                isLogin 
                  ? 'bg-gradient-to-r from-[#FFDD33] to-[#FF6B2C] text-gray-900' 
                  : 'text-gray-400'
              }`}
            >
              Login
            </button>
            <button
              onClick={() => setIsLogin(false)}
              className={`flex-1 py-3 rounded-xl font-bold transition-all ${
                !isLogin 
                  ? 'bg-gradient-to-r from-[#00A8FF] to-[#39FF87] text-white' 
                  : 'text-gray-400'
              }`}
            >
              Cadastro
            </button>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            {!isLogin && (
              <div className="space-y-2">
                <Label htmlFor="nome" className="text-white font-bold">
                  <User className="w-4 h-4 inline mr-2" />
                  Nome
                </Label>
                <Input
                  id="nome"
                  placeholder="Seu nome de pipeiro"
                  value={formData.nome}
                  onChange={(e) => setFormData({...formData, nome: e.target.value})}
                  className="h-12 bg-gray-800 border-gray-700 text-white placeholder:text-gray-500 focus:border-[#FFDD33]"
                  required={!isLogin}
                />
              </div>
            )}

            <div className="space-y-2">
              <Label htmlFor="email" className="text-white font-bold">
                <Mail className="w-4 h-4 inline mr-2" />
                Email
              </Label>
              <Input
                id="email"
                type="email"
                placeholder="seu@email.com"
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                className="h-12 bg-gray-800 border-gray-700 text-white placeholder:text-gray-500 focus:border-[#FFDD33]"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="senha" className="text-white font-bold">
                <Lock className="w-4 h-4 inline mr-2" />
                Senha
              </Label>
              <Input
                id="senha"
                type="password"
                placeholder="••••••••"
                value={formData.senha}
                onChange={(e) => setFormData({...formData, senha: e.target.value})}
                className="h-12 bg-gray-800 border-gray-700 text-white placeholder:text-gray-500 focus:border-[#FFDD33]"
                required
              />
            </div>

            {!isLogin && (
              <>
                <div className="space-y-2">
                  <Label htmlFor="regiao" className="text-white font-bold">
                    <MapPin className="w-4 h-4 inline mr-2" />
                    Região
                  </Label>
                  <Input
                    id="regiao"
                    placeholder="Seu bairro ou cidade"
                    value={formData.regiao}
                    onChange={(e) => setFormData({...formData, regiao: e.target.value})}
                    className="h-12 bg-gray-800 border-gray-700 text-white placeholder:text-gray-500 focus:border-[#39FF87]"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="bio" className="text-white font-bold">
                    Bio (opcional)
                  </Label>
                  <Textarea
                    id="bio"
                    placeholder="Conte um pouco sobre você..."
                    value={formData.bio}
                    onChange={(e) => setFormData({...formData, bio: e.target.value})}
                    className="bg-gray-800 border-gray-700 text-white placeholder:text-gray-500 focus:border-[#39FF87] min-h-[100px]"
                  />
                </div>
              </>
            )}

            <Button
              type="submit"
              className={`w-full h-14 text-lg font-black bg-gradient-to-r ${
                isLogin 
                  ? 'from-[#FFDD33] to-[#FF6B2C]' 
                  : 'from-[#00A8FF] to-[#39FF87]'
              } hover:opacity-90 transition-opacity shadow-lg text-gray-900`}
            >
              {isLogin ? 'Entrar' : 'Criar Conta'}
            </Button>
          </form>

          {/* Social Login */}
          <div className="mt-6 text-center">
            <p className="text-gray-500 text-sm mb-4">ou continue com</p>
            <div className="flex gap-3">
              <Button
                variant="outline"
                className="flex-1 h-12 bg-gray-800 border-gray-700 text-white hover:bg-gray-700"
              >
                Google
              </Button>
              <Button
                variant="outline"
                className="flex-1 h-12 bg-gray-800 border-gray-700 text-white hover:bg-gray-700"
              >
                Facebook
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
