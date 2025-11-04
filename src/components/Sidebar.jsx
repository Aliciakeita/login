import React from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { Home, Users, FileText, CreditCard, Archive, Shield, User, Settings, LogOut } from 'lucide-react'

const menu = [
  { to: '/', label: 'Tableau de bord', Icon: Home },
  { to: '/clients', label: 'Clients et Dossiers', Icon: Users },
  { to: '/contrats', label: 'Contrats', Icon: FileText },
  { to: '/paiements', label: 'Paiements et Factures', Icon: CreditCard },
  { to: '/archives', label: 'Archives', Icon: Archive },
  { to: '/administration', label: 'Administration', Icon: Shield },
  { to: '/profil', label: 'Gerer  mon profil', Icon: User },
  { to: '/parametres', label: 'Parametres', Icon: Settings },
]

export default function Sidebar() {
  const { logout } = useAuth()
  const navigate = useNavigate()
  return (
    <aside className="w-64 border-r bg-white min-h-screen hidden md:flex flex-col">
      <div className="h-16 flex items-center px-6 text-2xl font-semibold"><span className="text-blue-600 font-bold">KEOPS</span>TRAVEL</div>
      <div className="px-4 text-xs text-gray-500 mb-2">MENU</div>
      <nav className="flex-1 px-2 space-y-1">
        {menu.map(m => (
          <NavLink
            key={m.to}
            to={m.to}
            end={m.to === '/'}
            className={({ isActive }) => `flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition ${isActive ? 'bg-blue-50 text-blue-600 ring-1 ring-blue-100' : 'text-gray-700 hover:bg-gray-50'}`}
          >
            <m.Icon className="w-4 h-4" />
            {m.label}
          </NavLink>
        ))}
      </nav>
      <div className="mt-auto px-2 space-y-1 mb-4">
        <button
          onClick={() => { logout(); navigate('/login') }}
          className="w-full text-left px-3 py-2 rounded-lg text-sm text-gray-700 hover:bg-gray-50"
        >
          <span className="inline-flex items-center gap-2"><LogOut className="w-4 h-4" /> Deconnexion</span>
        </button>
      </div>
    </aside>
  )
}
