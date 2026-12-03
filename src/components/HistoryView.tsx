import { BRAND_IMAGES, FACTORY_INFO, RoutePath } from '../data/samaduData';
import { SafeImage } from './SafeImage';

interface HistoryViewProps {
  onNavigate: (route: RoutePath) => void;
}

const TIMELINE = [
  {
    era: '1990 • O Começo em Jundiaí',
    title: 'Bolos decorados e "bala de noiva"',
    description:
      'Dona Maria do Carmo e sua irmã Marli iniciam a produção artesanal de bolos confeitados e balas de coco para compor a renda familiar — sucesso imediato nos casamentos da região.',
  },
  {
    era: 'Primeiras Embalagens',
    title: 'A lendária seladora do Sr. Brasilídio',
    description:
      'Dos saquinhos plásticos fechados com nozinho à caixa de madeira construída pelo Sr. Brasilídio, acionada com a ajuda de uma caneta esferográfica em um furinho e um botãozinho.',
  },
  {
    era: 'Especialização em Massas',
    title: 'Da confeitaria às casquinhas crocantes',
    description:
      'O domínio do ponto da massa levou ao aperfeiçoamento das Barquetes Assadas, Canudos Fritos e Cannoli Shells com crocância duradoura.',
  },
  {
    era: 'Hoje • Da Nossa Família para a Sua',
    title: 'Presença em buffets, padarias e lares',
    description:
      'Com sede produtiva em Jundiaí / SP, a Samadu despacha para todo o Brasil mantendo o cuidado artesanal em cada fornada e embalagem reforçada antirruptura.',
  },
];

export function HistoryView({ onNavigate }: HistoryViewProps) {
  return (
    <div className="w-full py-12 lg:py-20 bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 space-y-16">
        {/* Main Heritage Card */}
        <div className="bg-surface-container-lowest rounded-3xl p-8 lg:p-14 shadow-lg border border-warm/50">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="space-y-2">
                <span className="font-label-tag text-label-tag uppercase tracking-wider text-secondary">
                  Tradição &amp; origem familiar
                </span>
                <h1 className="font-headline-lg text-headline-lg text-espresso-dark">
                  Dos bolos decorados à barquete.
                </h1>
                <p className="font-headline-sm text-headline-sm italic text-terracotta">
                  Massas caseiras feitas com carinho da nossa família para a sua família
                </p>
              </div>

              <div className="space-y-4 font-body-md text-body-md text-on-surface-variant leading-relaxed">
                <p>
                  Nossa história não é diferente da de muitas famílias brasileiras... Tudo começou
                  com a{' '}
                  <strong className="text-espresso-dark font-semibold">
                    Dona Maria do Carmo e sua irmã Marli
                  </strong>
                  , procurando uma alternativa para ajudar a compor a renda da família.
                </p>
                <p>
                  Elas começam a fazer bolos confeitados e balas de coco artesanais, que na época
                  eram muito conhecidas e utilizadas nas festas de casamento, o que rendeu o
                  carinhoso apelido de{' '}
                  <span className="italic text-primary">“bala de noiva”</span> na região de
                  Jundiaí.
                </p>
                <p>
                  Tudo era feito à mão, de forma genuinamente artesanal. Inicialmente, embalavam em
                  saquinhos plásticos com um nozinho. Logo em seguida, passaram a selá-los em uma
                  lendária seladora feita pelo{' '}
                  <strong className="text-espresso-dark font-semibold">Sr. Brasilídio</strong> em
                  uma caixa de madeira muito simples:
                </p>
                <div className="p-4 rounded-xl bg-parchment-surface flex items-start gap-3 shadow-inner">
                  <span className="material-symbols-outlined text-[24px] text-terracotta shrink-0 mt-0.5">
                    draw
                  </span>
                  <p className="font-body-sm text-body-sm text-on-surface italic">
                    “Essa seladora tinha um furinho e um botãozinho, que eram mais facilmente
                    acionados com a ajuda de uma caneta esferográfica.”
                  </p>
                </div>
                <p>
                  Com dedicação diária, o amor pelas massas e casquinhas transformou o pequeno
                  ateliê caseiro na Samadu que hoje leva crocância para padarias, mercados e
                  celebrações por todo o estado de São Paulo.
                </p>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <a
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-primary text-on-primary font-title-md text-label-lg shadow-sm hover:bg-primary-container transition-colors"
                  href={`${FACTORY_INFO.whatsappOrders}?text=Olá!%20Adorei%20conhecer%20a%20história%20da%20Dona%20Maria%20do%20Carmo%20e%20gostaria%20de%20fazer%20um%20pedido`}
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  <span>Falar com a família Samadu</span>
                  <span className="material-symbols-outlined text-[18px]">favorite</span>
                </a>
                <button
                  type="button"
                  onClick={() => onNavigate('produtos')}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-crust-light text-espresso-dark font-title-md text-label-lg hover:bg-secondary-fixed transition-colors cursor-pointer"
                >
                  <span>Explorar produtos</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col items-center">
              <div className="relative p-3 bg-surface-container-high rounded-2xl shadow-md rotate-1 hover:rotate-0 transition-transform duration-300 w-full max-w-md">
                <div className="h-96 rounded-xl overflow-hidden bg-crust-light">
                  <SafeImage
                    className="w-full h-full object-cover"
                    alt="Dona Maria do Carmo e Marli na cozinha artesanal da Samadu"
                    src={BRAND_IMAGES.heritagePortrait}
                    fallbackTitle="Dona Maria do Carmo & Marli"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Timeline */}
        <div className="space-y-8">
          <div className="max-w-2xl">
            <span className="font-label-tag text-label-tag uppercase tracking-wider text-secondary">
              Linha do Tempo
            </span>
            <h2 className="font-headline-lg text-headline-lg text-espresso-dark mt-1">
              Marcos de uma trajetória feita à mão
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {TIMELINE.map((step, index) => (
              <div
                key={step.title}
                className="bg-surface-container-lowest rounded-2xl p-6 border border-warm shadow-sm space-y-3"
              >
                <div className="flex items-center justify-between">
                  <span className="font-label-tag text-label-tag uppercase text-primary font-bold">
                    {step.era}
                  </span>
                  <span className="font-headline-sm text-headline-sm text-crust-gold font-semibold tabular-nums">
                    0{index + 1}
                  </span>
                </div>
                <h3 className="font-title-lg text-title-lg text-espresso-dark">{step.title}</h3>
                <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
