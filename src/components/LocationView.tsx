import { useState } from 'react';
import { BRAND_IMAGES, FACTORY_INFO, RoutePath } from '../data/samaduData';
import { SafeImage } from './SafeImage';

interface LocationViewProps {
  onNavigate: (route: RoutePath) => void;
}

export function LocationView({ onNavigate }: LocationViewProps) {
  const [copied, setCopied] = useState(false);

  const fullAddress = `${FACTORY_INFO.addressLine1}, ${FACTORY_INFO.addressLine2}`;

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(fullAddress);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  return (
    <div className="w-full py-12 lg:py-20 bg-surface-container-lowest min-h-[75vh]">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5 space-y-5">
            <span className="font-label-tag text-label-tag uppercase tracking-wider text-secondary">
              Fábrica &amp; Retirada Agendada
            </span>
            <h1 className="font-headline-lg text-headline-lg text-espresso-dark">
              Onde encontrar a Samadu
            </h1>
            <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
              Nossa sede produtiva está situada na acolhedora cidade de Jundiaí / SP. Atendemos
              clientes locais com horários agendados e despachamos com segurança para todo o Brasil.
            </p>

            <div className="space-y-4 pt-2">
              <div className="p-4 rounded-xl bg-surface-container-low space-y-3">
                <div className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-primary text-[24px] mt-0.5">
                    location_on
                  </span>
                  <div className="flex-1">
                    <p className="font-title-md text-title-md text-espresso-dark font-semibold">
                      Endereço da Fábrica
                    </p>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">
                      {FACTORY_INFO.addressLine1}
                      <br />
                      {FACTORY_INFO.addressLine2}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCopyAddress}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-surface-container-lowest border border-warm text-espresso-dark font-label-md text-label-md hover:bg-crust-light transition-colors cursor-pointer"
                >
                  <span className="material-symbols-outlined text-[16px]">
                    {copied ? 'check' : 'content_copy'}
                  </span>
                  <span>{copied ? 'Endereço copiado' : 'Copiar endereço'}</span>
                </button>
              </div>

              <div className="flex items-start gap-3 p-4 rounded-xl bg-surface-container-low">
                <span className="material-symbols-outlined text-primary text-[24px] mt-0.5">
                  phone_in_talk
                </span>
                <div>
                  <p className="font-title-md text-title-md text-espresso-dark font-semibold">
                    Atendimento e Agendamento
                  </p>
                  <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
                    {FACTORY_INFO.phoneDisplay} • WhatsApp
                    <br />
                    {FACTORY_INFO.hours}
                  </p>
                  <p className="font-body-sm text-body-sm text-primary font-medium mt-2">
                    {FACTORY_INFO.appointmentNote}
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={`${FACTORY_INFO.whatsappMain}?text=Olá!%20Gostaria%20de%20agendar%20um%20horário%20para%20retirada%20na%20fábrica%20Samadu.`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-primary text-on-primary font-title-md text-label-lg hover:bg-primary-container transition-colors"
              >
                <span className="material-symbols-outlined text-[18px]">calendar_month</span>
                <span>Agendar retirada no WhatsApp</span>
              </a>
              <button
                type="button"
                onClick={() => onNavigate('fale-conosco-e-encomendas')}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-crust-light text-espresso-dark font-title-md text-label-lg hover:bg-secondary-fixed transition-colors cursor-pointer"
              >
                <span>Solicitar entrega / frete</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="w-full h-96 rounded-2xl shadow-md overflow-hidden relative bg-surface-container-low">
              <SafeImage
                src={BRAND_IMAGES.factoryLocation}
                alt="Fábrica Samadu Massas em Rua José Artur Savieto 15, Cidade Nova, Jundiaí, SP"
                className="w-full h-full object-cover"
                fallbackTitle="Fábrica Samadu • Jundiaí / SP"
              />
              <div className="absolute bottom-4 left-4 p-3.5 bg-surface-container-lowest/95 backdrop-blur-md rounded-xl shadow flex items-center gap-2.5 border border-warm">
                <span className="material-symbols-outlined text-primary">pin_drop</span>
                <div>
                  <p className="font-body-sm text-body-sm font-semibold text-espresso-dark">
                    Fábrica Samadu Massas • Jundiaí / SP
                  </p>
                  <p className="font-body-sm text-label-tag text-on-surface-variant">
                    {FACTORY_INFO.addressLine1}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Distribution coverage cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4 border-t border-warm">
          <div className="p-6 rounded-2xl bg-surface-container-low space-y-2">
            <span className="material-symbols-outlined text-terracotta text-[26px]">
              schedule
            </span>
            <h2 className="font-title-lg text-title-lg text-espresso-dark">
              Retirada com hora marcada
            </h2>
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              Como somos uma fábrica artesanal e não possuímos loja física aberta ao público,
              combinamos o horário ideal via WhatsApp para sua retirada rápida.
            </p>
          </div>
          <div className="p-6 rounded-2xl bg-surface-container-low space-y-2">
            <span className="material-symbols-outlined text-terracotta text-[26px]">
              inventory_2
            </span>
            <h2 className="font-title-lg text-title-lg text-espresso-dark">
              Caixas protegidas antirruptura
            </h2>
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              Nossas casquinhas viajam acondicionadas em embalagens reforçadas para chegar intactas
              e crocantes ao seu buffet ou comércio.
            </p>
          </div>
          <div className="p-6 rounded-2xl bg-surface-container-low space-y-2">
            <span className="material-symbols-outlined text-terracotta text-[26px]">
              local_shipping
            </span>
            <h2 className="font-title-lg text-title-lg text-espresso-dark">
              Envio para todo o Brasil
            </h2>
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              Atendemos Jundiaí, região metropolitana de São Paulo, interior paulista e enviamos
              para todo o território nacional sob consulta de frete.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
