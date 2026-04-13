import React from 'react'
import { Link } from 'react-router-dom'
import { ShoppingCart, Pencil, Trash2, Tag } from 'lucide-react'
import type Produtos from '../../../models/Produtos'


interface CardProdutosProps {
  produto: Produtos
}

function CardProdutos({ produto }: CardProdutosProps) {
  return (
    <div className="group bg-white rounded-3xl border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden flex flex-col">
      
      {/* Container da Imagem */}
      <div className="relative aspect-square bg-slate-50 overflow-hidden">
        <img 
          src={produto.foto || 'https://via.placeholder.com/400'} 
          alt={produto.nome}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        
        {/* Badge de Categoria */}
        <div className="absolute top-3 left-3">
          <span className="flex items-center gap-1 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-bold text-emerald-600 shadow-sm border border-emerald-100 uppercase tracking-wider">
            <Tag size={10} />
            {produto.categoria?.nome || 'Geral'}
          </span>
        </div>

        {/* Botão Flutuante de Editar (Apenas para Gerenciamento) */}
        <div className="absolute top-3 right-3 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
          <Link 
            to={`/editarProduto/${produto.id}`}
            className="bg-white p-2 rounded-full text-slate-600 hover:text-blue-600 shadow-lg transition-colors"
          >
            <Pencil size={18} />
          </Link>
          <Link 
            to={`/deletarProduto/${produto.id}`}
            className="bg-white p-2 rounded-full text-slate-600 hover:text-red-600 shadow-lg transition-colors"
          >
            <Trash2 size={18} />
          </Link>
        </div>
      </div>

      {/* Informações do Produto */}
      <div className="p-5 flex flex-col flex-1">
        <h3 className="text-slate-800 font-bold text-lg line-clamp-2 mb-2 min-h-[3.5rem]">
          {produto.nome}
        </h3>
        
        <div className="mt-auto">
          <div className="flex items-baseline gap-1 mb-4">
            <span className="text-sm font-medium text-slate-500">R$</span>
            <span className="text-2xl font-black text-slate-900">
              {produto.preco.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
            </span>
          </div>

          {/* Botão Adicionar ao Carrinho */}
          <button className="w-full bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-3 rounded-2xl flex items-center justify-center gap-2 transition-colors shadow-lg shadow-emerald-100 group/btn">
            <ShoppingCart size={20} className="group-hover/btn:animate-bounce" />
            Comprar
          </button>
        </div>
      </div>
    </div>
  )
}

export default CardProdutos