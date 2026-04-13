import React, { useEffect, useState } from 'react'

import { Loader2, Plus } from 'lucide-react'
import { Link } from 'react-router-dom'
import type Categoria from '../../../models/Categoria'
import { buscar } from '../../../services/Service'
import CardCategoria from '../cardcategoria/CardCategoria'

function ListarCategoria() {
  const [categorias, setCategorias] = useState<Categoria[]>([])
  const [isLoading, setIsLoading] = useState<boolean>(true)

  async function buscarCategorias() {
    try {
      // Endpoint definido no seu backend NestJS
      await buscar('/categorias', setCategorias)
    } catch (error) {
      console.error("Erro ao buscar categorias:", error)
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    buscarCategorias()
  }, [categorias.length])

  return (
    <div className="min-h-screen bg-slate-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Cabeçalho da Listagem */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-10 gap-4">
          <div>
            <h1 className="text-3xl font-bold text-slate-800 tracking-tight">
              Gerenciar Categorias
            </h1>
            <p className="text-slate-500 mt-1">
              Visualize, edite ou remova as categorias de produtos da farmácia.
            </p>
          </div>
          
          <Link 
            to="/cadastrarCategoria"
            className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-3 rounded-xl font-bold transition-all shadow-lg shadow-emerald-200"
          >
            <Plus size={20} />
            Nova Categoria
          </Link>
        </div>

        {/* Estado de Carregamento */}
        {isLoading ? (
          <div className="flex flex-col items-center justify-center py-20">
            <Loader2 className="w-12 h-12 text-emerald-500 animate-spin" />
            <p className="mt-4 text-slate-600 font-medium">Carregando categorias...</p>
          </div>
        ) : (
          <>
            {/* Lista Vazia */}
            {categorias.length === 0 ? (
              <div className="bg-white rounded-3xl p-12 text-center border border-dashed border-slate-300">
                <p className="text-slate-500 text-lg">Nenhuma categoria encontrada no sistema.</p>
              </div>
            ) : (
              /* Grid de Cards */
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {categorias.map((categoria) => (
                  <CardCategoria key={categoria.id} categoria={categoria} />
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  )
}

export default ListarCategoria