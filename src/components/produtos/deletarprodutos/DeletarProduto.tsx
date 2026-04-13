import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'

import { AlertCircle, Trash2, ArrowLeft, Loader2 } from 'lucide-react'
import type Produtos from '../../../models/Produtos'
import { buscar, deletar } from '../../../services/Service'

function DeletarProduto() {
  const navigate = useNavigate()
  const { id } = useParams<{ id: string }>()

  const [produto, setProduto] = useState<Produtos>({} as Produtos)
  const [isLoading, setIsLoading] = useState<boolean>(false)

  async function buscarPorId(id: string) {
    try {
      await buscar(`/produtos/${id}`, setProduto)
    } catch (error) {
      alert('Erro ao encontrar o produto.')
      retornar()
    }
  }

  useEffect(() => {
    if (id !== undefined) {
      buscarPorId(id)
    }
  }, [id])

  async function deletarProduto() {
    setIsLoading(true)
    try {
      await deletar(`/produtos/${id}`)
      alert('Produto removido com sucesso!')
    } catch (error) {
      alert('Erro ao remover o produto.')
    }
    setIsLoading(false)
    retornar()
  }

  function retornar() {
    navigate('/produtos')
  }

  return (
    <div className="min-h-[80vh] flex items-center justify-center bg-slate-50 px-4 py-12">
      <div className="max-w-md w-full bg-white rounded-3xl shadow-xl shadow-slate-200 border border-slate-100 overflow-hidden">
        
        {/* Header de Alerta */}
        <div className="bg-orange-50 p-8 flex flex-col items-center text-center">
          <div className="bg-orange-100 p-4 rounded-full text-orange-600 mb-4">
            <AlertCircle size={48} />
          </div>
          <h1 className="text-2xl font-bold text-slate-800">Remover Produto?</h1>
          <p className="text-slate-500 mt-2 text-sm">
            Você está prestes a excluir permanentemente este item do estoque.
          </p>
        </div>

        {/* Card de Visualização do Produto Selecionado */}
        <div className="p-8">
          <div className="flex items-center gap-4 bg-slate-50 p-4 rounded-2xl border border-slate-100 mb-8">
            <img 
              src={produto.foto} 
              alt={produto.nome} 
              className="w-20 h-20 object-cover rounded-xl border border-slate-200"
            />
            <div className="flex flex-col">
              <span className="text-[10px] font-bold text-emerald-600 uppercase tracking-widest">
                {produto.categoria?.nome}
              </span>
              <p className="font-bold text-slate-700 line-clamp-1">{produto.nome}</p>
              <p className="text-sm text-slate-500">
                R$ {produto.preco?.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-3">
            <button
              onClick={deletarProduto}
              disabled={isLoading || !produto.nome}
              className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-4 rounded-xl transition-all shadow-lg shadow-red-200 flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {isLoading ? (
                <Loader2 className="animate-spin" size={20} />
              ) : (
                <>
                  <Trash2 size={20} />
                  Confirmar Exclusão
                </>
              )}
            </button>

            <button
              onClick={retornar}
              className="w-full bg-white border border-slate-200 text-slate-600 font-bold py-4 rounded-xl hover:bg-slate-50 transition-all flex items-center justify-center gap-2"
            >
              <ArrowLeft size={20} />
              Cancelar e Voltar
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default DeletarProduto