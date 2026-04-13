import React, {  useEffect, useState, type ChangeEvent } from 'react'
import { useNavigate, useParams } from 'react-router-dom'


import { LayoutGrid, Save, ArrowLeft, Loader2 } from 'lucide-react'
import type Categoria from '../../../models/Categoria'
import { atualizar, buscar, cadastrar } from '../../../services/Service'

function FormCategoria() {
  const navigate = useNavigate()
  const { id } = useParams<{ id: string }>()

  const [categoria, setCategoria] = useState<Categoria>({} as Categoria)
  const [isLoading, setIsLoading] = useState<boolean>(false)

  // Busca a categoria por ID caso seja uma edição
  async function buscarPorId(id: string) {
    await buscar(`/categorias/${id}`, setCategoria)
  }

  useEffect(() => {
    if (id !== undefined) {
      buscarPorId(id)
    }
  }, [id])

  // Atualiza o estado conforme o usuário digita
  function atualizarEstado(e: ChangeEvent<HTMLInputElement>) {
    setCategoria({
      ...categoria,
      [e.target.name]: e.target.value
    })
  }

  async function gerarNovaCategoria(e: ChangeEvent<HTMLFormElement>) {
    e.preventDefault()
    setIsLoading(true)

    if (id !== undefined) {
      try {
        await atualizar(`/categorias`, categoria, setCategoria)
        alert('Categoria atualizada com sucesso!')
      } catch (error) {
        alert('Erro ao atualizar a Categoria')
      }
    } else {
      try {
        await cadastrar(`/categorias`, categoria, setCategoria)
        alert('Categoria cadastrada com sucesso!')
      } catch (error) {
        alert('Erro ao cadastrar a Categoria')
      }
    }

    setIsLoading(false)
    retornar()
  }

  function retornar() {
    navigate('/categorias')
  }

  return (
    <div className="min-h-[80vh] flex items-center justify-center bg-slate-50 px-4 py-12">
      <div className="max-w-md w-full bg-white rounded-3xl shadow-xl shadow-slate-200/60 border border-slate-100 overflow-hidden">
        
        {/* Header do Form */}
        <div className="bg-emerald-600 p-8 text-white">
          <div className="flex items-center gap-3 mb-2">
            <div className="bg-white/20 p-2 rounded-lg">
              <LayoutGrid size={24} />
            </div>
            <h1 className="text-2xl font-bold">
              {id !== undefined ? 'Editar Categoria' : 'Nova Categoria'}
            </h1>
          </div>
          <p className="text-emerald-100 text-sm">
            {id !== undefined 
              ? 'Atualize o nome da categoria selecionada.' 
              : 'Preencha o nome para criar uma nova classificação de produtos.'}
          </p>
        </div>

        {/* Formulário */}
        <form onSubmit={gerarNovaCategoria} className="p-8 space-y-6">
          <div className="space-y-2">
            <label htmlFor="nome" className="text-sm font-bold text-slate-700 ml-1">
              Nome da Categoria
            </label>
            <input
              type="text"
              id="nome"
              name="nome"
              placeholder="Ex: Medicamentos, Higiene..."
              className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 outline-none transition-all placeholder:text-slate-400"
              required
              value={categoria.nome || ''}
              onChange={(e: ChangeEvent<HTMLInputElement>) => atualizarEstado(e)}
            />
          </div>

          <div className="flex flex-col gap-3 pt-2">
            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 rounded-xl transition-all shadow-lg shadow-emerald-200 flex items-center justify-center gap-2 disabled:opacity-70"
            >
              {isLoading ? (
                <Loader2 className="animate-spin" size={20} />
              ) : (
                <>
                  <Save size={20} />
                  {id !== undefined ? 'Salvar Alterações' : 'Cadastrar'}
                </>
              )}
            </button>

            <button
              type="button"
              onClick={retornar}
              className="w-full bg-white border border-slate-200 text-slate-600 font-bold py-3 rounded-xl hover:bg-slate-50 transition-all flex items-center justify-center gap-2"
            >
              <ArrowLeft size={20} />
              Cancelar
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default FormCategoria