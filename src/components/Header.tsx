import { useState } from 'react';
import { BRAND_IMAGES, FACTORY_INFO, RoutePath } from '../data/samaduData';
import { SafeImage } from './SafeImage';

interface HeaderProps {
  activeRoute: RoutePath;
  onNavigate: (route: RoutePath) => void;
  quoteCount: number;
}

const NAV_ITEMS: Array<{ path: RoutePath; label: string }> = [
  { path: 'inicio', label: 'Início' },
  { path: 'produtos', label: 'Produtos' },
  { path: 'receitas-e-inspiracoes', label: 'Receitas & Inspirações' },
  { path: 'nossa-historia', label: 'Nossa História' },
  { path: 'onde-encontrar', label: 'Onde Encontrar' },
  { path: 'fale-conosco-e-encomendas', label: 'Fale Conosco / Encomendas' },
];

export function Header({ activeRoute, onNavigate, quoteCount }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (path: RoutePath) => {
    onNavigate(path);
    setMobileMenuOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 w-full z-50 bg-surface/90 backdrop-blur-md shadow-[0_2px_12px_rgba(35,28,24,0.06)]">
      <div className="h-20 max-w-7xl mx-auto px-6 lg:px-12 flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => handleNavClick('inicio')}
          className="inline-flex items-center shrink-0 focus-visible:outline-2 focus-visible:outline-primary rounded-lg cursor-pointer"
          aria-label="Voltar para a página inicial da Samadu"
        >
          <SafeImage
            src={BRAND_IMAGES.headerLogo}
            alt="Samadu Massas Artesanais"
            className="w-auto object-contain h-11"
            fallbackTitle="Samadu"
          />
        </button>

        <nav className="hidden xl:flex items-center gap-6" aria-label="Navegação principal">
          {NAV_ITEMS.map((item) => {
            const isActive = activeRoute === item.path;
            return (
              <button
                key={item.path}
                type="button"
                onClick={() => handleNavClick(item.path)}
                className={`font-title-md text-title-md py-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-primary ${
                  isActive
                    ? 'text-primary font-bold border-b-2 border-primary'
                    : 'text-on-surface-variant hover:text-primary'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <a
            aria-label="WhatsApp Samadu"
            className="flex items-center justify-center w-10 h-10 rounded-full bg-pistachio-accent/15 text-tertiary hover:bg-pistachio-accent hover:text-on-tertiary transition-all"
            href={FACTORY_INFO.whatsappMain}
            rel="noopener noreferrer"
            target="_blank"
          >
            <span className="material-symbols-outlined text-[20px]">chat</span>
          </a>

          <button
            type="button"
            onClick={() => handleNavClick('fale-conosco-e-encomendas')}
            className="hidden sm:inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-primary text-on-primary font-title-md text-label-lg shadow-[0_2px_8px_-2px_rgba(35,28,24,0.15)] hover:bg-primary-container hover:shadow-[0_4px_12px_rgba(184,29,36,0.25)] transition-all whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Fazer Pedido / Orçamento</span>
            {quoteCount > 0 && (
              <span className="inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full bg-crust-gold text-espresso-dark text-label-tag font-bold tabular-nums">
                {quoteCount}
              </span>
            )}
          </button>

          <SafeImage
            src={BRAND_IMAGES.headerSeal}
            alt="Samadu Logo"
            className="w-8 h-8 rounded-full object-cover ring-2 ring-crust-light shrink-0"
            fallbackTitle="S"
          />

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="xl:hidden flex items-center justify-center w-10 h-10 rounded-lg bg-surface-container-low text-espresso-dark hover:bg-surface-container transition-colors cursor-pointer"
            aria-label={mobileMenuOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={mobileMenuOpen}
          >
            <span className="material-symbols-outlined text-[22px]">
              {mobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="xl:hidden bg-surface border-t border-warm shadow-lg px-6 py-4">
          <nav className="flex flex-col gap-2" aria-label="Menu móvel">
            {NAV_ITEMS.map((item) => {
              const isActive = activeRoute === item.path;
              return (
                <button
                  key={item.path}
                  type="button"
                  onClick={() => handleNavClick(item.path)}
                  className={`text-left px-3 py-2.5 rounded-lg font-title-md text-title-md transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-primary-fixed/40 text-primary font-bold'
                      : 'text-on-surface-variant hover:bg-surface-container-low hover:text-primary'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => handleNavClick('fale-conosco-e-encomendas')}
              className="sm:hidden mt-2 w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-primary text-on-primary font-title-md text-label-lg"
            >
              <span>Fazer Pedido / Orçamento</span>
              {quoteCount > 0 && (
                <span className="inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full bg-crust-gold text-espresso-dark text-label-tag font-bold tabular-nums">
                  {quoteCount}
                </span>
              )}
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
