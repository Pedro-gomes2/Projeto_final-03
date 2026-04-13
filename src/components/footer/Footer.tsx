import { CreditCard, Mail, MapPin, Phone, Pill, } from 'lucide-react'
import { GithubLogo, InstagramLogo, LinkedinLogo } from '@phosphor-icons/react';
import React from 'react'


function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300">
      {/* Seção Principal */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          
          {/* Logo e Sobre */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="bg-emerald-500 p-1.5 rounded-lg">
                <Pill className="text-white w-5 h-5" />
              </div>
              <span className="text-2xl font-bold tracking-tight text-white">
                Farmácia<span className="text-emerald-500">Vital</span>
              </span>
            </div>
            <p className="text-sm leading-relaxed text-slate-400">
              Sua saúde é nossa prioridade. Oferecemos o melhor em medicamentos e cuidados pessoais com a agilidade que você precisa em Niterói.
            </p>
            <div className="flex gap-4 pt-2">
              <a href="#" className="hover:text-emerald-500 transition-colors"><InstagramLogo className="w-5 h-5" /></a>
              <a href="#" className="hover:text-emerald-500 transition-colors"><GithubLogo className="w-5 h-5" /></a>
              <a href="#" className="hover:text-emerald-500 transition-colors"><LinkedinLogo className="w-5 h-5" /></a>
            </div>
          </div>

          {/* Links Rápidos (Categorias) */}
          <div>
            <h3 className="text-white font-bold mb-4">Categorias</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-emerald-400 transition-colors">Medicamentos</a></li>
              <li><a href="#" className="hover:text-emerald-400 transition-colors">Cuidados Diários</a></li>
              <li><a href="#" className="hover:text-emerald-400 transition-colors">Mamãe e Bebê</a></li>
              <li><a href="#" className="hover:text-emerald-400 transition-colors">Beleza e Estética</a></li>
              <li><a href="#" className="hover:text-emerald-400 transition-colors">Suplementos</a></li>
            </ul>
          </div>

          {/* Contato */}
          <div>
            <h3 className="text-white font-bold mb-4">Atendimento</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-emerald-500 shrink-0" />
                <span>Rua Principal, 123 - Centro<br />Niterói, RJ</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-emerald-500 shrink-0" />
                <span>(21) 99999-9999</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-emerald-500 shrink-0" />
                <span>contato@farmaciavital.com</span>
              </li>
            </ul>
          </div>

          {/* Pagamento e Segurança */}
          <div>
            <h3 className="text-white font-bold mb-4">Pagamento</h3>
            <div className="flex flex-wrap gap-2 mb-6">
              <div className="bg-slate-800 p-2 rounded border border-slate-700">
                <CreditCard className="w-6 h-6 text-slate-400" />
              </div>
              {/* Você pode adicionar logos reais aqui */}
              <div className="bg-slate-800 px-3 py-1 rounded border border-slate-700 text-[10px] font-bold flex items-center">PIX</div>
              <div className="bg-slate-800 px-3 py-1 rounded border border-slate-700 text-[10px] font-bold flex items-center">BOLETO</div>
            </div>
            <div className="bg-emerald-900/20 border border-emerald-500/20 p-4 rounded-xl text-xs text-emerald-400 italic">
              "Medicamentos podem causar efeitos colaterais. Consulte sempre um médico."
            </div>
          </div>

        </div>
      </div>

      {/* Barra Inferior (Direitos e Desenvolvedor) */}
      <div className="border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-500 uppercase tracking-widest">
          <p>© 2026 Farmácia Vital - Todos os direitos reservados.</p>
          <p>Desenvolvido com <span className="text-red-500">❤</span> por João Pedro</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer