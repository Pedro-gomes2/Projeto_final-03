import React, { useState } from 'react'
import { ShoppingCart, User, Search, Pill, Menu, X } from 'lucide-react'

function NavBar() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="bg-white border-b border-slate-100 sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          
          {/* Logo e Nome */}
          <div className="flex items-center gap-2 shrink-0">
            <div className="bg-emerald-500 p-2 rounded-lg">
              <Pill className="text-white w-6 h-6" />
            </div>
            <span className="text-2xl font-bold tracking-tight text-slate-800">
              Farmácia<span className="text-emerald-600">Vital</span>
            </span>
          </div>

          {/* Barra de Busca - Desktop */}
          <div className="hidden md:flex flex-1 max-w-md mx-8">
            <div className="relative w-full">
              <input 
                type="text" 
                placeholder="Buscar remédios, vitaminas..."
                className="w-full bg-slate-50 border border-slate-200 rounded-full py-2 pl-10 pr-4 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all"
              />
              <Search className="absolute left-3 top-2.5 text-slate-400 w-5 h-5" />
            </div>
          </div>

          {/* Ações/Links - Desktop */}
          <div className="hidden md:flex items-center gap-6">
            <button className="flex flex-col items-center text-slate-600 hover:text-emerald-600 transition-colors">
              <User className="w-6 h-6" />
              <span className="text-xs font-medium">Conta</span>
            </button>
            <button className="relative flex flex-col items-center text-slate-600 hover:text-emerald-600 transition-colors">
              <ShoppingCart className="w-6 h-6" />
              <span className="text-xs font-medium">Carrinho</span>
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">
                0
              </span>
            </button>
          </div>

          {/* Menu Mobile Button */}
          <div className="md:hidden">
            <button 
              onClick={() => setIsOpen(!isOpen)}
              className="text-slate-600 p-2"
            >
              {isOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
            </button>
          </div>
        </div>
      </div>

      {/* Menu Mobile Overlay */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-slate-100 p-4 space-y-4 animate-in slide-in-from-top duration-300">
          <div className="relative">
            <input 
              type="text" 
              placeholder="Buscar..."
              className="w-full bg-slate-50 border border-slate-200 rounded-lg py-2 pl-10 pr-4"
            />
            <Search className="absolute left-3 top-2.5 text-slate-400 w-5 h-5" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <button className="flex items-center justify-center gap-2 p-3 bg-slate-50 rounded-xl font-medium text-slate-700">
              <User className="w-5 h-5" /> Perfil
            </button>
            <button className="flex items-center justify-center gap-2 p-3 bg-emerald-50 rounded-xl font-medium text-emerald-700">
              <ShoppingCart className="w-5 h-5" /> Carrinho
            </button>
          </div>
        </div>
      )}
    </nav>
  )
}

export default NavBar