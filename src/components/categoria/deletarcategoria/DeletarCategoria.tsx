import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'

import { AlertTriangle, Trash2, ArrowLeft, Loader2 } from 'lucide-react'
import type Categoria from '../../../models/Categoria'
import { buscar, deletar } from '../../../services/Service'

function DeletarCategoria() {
  const navigate = useNavigate()

  const { id } = useParams<{ id: string }>()

  const [categoria, setCategoria] = useState<Categoria>({} as Categoria)

  const [isLoading, setIsLoading] = useState<boolean>(false)

  async function buscarPorId(id: string) {
    try {
      await buscar(`/categorias/${id}`, setCategoria)
    } catch (error) {
      alert('Erro ao encontrar a categoria.')
      retornar()
    }
  }

  useEffect(() => {
    if (id !== undefined) {
      buscarPorId(id)
    }
  }, [id])

  async function deletarCategoria() {
    setIsLoading(true)
    try {
      await deletar(`/categorias/${id}`)
      alert('Categoria apagada com sucesso!')
    } catch (error) {
      alert('Erro ao apagar a categoria. Verifique se existem produtos vinculados a ela.')
    }
    setIsLoading(false)
    retornar()
  }

  function retornar() {
    navigate('/categorias')
  }

  return (
    <div className="min-h-[80vh] flex items-center justify-center bg-slate-50 px-4 py-12">
      <div className="max-w-md w-full bg-white rounded-3xl shadow-xl shadow-slate-200 border border-slate-100 overflow-hidden">
        
        {/* Header de Alerta */}
        <div className="bg-red-50 p-8 flex flex-col items-center text-center">
          <div className="bg-red-100 p-4 rounded-full text-red-600 mb-4">
            <AlertTriangle size={48} />
          </div>
          <h1 className="text-2xl font-bold text-slate-800">Excluir Categoria?</h1>
          <p className="text-slate-500 mt-2 text-sm">
            Esta ação não pode ser desfeita. Tem certeza que deseja remover esta categoria?
          </p>
        </div>

       
        <div className="p-8">
          <div className="bg-slate-50 rounded-2xl p-6 border border-slate-100 mb-8">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Nome da Categoria</span>
            <p className="text-xl font-bold text-slate-700 mt-1 uppercase">
              {categoria.nome || 'Carregando...'}
            </p>
          </div>

          <div className="flex flex-col gap-3">
            <button
              onClick={deletarCategoria}
              disabled={isLoading || !categoria.nome}
              className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-4 rounded-xl transition-all shadow-lg shadow-red-200 flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {isLoading ? (
                <Loader2 className="animate-spin" size={20} />
              ) : (
                <>
                  <Trash2 size={20} />
                  Sim, excluir categoria
                </>
              )}
            </button>

            <button
              onClick={retornar}
              className="w-full bg-white border border-slate-200 text-slate-600 font-bold py-4 rounded-xl hover:bg-slate-50 transition-all flex items-center justify-center gap-2"
            >
              <ArrowLeft size={20} />
              Não, voltar para a lista
            </button>
          </div>
        </div>

        {/* Rodapé Informativo */}
        <div className="bg-slate-50 px-8 py-4 border-t border-slate-100">
          <p className="text-[10px] text-slate-400 text-center uppercase font-medium">
            Dica: Categorias com produtos vinculados podem falhar na exclusão.
          </p>
        </div>
      </div>
    </div>
  )
}

export default DeletarCategoria