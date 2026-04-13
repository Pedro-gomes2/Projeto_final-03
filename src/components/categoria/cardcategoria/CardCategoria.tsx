import React from 'react'
import { Link } from 'react-router-dom'
import { Pencil, Trash, Package } from 'lucide-react'
import type Categoria from '../../../models/Categoria'

interface CardCategoriaProps {
  categoria: Categoria
}

function CardCategoria({ categoria }: CardCategoriaProps) {
  return (
    <div className="group relative bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden flex flex-col justify-between">
      
      {/* Detalhe Decorativo Superior */}
      <div className="h-1.5 w-full bg-emerald-500 opacity-0 group-hover:opacity-100 transition-opacity" />

      <div className="p-6">
        <div className="flex items-start justify-between">
          <div className="p-3 bg-emerald-50 text-emerald-600 rounded-xl group-hover:bg-emerald-600 group-hover:text-white transition-colors duration-300">
            <Package size={24} />
          </div>
          
          
          <span className="text-[10px] font-bold bg-slate-100 text-slate-500 px-2 py-1 rounded-full uppercase tracking-wider">
            ID: {categoria.id}
          </span>
        </div>

        <div className="mt-4">
          <h3 className="text-xl font-bold text-slate-800 group-hover:text-emerald-700 transition-colors">
            {categoria.nome}
          </h3>
          <p className="text-sm text-slate-500 mt-1">
            {categoria.produto?.length || 0} produtos vinculados
          </p>
        </div>
      </div>

      
      <div className="flex border-t border-slate-50">
        <Link 
          to={`/editarCategoria/${categoria.id}`}
          className="flex-1 flex items-center justify-center gap-2 py-3 text-sm font-semibold text-slate-600 hover:bg-slate-50 hover:text-blue-600 transition-all border-r border-slate-50"
        >
          <Pencil size={16} />
          Editar
        </Link>
        
        <Link 
          to={`/deletarCategoria/${categoria.id}`}
          className="flex-1 flex items-center justify-center gap-2 py-3 text-sm font-semibold text-slate-600 hover:bg-red-50 hover:text-red-600 transition-all"
        >
          <Trash size={16} />
          Excluir
        </Link>
      </div>

     
      <Link 
        to={`/categorias/${categoria.id}`} 
        className="absolute inset-0 h-[calc(100%-48px)] z-0"
        aria-label={`Ver produtos da categoria ${categoria.nome}`}
      />
    </div>
  )
}

export default CardCategoria