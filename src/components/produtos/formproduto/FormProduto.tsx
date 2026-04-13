import React, {  useEffect, useState, type ChangeEvent } from 'react'
import { useNavigate, useParams } from 'react-router-dom'

import { PackagePlus, Save, ArrowLeft, Loader2, Image as ImageIcon, Tag } from 'lucide-react'
import type Categoria from '../../../models/Categoria'
import type Produtos from '../../../models/Produtos'
import { atualizar, buscar, cadastrar } from '../../../services/Service'

function FormProduto() {
  const navigate = useNavigate()
  const { id } = useParams<{ id: string }>()

  const [categorias, setCategorias] = useState<Categoria[]>([])
  const [categoria, setCategoria] = useState<Categoria>({ id: 0, nome: '', produto: [] })
  const [produto, setProduto] = useState<Produtos>({} as Produtos)
  const [isLoading, setIsLoading] = useState<boolean>(false)

  async function buscarProdutoPorId(id: string) {
    await buscar(`/produtos/${id}`, setProduto)
  }

  async function buscarCategorias() {
    await buscar('/categorias', setCategorias)
  }

  useEffect(() => {
    buscarCategorias()
    if (id !== undefined) {
      buscarProdutoPorId(id)
    }
  }, [id])

  useEffect(() => {
    if (produto.categoria) {
      setCategoria(produto.categoria)
    }
  }, [produto.categoria])

  function atualizarEstado(e: ChangeEvent<HTMLInputElement>) {
    setProduto({
      ...produto,
      [e.target.name]: e.target.name === 'preco' ? parseFloat(e.target.value) : e.target.value,
      categoria: categoria
    })
  }

  function retornar() {
    navigate('/produtos')
  }

  async function gerarNovoProduto(e: ChangeEvent<HTMLFormElement>) {
    e.preventDefault()
    setIsLoading(true)

    if (id !== undefined) {
      try {
        await atualizar(`/produtos`, produto, setProduto)
        alert('Produto atualizado com sucesso!')
        retornar()
      } catch (error) {
        alert('Erro ao atualizar o Produto')
      }
    } else {
      try {
        await cadastrar(`/produtos`, produto, setProduto)
        alert('Produto cadastrado com sucesso!')
        retornar()
      } catch (error) {
        alert('Erro ao cadastrar o Produto')
      }
    }
    setIsLoading(false)
  }

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4 flex justify-center items-center">
      <div className="max-w-2xl w-full bg-white rounded-3xl shadow-xl border border-slate-100 overflow-hidden">
        
        {/* Header */}
        <div className="bg-emerald-600 p-8 text-white">
          <div className="flex items-center gap-3">
            <PackagePlus size={28} />
            <h1 className="text-2xl font-bold">
              {id !== undefined ? 'Editar Produto' : 'Novo Produto'}
            </h1>
          </div>
          <p className="text-emerald-100 mt-2 text-sm">
            Gerencie as informações detalhadas dos itens do seu estoque.
          </p>
        </div>

        <form onSubmit={gerarNovoProduto} className="p-8 space-y-6">
          
          {/* Nome do Produto */}
          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-700">Nome do Produto</label>
            <input
              type="text"
              name="nome"
              required
              value={produto.nome || ''}
              onChange={atualizarEstado}
              placeholder="Ex: Amoxicilina 500mg"
              className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 outline-none transition-all"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Preço */}
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700">Preço (R$)</label>
              <input
                type="number"
                step="0.01"
                name="preco"
                required
                value={produto.preco || ''}
                onChange={atualizarEstado}
                placeholder="0.00"
                className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 outline-none transition-all"
              />
            </div>

            {/* Seleção de Categoria */}
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700 flex items-center gap-1">
                <Tag size={14} /> Categoria
              </label>
              <select
                required
                className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:border-emerald-500 outline-none transition-all"
                onChange={(e) => buscar(`/categorias/${e.currentTarget.value}`, setCategoria)}
              >
                <option value="" selected disabled>Selecione uma categoria</option>
                {categorias.map((cat) => (
                  <option key={cat.id} value={cat.id} selected={cat.id === produto.categoria?.id}>
                    {cat.nome}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* URL da Foto */}
          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-700 flex items-center gap-1">
              <ImageIcon size={14} /> URL da Imagem
            </label>
            <input
              type="text"
              name="foto"
              required
              value={produto.foto || ''}
              onChange={atualizarEstado}
              placeholder="https://exemplo.com/foto.jpg"
              className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 outline-none transition-all"
            />
          </div>

          {/* Preview da Imagem */}
          {produto.foto && (
            <div className="mt-4 flex justify-center">
              <img src={produto.foto} alt="Preview" className="h-32 rounded-xl border border-slate-200 shadow-sm" />
            </div>
          )}

          {/* Botões */}
          <div className="flex flex-col md:flex-row gap-4 pt-4">
            <button
              type="submit"
              disabled={isLoading}
              className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-4 rounded-xl transition-all shadow-lg shadow-emerald-200 flex items-center justify-center gap-2 disabled:opacity-70"
            >
              {isLoading ? <Loader2 className="animate-spin" /> : <><Save size={20} /> {id !== undefined ? 'Salvar Alterações' : 'Cadastrar Produto'}</>}
            </button>
            <button
              type="button"
              onClick={retornar}
              className="flex-1 bg-white border border-slate-200 text-slate-600 font-bold py-4 rounded-xl hover:bg-slate-50 transition-all flex items-center justify-center gap-2"
            >
              <ArrowLeft size={20} /> Cancelar
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default FormProduto