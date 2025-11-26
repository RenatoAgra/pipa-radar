'use client'

import { useEffect, useState } from 'react'
import { MapContainer, TileLayer, Marker, Popup, Circle } from 'react-leaflet'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'

// Fix para ícones do Leaflet no Next.js
delete (L.Icon.Default.prototype as any)._getIconUrl
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
})

// Ícone customizado de pipa
const pipaIcon = new L.Icon({
  iconUrl: 'data:image/svg+xml;base64,' + btoa(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="40" height="40">
      <polygon points="50,10 90,50 50,90 10,50" fill="#FFDD33" stroke="#FF6B2C" stroke-width="4"/>
      <circle cx="50" cy="50" r="8" fill="#FF6B2C"/>
    </svg>
  `),
  iconSize: [40, 40],
  iconAnchor: [20, 40],
  popupAnchor: [0, -40]
})

const userIcon = new L.Icon({
  iconUrl: 'data:image/svg+xml;base64,' + btoa(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="50" height="50">
      <circle cx="50" cy="50" r="45" fill="#39FF87" stroke="#00A8FF" stroke-width="5"/>
      <circle cx="50" cy="50" r="20" fill="white"/>
    </svg>
  `),
  iconSize: [50, 50],
  iconAnchor: [25, 50],
  popupAnchor: [0, -50]
})

type Pipeiro = {
  id: string
  nome: string
  lat: number
  lng: number
  nivel: string
  foto?: string
}

type MapComponentProps = {
  pipeiros: Pipeiro[]
  userLocation: [number, number]
  empinando: boolean
}

export default function MapComponent({ pipeiros, userLocation, empinando }: MapComponentProps) {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  return (
    <MapContainer
      center={userLocation}
      zoom={14}
      style={{ height: '100%', width: '100%' }}
      className="z-0"
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      {/* Marcadores dos pipeiros ativos */}
      {pipeiros.map((pipeiro) => (
        <Marker
          key={pipeiro.id}
          position={[pipeiro.lat, pipeiro.lng]}
          icon={pipaIcon}
        >
          <Popup>
            <div className="text-center p-2">
              <div className="w-12 h-12 bg-gradient-to-br from-[#FFDD33] to-[#FF6B2C] rounded-full mx-auto mb-2 flex items-center justify-center text-white font-black text-xl">
                {pipeiro.nome.charAt(0)}
              </div>
              <p className="font-bold text-gray-900">{pipeiro.nome}</p>
              <p className="text-xs text-gray-600">{pipeiro.nivel}</p>
              <button className="mt-2 px-3 py-1 bg-[#00A8FF] text-white text-xs font-bold rounded-full hover:bg-[#0088CC] transition-colors">
                Ver Perfil
              </button>
            </div>
          </Popup>
        </Marker>
      ))}

      {/* Marcador do usuário (se estiver empinando) */}
      {empinando && (
        <>
          <Marker position={userLocation} icon={userIcon}>
            <Popup>
              <div className="text-center p-2">
                <p className="font-bold text-[#39FF87]">Você está aqui!</p>
                <p className="text-xs text-gray-600">Empinando agora</p>
              </div>
            </Popup>
          </Marker>
          {/* Círculo de alcance */}
          <Circle
            center={userLocation}
            radius={500}
            pathOptions={{
              color: '#39FF87',
              fillColor: '#39FF87',
              fillOpacity: 0.1,
              weight: 2
            }}
          />
        </>
      )}
    </MapContainer>
  )
}
