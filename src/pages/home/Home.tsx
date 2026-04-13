import React, { useEffect, useState } from 'react'
import { Pill, Baby, Activity, Sparkles, ArrowRight, Loader2 } from 'lucide-react'
import { Link } from 'react-router-dom'
import { buscar } from '../../services/Service'
import type Produtos from '../../models/Produtos'
import CardProdutos from '../../components/produtos/cardprodutos/CardProdutos'


const categoriasExemplo = [
  { id: 1, nome: 'Medicamentos', icone: <Pill /> },
  { id: 2, nome: 'Cuidados Pessoais', icone: <Sparkles /> },
  { id: 3, nome: 'Infantil', icone: <Baby /> },
  { id: 4, nome: 'Suplementos', icone: <Activity /> },
]

function Home() {
  const [produtos, setProdutos] = useState<Produtos[]>([])
  const [isLoading, setIsLoading] = useState(true)

  async function buscarProdutos() {
    try {
      // Busca apenas os 4 primeiros produtos para o destaque da Home
      await buscar('/produtos', setProdutos)
    } catch (error) {
      console.error("Erro ao carregar produtos na Home", error)
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    buscarProdutos()
  }, [])

  return (
    <div className="min-h-screen bg-slate-50">
      
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-emerald-600 py-12 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-2xl">
            <span className="inline-block bg-emerald-500/30 text-white px-3 py-1 rounded-full text-sm font-semibold mb-4 border border-emerald-400/20">
              Entrega em até 1h em Niterói
            </span>
            <h1 className="text-4xl lg:text-6xl font-extrabold text-white leading-tight">
              Sua saúde em <br /> 
              <span className="text-emerald-200 underline decoration-wavy decoration-2">boas mãos.</span>
            </h1>
            <p className="mt-6 text-lg text-emerald-50/90">
              As melhores ofertas em medicamentos, cosméticos e cuidados pessoais com entrega rápida e segura.
            </p>
            <div className="mt-10 flex gap-4">
              <Link to="/produtos">
                <button className="bg-white text-emerald-700 px-8 py-3 rounded-xl font-bold hover:bg-emerald-50 transition-colors shadow-lg">
                  Ver Ofertas
                </button>
              </Link>
              <button className="border-2 border-emerald-400 text-white px-8 py-3 rounded-xl font-bold hover:bg-emerald-500 transition-colors">
                Baixar App
              </button>
            </div>
          </div>
        </div>
        <div className="absolute top-0 right-0 w-1/3 h-full bg-white/5 -skew-x-12 transform translate-x-1/2" />
      </section>

      {/* Categorias */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10 relative z-20">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {categoriasExemplo.map((cat) => (
            <div 
              key={cat.id} 
              className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex flex-col items-center hover:shadow-md hover:-translate-y-1 transition-all cursor-pointer group"
            >
              <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mb-3 group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                {cat.icone}
              </div>
              <span className="font-semibold text-slate-700">{cat.nome}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Vitrine de Produtos Reais */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex justify-between items-end mb-8">
          <div>
            <h2 className="text-2xl font-bold text-slate-800 tracking-tight">Produtos em Destaque</h2>
            <p className="text-slate-500">Os itens mais procurados do estoque</p>
          </div>
          <Link to="/produtos">
            <button className="flex items-center gap-2 text-emerald-600 font-bold hover:underline">
              Ver tudo <ArrowRight className="w-4 h-4" />
            </button>
          </Link>
        </div>

        {isLoading ? (
          <div className="flex justify-center py-10">
            <Loader2 className="animate-spin text-emerald-500 w-10 h-10" />
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Limitando a 4 produtos para a Home usando .slice(0, 4) */}
            {produtos.slice(0, 4).map((prod) => (
              <CardProdutos key={prod.id} produto={prod} />
            ))}
          </div>
        )}
      </section>

      {/* Banner de Desconto */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="bg-slate-900 rounded-[2rem] p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8 overflow-hidden relative">
          <div className="relative z-10 text-center md:text-left">
            <h2 className="text-3xl font-bold text-white mb-2">Ganhe R$ 20 de desconto</h2>
            <p className="text-slate-400">Na sua primeira compra acima de R$ 100 usando o cupom <span className="text-emerald-400 font-mono font-bold">PRIMEIRA20</span></p>
          </div>
          <button className="relative z-10 bg-emerald-500 text-white px-10 py-4 rounded-xl font-bold hover:scale-105 transition-transform">
            Copiar Cupom
          </button>
          <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 rounded-full -mr-32 -mt-32" />
        </div>
      </section>

    </div>
  )
}

export default Home