import { FormEvent, useState } from 'react';
import { BRAND_IMAGES, FACTORY_INFO, RoutePath } from '../data/samaduData';
import { SafeImage } from './SafeImage';

interface FooterProps {
  onNavigate: (route: RoutePath) => void;
  onOpenLegal: (type: 'privacidade' | 'termos') => void;
}

export function Footer({ onNavigate, onOpenLegal }: FooterProps) {
  const [email, setEmail] = useState('');
  const [catalogStatus, setCatalogStatus] = useState<'idle' | 'error' | 'success'>('idle');
  const [statusMessage, setStatusMessage] = useState('');

  const handleCatalogSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);
    if (!isValid) {
      setCatalogStatus('error');
      setStatusMessage('Por favor, informe um e-mail válido.');
      return;
    }
    setCatalogStatus('success');
    setStatusMessage(
      `Catálogo e fichas técnicas enviados para ${trimmed}. Verifique sua caixa de entrada.`
    );
    setEmail('');
  };

  return (
    <footer className="w-full bg-parchment-surface text-on-surface-variant pt-16 pb-12 shadow-[0_-2px_12px_rgba(35,28,24,0.03)]">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12 pb-12">
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <SafeImage
                src={BRAND_IMAGES.footerLogo}
                alt="Samadu"
                className="h-8 w-auto object-contain"
                fallbackTitle="Samadu"
              />
            </div>
            <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
              Desde nossa fundação, elaboramos com paixão as mais crocantes bases artesanais de
              cannoli, barquetes e canudos finos para momentos doces e salgados inesquecíveis.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <button
                type="button"
                aria-label="Instagram Samadu"
                onClick={() => onNavigate('receitas-e-inspiracoes')}
                className="w-9 h-9 rounded-full bg-surface-container flex items-center justify-center text-on-surface hover:bg-primary hover:text-on-primary transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined text-[18px]">photo_camera</span>
              </button>
              <a
                aria-label="Compartilhar via WhatsApp"
                className="w-9 h-9 rounded-full bg-surface-container flex items-center justify-center text-on-surface hover:bg-primary hover:text-on-primary transition-colors"
                href={`${FACTORY_INFO.whatsappMain}?text=Conheça%20a%20Samadu%20Massas%20Artesanais`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="material-symbols-outlined text-[18px]">share</span>
              </a>
              <button
                type="button"
                aria-label="Receitas favoritas Samadu"
                onClick={() => onNavigate('receitas-e-inspiracoes')}
                className="w-9 h-9 rounded-full bg-surface-container flex items-center justify-center text-on-surface hover:bg-primary hover:text-on-primary transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined text-[18px]">bookmark</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-3 space-y-3">
            <h3 className="font-title-lg text-title-md text-espresso-dark tracking-tight">
              Fábrica
            </h3>
            <ul className="space-y-3 font-body-md text-body-md">
              <li className="flex items-start gap-2.5">
                <span className="material-symbols-outlined text-[20px] text-terracotta shrink-0 mt-0.5">
                  location_on
                </span>
                <span>
                  {FACTORY_INFO.addressLine1}
                  <br />
                  {FACTORY_INFO.addressLine2}
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <span className="material-symbols-outlined text-[20px] text-terracotta shrink-0">
                  call
                </span>
                <a
                  href={FACTORY_INFO.whatsappMain}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-primary transition-colors"
                >
                  {FACTORY_INFO.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <span className="material-symbols-outlined text-[20px] text-terracotta shrink-0">
                  schedule
                </span>
                <span>{FACTORY_INFO.hours}</span>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2 space-y-3">
            <h3 className="font-title-lg text-title-md text-espresso-dark tracking-tight">
              Navegação
            </h3>
            <ul className="space-y-2 font-body-md text-body-md">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('produtos')}
                  className="text-on-surface-variant hover:text-primary transition-colors text-left cursor-pointer"
                >
                  Casquinhas &amp; produtos
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('receitas-e-inspiracoes')}
                  className="text-on-surface-variant hover:text-primary transition-colors text-left cursor-pointer"
                >
                  Ideias de recheio
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('nossa-historia')}
                  className="text-on-surface-variant hover:text-primary transition-colors text-left cursor-pointer"
                >
                  Tradição de família
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('onde-encontrar')}
                  className="text-on-surface-variant hover:text-primary transition-colors text-left cursor-pointer"
                >
                  Pontos de retirada
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('fale-conosco-e-encomendas')}
                  className="text-on-surface-variant hover:text-primary transition-colors text-left cursor-pointer"
                >
                  Venda para buffets / B2B
                </button>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-3">
            <h3 className="font-title-lg text-title-md text-espresso-dark tracking-tight">
              Catálogo &amp; novidades
            </h3>
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              Receba em primeira mão novidades de produtos, fichas técnicas e ideias culinárias
              sazonais.
            </p>
            <form onSubmit={handleCatalogSubmit} className="flex flex-col gap-2.5" noValidate>
              <input
                className="w-full px-3.5 py-2.5 rounded-lg bg-surface text-on-surface font-body-sm text-body-sm outline-none focus:ring-1 focus:ring-primary shadow-inner border border-warm/60"
                placeholder="Seu melhor e-mail"
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (catalogStatus !== 'idle') setCatalogStatus('idle');
                }}
                aria-label="Seu melhor e-mail"
              />
              <button
                className="w-full py-2.5 rounded-lg bg-secondary text-on-secondary font-title-md text-label-lg hover:bg-on-secondary-fixed-variant transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                type="submit"
              >
                <span className="material-symbols-outlined text-[18px]">download</span>
                <span>Solicitar catálogo</span>
              </button>
              {catalogStatus !== 'idle' && (
                <p
                  className={`font-body-sm text-body-sm ${
                    catalogStatus === 'error' ? 'text-error' : 'text-tertiary font-medium'
                  }`}
                >
                  {statusMessage}
                </p>
              )}
            </form>
          </div>
        </div>

        <div className="pt-8 border-t border-warm/60 flex flex-col sm:flex-row items-center justify-between gap-4 font-body-sm text-body-sm text-on-surface-variant/80">
          <p>
            SAMADU © Todos os direitos reservados. Tradição em Massas e Casquinhas Artesanais.
          </p>
          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={() => onOpenLegal('privacidade')}
              className="hover:text-primary transition-colors cursor-pointer"
            >
              Privacidade
            </button>
            <button
              type="button"
              onClick={() => onOpenLegal('termos')}
              className="hover:text-primary transition-colors cursor-pointer"
            >
              Termos de Uso
            </button>
            <button
              type="button"
              onClick={() => onNavigate('fale-conosco-e-encomendas')}
              className="hover:text-primary transition-colors cursor-pointer"
            >
              Contato Institucional
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
