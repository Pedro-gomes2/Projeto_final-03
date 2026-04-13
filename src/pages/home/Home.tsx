
import { Pill, Baby, Activity, Sparkles, ArrowRight } from 'lucide-react'

// Simulando dados baseados na sua interface
const categoriasExemplo = [
  { id: 1, nome: 'Medicamentos', icone: <Pill /> },
  { id: 2, nome: 'Cuidados Pessoais', icone: <Sparkles /> },
  { id: 3, nome: 'Infantil', icone: <Baby /> },
  { id: 4, nome: 'Suplementos', icone: <Activity /> },
]

function Home() {
  return (
    <div className="min-h-screen bg-slate-50">
      
      {/* Banner Principal / Hero */}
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
              <button className="bg-white text-emerald-700 px-8 py-3 rounded-xl font-bold hover:bg-emerald-50 transition-colors shadow-lg">
                Ver Ofertas
              </button>
              <button className="border-2 border-emerald-400 text-white px-8 py-3 rounded-xl font-bold hover:bg-emerald-500 transition-colors">
                Baixar App
              </button>
            </div>
          </div>
        </div>
        {/* Elemento Decorativo */}
        <div className="absolute top-0 right-0 w-1/3 h-full bg-white/5 -skew-x-12 transform translate-x-1/2" />
      </section>

      {/* Seção de Categorias */}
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

      {/* Vitrine de Produtos */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex justify-between items-end mb-8">
          <div>
            <h2 className="text-2xl font-bold text-slate-800 tracking-tight">Produtos em Destaque</h2>
            <p className="text-slate-500">Os itens mais procurados da semana</p>
          </div>
          <button className="flex items-center gap-2 text-emerald-600 font-bold hover:underline">
            Ver tudo <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Grid de Produtos - Exemplo baseado no seu Model */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="bg-white rounded-2xl p-4 border border-slate-100 hover:border-emerald-200 transition-colors group">
              <div className="aspect-square bg-slate-50 rounded-xl mb-4 overflow-hidden flex items-center justify-center">
                {/* Aqui entraria a foto do seu modelo Produtos */}
                <div className="text-slate-300 italic">Foto do Produto</div>
              </div>
              <div className="space-y-1">
                <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded">
                  Categoria
                </span>
                <h3 className="font-bold text-slate-800 line-clamp-2">Nome do Produto {i} - 500mg com 30 comprimidos</h3>
                <div className="pt-2 flex items-center justify-between">
                  <span className="text-xl font-black text-slate-900">R$ 29,90</span>
                  <button className="bg-emerald-500 hover:bg-emerald-600 text-white p-2 rounded-lg transition-colors shadow-sm">
                    <ArrowRight className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Seção de Newsletter / Cupom */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="bg-slate-900 rounded-[2rem] p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8 overflow-hidden relative">
          <div className="relative z-10 text-center md:text-left">
            <h2 className="text-3xl font-bold text-white mb-2">Ganhe R$ 20 de desconto</h2>
            <p className="text-slate-400">Na sua primeira compra acima de R$ 100 usando o cupom <span className="text-emerald-400 font-mono font-bold">PRIMEIRA20</span></p>
          </div>
          <button className="relative z-10 bg-emerald-500 text-white px-10 py-4 rounded-xl font-bold hover:scale-105 transition-transform">
            Copiar Cupom
          </button>
          {/* Círculos decorativos */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 rounded-full -mr-32 -mt-32" />
        </div>
      </section>

    </div>
  )
}

export default Home