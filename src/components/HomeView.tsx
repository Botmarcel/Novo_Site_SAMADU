import {
  BRAND_IMAGES,
  FACTORY_INFO,
  PRODUCTS,
  ProductItem,
  RECIPES,
  RecipeItem,
  RoutePath,
} from '../data/samaduData';
import { SafeImage } from './SafeImage';

interface HomeViewProps {
  onSelectProduct: (product: ProductItem) => void;
  onSelectRecipe: (recipe: RecipeItem) => void;
  onNavigate: (route: RoutePath, options?: { b2b?: boolean }) => void;
}

export function HomeView({ onSelectProduct, onSelectRecipe, onNavigate }: HomeViewProps) {
  const getRecipeBadgeClasses = (style: RecipeItem['badgeStyle']) => {
    if (style === 'gold') return 'bg-secondary-container text-on-secondary-container';
    if (style === 'green') return 'bg-tertiary-fixed text-on-tertiary-fixed';
    return 'bg-primary-fixed text-on-primary-fixed';
  };

  return (
    <div className="flex flex-col w-full">
      {/* HERO SECTION */}
      <section className="relative w-full overflow-hidden bg-gradient-to-b from-surface-container-low via-background to-background py-12 lg:py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Column: Copy & CTAs */}
            <div className="flex flex-col items-start space-y-6 lg:col-span-5">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-secondary/10 text-secondary font-label-tag text-label-tag tracking-wider uppercase">
                <span className="material-symbols-outlined text-[16px] text-crust-gold">
                  auto_awesome
                </span>
                <span>Tradição Artesanal de Jundiaí • Desde 1990</span>
              </div>

              <h1 className="font-headline-lg text-headline-lg text-espresso-dark leading-tight tracking-tight [text-wrap:balance]">
                Massas caseiras feitas com carinho da{' '}
                <span className="italic font-headline-lg text-primary">nossa família</span> para a
                sua família.
              </h1>

              <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl leading-relaxed">
                <strong className="text-espresso-dark font-semibold">
                  Crocantes e irresistíveis.
                </strong>{' '}
                Os produtos Samadu são a escolha perfeita para festas, eventos ou aquele lanche rápido
                do dia a dia.
                <br />
                Com recheios doces ou salgados, eles se comem em uma ou duas mordidas.{' '}
                <span className="text-primary font-medium">
                  Sem prato, sem talher, sem complicação.
                </span>
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2 w-full sm:w-auto">
                <a
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-lg bg-primary text-on-primary font-title-md text-label-lg shadow-md hover:bg-primary-container transition-all whitespace-nowrap"
                  href="#produtos-linha"
                >
                  <span className="material-symbols-outlined text-[20px]">bakery_dining</span>
                  <span>Explorar produtos</span>
                </a>
                <a
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-crust-light text-espresso-dark font-title-md text-label-lg shadow-sm hover:bg-secondary-fixed transition-all whitespace-nowrap"
                  href="#inspiracao-recheios"
                >
                  <span className="material-symbols-outlined text-[20px] text-terracotta">
                    menu_book
                  </span>
                  <span>Ver sugestões de recheios</span>
                </a>
              </div>

              {/* Highlight Badges Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-6 w-full">
                <div className="p-3 rounded-lg bg-surface-container-lowest shadow-sm flex flex-col border border-warm">
                  <span className="font-title-lg text-title-md text-primary font-bold">
                    1 ou 2 mordidas
                  </span>
                  <span className="font-body-sm text-body-sm text-on-surface-variant">
                    Sem prato nem talher
                  </span>
                </div>
                <div className="p-3 rounded-lg bg-surface-container-lowest shadow-sm flex flex-col border border-warm">
                  <span className="font-title-lg text-title-md text-terracotta font-bold">
                    Doce ou salgado
                  </span>
                  <span className="font-body-sm text-body-sm text-on-surface-variant">
                    Versatilidade absoluta
                  </span>
                </div>
                <div className="p-3 rounded-lg bg-surface-container-lowest shadow-sm flex flex-col border border-warm">
                  <span className="font-title-lg text-title-md text-secondary font-bold">
                    Zero sujeira
                  </span>
                  <span className="font-body-sm text-body-sm text-on-surface-variant">
                    Sem desperdício em festas
                  </span>
                </div>
                <div className="p-3 rounded-lg bg-surface-container-lowest shadow-sm flex flex-col border border-warm">
                  <span className="font-title-lg text-title-md text-pistachio-accent font-bold">
                    Pronto p/ servir
                  </span>
                  <span className="font-body-sm text-body-sm text-on-surface-variant">
                    Excelência e rendimento
                  </span>
                </div>
              </div>
            </div>

            {/* Right Column: Hero Visual Showcase */}
            <div className="relative lg:col-span-7">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl bg-surface-container-lowest p-3 border-2 border-crust-gold/40">
                <div className="relative h-[430px] rounded-xl overflow-hidden">
                  <SafeImage
                    className="w-full h-full object-cover"
                    alt="Barquetes Assadas Samadu - Pacotes e mesa servida para festas"
                    src={BRAND_IMAGES.heroBarquetes}
                    fallbackTitle="Barquetes Assadas Samadu"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-espresso-dark/90 via-espresso-dark/30 to-transparent flex flex-col justify-end p-6">
                    <div className="flex flex-wrap items-center gap-2 mb-2">
                      <span className="px-3 py-1 rounded-full bg-crust-gold text-espresso-dark font-label-tag text-label-tag uppercase tracking-wider font-bold shadow">
                        O Clássico Samadu
                      </span>
                    </div>
                    <h3 className="font-headline-md text-headline-md text-cream-bg">
                      Barquetes Assadas Samadu
                    </h3>
                    <p className="font-body-sm text-body-sm text-surface-variant/90">
                      O clássico indispensável em buffets, padarias e celebrações em todo o Brasil.
                      Casquinha dourada, assada e ultracrocante.
                    </p>
                  </div>
                </div>

                {/* Floating Mini Card */}
                <div className="absolute top-4 right-4 p-2.5 px-3.5 bg-surface-container-lowest/90 backdrop-blur-md rounded-xl shadow-lg flex items-center gap-2.5 max-w-[280px] border border-crust-gold/40 z-10">
                  <div className="w-8 h-8 rounded-full bg-secondary-container flex items-center justify-center text-on-secondary-container shrink-0 shadow-sm">
                    <span className="material-symbols-outlined text-[20px]">workspace_premium</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="font-title-md text-body-sm font-semibold text-espresso-dark leading-tight tabular-nums">
                      40 unidades
                    </span>
                    <span className="font-body-sm text-label-tag text-on-surface-variant">
                      prontas para rechear
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BANNER PROMISSÓRIO & ASSINATURA */}
      <section className="w-full bg-surface-container py-8 shadow-inner">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          <div className="space-y-1.5 max-w-3xl">
            <p className="font-headline-sm text-headline-sm italic text-terracotta font-medium">
              “Crocantes por fora, irresistíveis por dentro.”
            </p>
            <p className="font-title-md text-title-md text-espresso-dark font-semibold tracking-wide">
              Sem prato, sem talher, sem complicação — sirva seus clientes com excelência, zero
              sujeira e sem desperdício.
            </p>
          </div>
          <div className="flex items-center gap-4 shrink-0">
            <div className="flex -space-x-3">
              <div className="w-11 h-11 rounded-full bg-surface-container-lowest shadow-sm flex items-center justify-center text-primary font-bold text-body-sm tabular-nums">
                140g
              </div>
              <div className="w-11 h-11 rounded-full bg-surface-container-low shadow-sm flex items-center justify-center text-secondary font-bold text-body-sm tabular-nums">
                160g
              </div>
              <div className="w-11 h-11 rounded-full bg-surface-container-high shadow-sm flex items-center justify-center text-espresso-dark font-bold text-body-sm tabular-nums">
                40un
              </div>
            </div>
            <div className="text-left font-body-sm text-body-sm text-on-surface-variant">
              <p className="font-semibold text-espresso-dark">Formatos Práticos</p>
              <p>Para o lar ou alta gastronomia</p>
            </div>
          </div>
        </div>
      </section>

      {/* PRODUCT SHOWCASE (THE 3 SIGNATURE LINES) */}
      <section className="w-full py-16 lg:py-24 bg-background" id="produtos-linha">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="font-label-tag text-label-tag tracking-wider uppercase text-secondary">
                Nossa Linha Artesanal
              </span>
              <h2 className="font-headline-lg text-headline-lg text-espresso-dark pt-1">
                Casquinhas prontas para rechear
              </h2>
            </div>
            <p className="font-body-md text-body-md text-on-surface-variant max-w-md">
              Elaboradas rigorosamente com matérias-primas nobres para assegurar textura crocante.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {PRODUCTS.map((product) => (
              <article
                key={product.id}
                onClick={() => onSelectProduct(product)}
                className={`group flex flex-col bg-surface-container-lowest rounded-2xl p-6 shadow-md hover:shadow-2xl transition-all duration-300 relative cursor-pointer ${
                  product.featured ? 'ring-2 ring-crust-gold' : 'border border-warm'
                }`}
              >
                <div className="absolute -top-3.5 left-6 z-10">
                  <span
                    className={`px-4 py-1.5 rounded-full font-label-tag text-label-tag font-bold uppercase tracking-wider flex items-center gap-1.5 ${
                      product.featured
                        ? 'bg-crust-gold text-espresso-dark shadow-md'
                        : 'bg-surface-container-high text-espresso-dark shadow-sm'
                    }`}
                  >
                    <span
                      className={`material-symbols-outlined text-[16px] ${
                        product.id === 'canudos'
                          ? 'text-terracotta'
                          : product.id === 'cannoli'
                            ? 'text-primary'
                            : ''
                      }`}
                    >
                      {product.topTagIcon}
                    </span>
                    <span>{product.topTag}</span>
                  </span>
                </div>

                <div className="relative h-60 w-full rounded-xl overflow-hidden bg-surface-container-low mb-5 mt-2">
                  <SafeImage
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    alt={product.imageAlt}
                    src={product.image}
                    fallbackTitle={product.shortName}
                  />
                  <span
                    className={`absolute top-3 left-3 px-3 py-1 rounded-full font-label-tag text-label-tag uppercase tracking-wider shadow ${
                      product.categoryType === 'doce'
                        ? 'bg-secondary-container text-on-secondary-container'
                        : 'bg-tertiary text-on-tertiary'
                    }`}
                  >
                    {product.categoryTag}
                  </span>
                  <span className="absolute bottom-3 right-3 px-2.5 py-1 rounded-md bg-espresso-dark/80 text-cream-bg font-label-md text-label-md backdrop-blur-sm tabular-nums">
                    {product.weightBadge}
                  </span>
                </div>

                <div className="space-y-3 flex-1 flex flex-col">
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="font-headline-sm text-headline-sm text-espresso-dark font-semibold">
                      {product.name}
                    </h3>
                    <span className="font-label-md text-label-md text-secondary font-bold whitespace-nowrap shrink-0">
                      {product.highlightLabel}
                    </span>
                  </div>
                  <p className="font-title-md text-title-md text-terracotta font-semibold">
                    {product.subtitle}
                  </p>
                  <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed flex-1">
                    {product.description}
                  </p>
                  <div className="pt-3 flex items-center justify-between border-t border-warm/60">
                    <span className="font-label-md text-label-md text-primary group-hover:underline inline-flex items-center gap-1">
                      <span>Mais informações</span>
                      <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
                    </span>
                    <span className="font-body-sm text-body-sm text-on-surface-variant tabular-nums">
                      {product.weightGrams}
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* RECIPES & FILLING INSPIRATIONS */}
      <section className="w-full py-16 bg-surface-container-low" id="inspiracao-recheios">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="max-w-2xl space-y-2">
              <span className="font-label-tag text-label-tag uppercase tracking-wider text-primary">
                Inspirações Culinárias
              </span>
              <h2 className="font-headline-lg text-headline-lg text-espresso-dark">
                Receitas e inspirações
              </h2>
              <p className="font-body-md text-body-md text-on-surface-variant">
                Explore sugestões consagradas por chefs e anfitriões para elevar qualquer café da
                tarde, coquetel de casamento ou recepção de família.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('receitas-e-inspiracoes')}
              className="self-start md:self-auto inline-flex items-center gap-1.5 font-title-md text-label-lg text-primary hover:underline whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Ver todas as receitas</span>
              <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {RECIPES.map((recipe) => (
              <article
                key={recipe.id}
                onClick={() => onSelectRecipe(recipe)}
                className="group bg-surface-container-lowest rounded-xl p-5 shadow-sm hover:shadow-xl transition-all duration-200 space-y-4 flex flex-col cursor-pointer border border-warm/40"
              >
                <div className="relative h-48 rounded-lg overflow-hidden bg-surface-container-low">
                  <SafeImage
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    alt={recipe.imageAlt}
                    src={recipe.image}
                    fallbackTitle={recipe.title}
                  />
                  <span
                    className={`absolute top-2.5 left-2.5 px-2.5 py-1 rounded font-label-tag text-label-tag font-semibold ${getRecipeBadgeClasses(
                      recipe.badgeStyle
                    )}`}
                  >
                    {recipe.badge}
                  </span>
                </div>

                <div className="flex-1">
                  <span className="font-label-md text-label-md text-secondary uppercase">
                    {recipe.forProduct}
                  </span>
                  <h4 className="font-title-lg text-title-lg text-espresso-dark mt-0.5 group-hover:text-primary transition-colors">
                    {recipe.title}
                  </h4>
                  <p className="font-body-sm text-body-sm text-on-surface-variant pt-2 leading-relaxed">
                    {recipe.description}
                  </p>
                </div>

                <div className="pt-2 flex items-center justify-between text-on-surface-variant font-body-sm text-body-sm border-t border-warm/50">
                  <span className="flex items-center gap-1 tabular-nums">
                    <span className="material-symbols-outlined text-[16px] text-terracotta">
                      timer
                    </span>
                    <span>{recipe.prepTime}</span>
                  </span>
                  <span className="flex items-center gap-1">
                    <span className="material-symbols-outlined text-[16px] text-terracotta">
                      {recipe.footerIcon}
                    </span>
                    <span>{recipe.footerLabel}</span>
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* HERITAGE STORY MODULE: "DOS BOLOS DECORADOS À BARQUETE" */}
      <section className="w-full py-16 lg:py-24 bg-background relative">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="bg-surface-container-lowest rounded-3xl p-8 lg:p-14 shadow-lg border border-warm/50">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
              {/* Story Copy */}
              <div className="lg:col-span-7 space-y-6">
                <div className="space-y-2">
                  <span className="font-label-tag text-label-tag uppercase tracking-wider text-secondary">
                    Tradição &amp; origem familiar
                  </span>
                  <h2 className="font-headline-lg text-headline-lg text-espresso-dark">
                    Dos bolos decorados à barquete.
                  </h2>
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
                    Tudo era feito à mão, de forma genuinamente artesanal. Inicialmente, embalavam
                    em saquinhos plásticos com um nozinho. Logo em seguida, passaram a selá-los em
                    uma lendária seladora feita pelo{' '}
                    <strong className="text-espresso-dark font-semibold">Sr. Brasilídio</strong> em
                    uma caixa de madeira muito simples:
                  </p>

                  {/* Story detail callout */}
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
                    onClick={() => onNavigate('nossa-historia')}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-surface-container text-espresso-dark font-title-md text-label-lg hover:bg-surface-container-high transition-colors cursor-pointer"
                  >
                    <span>Conhecer toda a trajetória</span>
                    <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
                  </button>
                </div>
              </div>

              {/* Archival Photo Composition */}
              <div className="lg:col-span-5 flex flex-col items-center">
                <div className="relative p-3 bg-surface-container-high rounded-2xl shadow-md rotate-1 hover:rotate-0 transition-transform duration-300 w-full max-w-md">
                  <div className="h-96 rounded-xl overflow-hidden bg-crust-light">
                    <SafeImage
                      className="w-full h-full object-cover"
                      alt="Retrato acolhedor da matriarca Dona Maria do Carmo e sua irmã Marli compartilhando um momento alegre na cozinha artesanal"
                      src={BRAND_IMAGES.heritagePortrait}
                      fallbackTitle="Dona Maria do Carmo & Marli"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* B2B & WHOLESALE / ENCOMENDAS CALLOUT */}
      <section className="w-full py-16 bg-gradient-to-r from-espresso-dark to-on-surface text-cream-bg">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-4">
              <span className="inline-block px-3 py-1 rounded-full bg-crust-gold text-espresso-dark font-label-tag text-label-tag uppercase tracking-wider font-bold">
                Atendimento a festas, buffets &amp; revenda
              </span>
              <h2 className="font-headline-lg text-headline-lg text-surface-container-lowest [text-wrap:balance]">
                Precisa de grandes volumes para o seu negócio ou evento?
              </h2>
              <p className="font-body-lg text-body-lg text-surface-variant/90 max-w-2xl leading-relaxed">
                Fornecemos fardos e caixas com embalagens seguras contra quebra, prontas para
                abastecer confeitarias, padarias, restaurantes e buffets com pontualidade e
                procedência artesanal.
              </p>
              <div className="flex flex-wrap gap-6 pt-2 font-body-sm text-body-sm text-crust-light">
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-secondary-container">
                    inventory_2
                  </span>
                  <span>Embalagens reforçadas antirruptura</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-secondary-container">
                    local_shipping
                  </span>
                  <span>Consulte-nos sobre entregas e fretes</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-4 flex flex-col gap-3">
              <button
                type="button"
                onClick={() => onNavigate('fale-conosco-e-encomendas', { b2b: true })}
                className="w-full py-4 px-6 rounded-xl bg-primary text-on-primary font-title-md text-title-md text-center shadow-lg hover:bg-primary-container transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <span className="material-symbols-outlined text-[22px]">request_quote</span>
                <span>Solicitar orçamento B2B</span>
              </button>
              <a
                className="w-full py-3 px-6 rounded-xl bg-surface-container-lowest/15 hover:bg-surface-container-lowest/25 text-cream-bg font-title-md text-label-lg text-center backdrop-blur-sm transition-all flex items-center justify-center gap-2"
                href={FACTORY_INFO.whatsappMain}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="material-symbols-outlined text-[20px]">chat</span>
                <span>{FACTORY_INFO.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* LOCALIZAÇÃO & VISITE A FÁBRICA */}
      <section className="w-full py-16 bg-surface-container-lowest">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 space-y-5">
              <span className="font-label-tag text-label-tag uppercase tracking-wider text-secondary">
                Fábrica:
              </span>
              <h2 className="font-headline-lg text-headline-lg text-espresso-dark">
                Onde encontrar a Samadu
              </h2>
              <p className="font-body-md text-body-md text-on-surface-variant">
                Nossa sede produtiva está situada na acolhedora cidade de Jundiaí. Despachamos para
                todo o Brasil.
              </p>

              <div className="space-y-4 pt-2">
                <div className="flex items-start gap-3 p-4 rounded-xl bg-surface-container-low">
                  <span className="material-symbols-outlined text-primary text-[24px] mt-0.5">
                    phone_in_talk
                  </span>
                  <div>
                    <p className="font-title-md text-title-md text-espresso-dark font-semibold">
                      Telefone
                    </p>
                    <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
                      (11) 99145-6189 • WhatsApp
                      <br />
                      ({FACTORY_INFO.hours})
                      <br />
                      <br />
                      Não temos loja de fábrica...
                      <br />
                      Só recebemos com horários agendados.
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onNavigate('onde-encontrar')}
                  className="inline-flex items-center gap-2 text-primary font-title-md text-label-lg hover:underline cursor-pointer"
                >
                  <span>Ver endereço completo e agendar retirada</span>
                  <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="w-full h-80 rounded-2xl shadow-md overflow-hidden relative bg-surface-container-low">
                <SafeImage
                  src={BRAND_IMAGES.factoryLocation}
                  alt="Fábrica Samadu Massas em Rua José Artur Savieto 15, Cidade Nova, Jundiaí, SP"
                  className="w-full h-full object-cover"
                  fallbackTitle="Fábrica Samadu • Jundiaí / SP"
                />
                <div className="absolute bottom-4 left-4 p-3 bg-surface-container-lowest/90 backdrop-blur-md rounded-lg shadow flex items-center gap-2">
                  <span className="material-symbols-outlined text-primary">pin_drop</span>
                  <span className="font-body-sm text-body-sm font-semibold text-espresso-dark">
                    Fábrica Samadu Massas • Jundiaí / SP
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
