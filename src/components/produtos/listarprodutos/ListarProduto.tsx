import React, { useEffect, useState } from 'react'

import { Loader2, Plus, PackageSearch, LayoutGrid } from 'lucide-react'
import { Link } from 'react-router-dom'
import type Produtos from '../../../models/Produtos'
import { buscar } from '../../../services/Service'
import CardProdutos from '../cardprodutos/CardProdutos'

function ListarProduto() {
  const [produtos, setProdutos] = useState<Produtos[]>([])
  const [isLoading, setIsLoading] = useState<boolean>(true)

  async function buscarProdutos() {
    try {
      // Endpoint que retorna todos os produtos com a categoria associada
      await buscar('/produtos', setProdutos)
    } catch (error) {
      console.error("Erro ao buscar produtos:", error)
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    buscarProdutos()
  }, [])

  return (
    <div className="min-h-screen bg-slate-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Cabeçalho e Ações */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-emerald-600 font-bold uppercase tracking-widest text-xs">
              <LayoutGrid size={14} />
              Estoque Geral
            </div>
            <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight">
              Produtos Disponíveis
            </h1>
            <p className="text-slate-500 max-w-md">
              Gerencie o catálogo da farmácia, acompanhe preços e categorias vinculadas em tempo real.
            </p>
          </div>
          
          <Link 
            to="/cadastrarProduto"
            className="flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white px-8 py-4 rounded-2xl font-bold transition-all shadow-xl shadow-slate-200 group"
          >
            <Plus size={20} className="group-hover:rotate-90 transition-transform" />
            Adicionar Produto
          </Link>
        </div>

        {/* Estado de Carregamento */}
        {isLoading ? (
          <div className="flex flex-col items-center justify-center py-32">
            <div className="relative">
              <Loader2 className="w-16 h-16 text-emerald-500 animate-spin" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
              </div>
            </div>
            <p className="mt-6 text-slate-400 font-medium animate-pulse tracking-wide uppercase text-sm">
              Sincronizando estoque...
            </p>
          </div>
        ) : (
          <>
            {/* Lista Vazia ou Grid de Produtos */}
            {produtos.length === 0 ? (
              <div className="bg-white rounded-[2.5rem] p-20 text-center border border-slate-100 shadow-inner flex flex-col items-center">
                <div className="bg-slate-50 p-6 rounded-full mb-6">
                  <PackageSearch size={48} className="text-slate-300" />
                </div>
                <h2 className="text-xl font-bold text-slate-800">Ops! Nenhum produto por aqui.</h2>
                <p className="text-slate-500 mt-2">Parece que seu estoque está vazio. Comece cadastrando um novo item.</p>
                <Link to="/cadastrarProduto" className="mt-8 text-emerald-600 font-bold hover:underline">
                  Cadastrar primeiro produto →
                </Link>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                {produtos.map((produto) => (
                  <CardProdutos key={produto.id} produto={produto} />
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  )
}

export default ListarProduto