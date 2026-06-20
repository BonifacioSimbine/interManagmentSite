import { Menu } from 'lucide-react';

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 backdrop-blur-md bg-white/70 border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-3 rounded-2xl bg-slate-100 px-3 py-2">
            <img
              src="/estagio-logo.svg"
              alt="SGE UP-Maputo"
              className="h-10 w-10 rounded-full object-contain"
            />
            <div className="flex flex-col">
              <span className="font-bold text-xl tracking-tight text-slate-950">SGE</span>
              <span className="text-sm text-slate-600">UP-Maputo</span>
            </div>
          </div>
        </div>

        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
          <a href="#objetivo" className="hover:text-blue-600 transition-colors">Objetivo</a>
          <a href="#funcionalidades" className="hover:text-blue-600 transition-colors">Funcionalidades</a>
          <a href="#tecnologia" className="hover:text-blue-600 transition-colors">Tecnologia</a>
          <a href="/documentacao" className="bg-slate-950 text-white px-4 py-2 rounded-full hover:bg-slate-800 transition-all">
            Documentação
          </a>
        </div>

        <button className="md:hidden p-2 rounded-lg text-slate-700 hover:bg-slate-100 transition-colors">
          <Menu size={24} />
        </button>
      </div>
    </nav>
  );
}
