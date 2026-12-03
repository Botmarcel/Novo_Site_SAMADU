import { FormEvent, useState } from 'react';
import { FACTORY_INFO, PRODUCTS, ProductItem } from '../data/samaduData';
import { SafeImage } from './SafeImage';

export type QuoteQuantities = Record<ProductItem['id'], number>;

interface OrderQuoteViewProps {
  quantities: QuoteQuantities;
  onUpdateQuantity: (productId: ProductItem['id'], delta: number) => void;
  onResetQuantities: () => void;
  initialB2B?: boolean;
}

export function OrderQuoteView({
  quantities,
  onUpdateQuantity,
  onResetQuantities,
  initialB2B = false,
}: OrderQuoteViewProps) {
  const [customerType, setCustomerType] = useState<'evento' | 'b2b'>(
    initialB2B ? 'b2b' : 'evento'
  );
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('');
  const [notes, setNotes] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [submittedRef, setSubmittedRef] = useState<{
    protocol: string;
    summary: string;
    whatsappUrl: string;
  } | null>(null);

  const totalPacks = Object.values(quantities).reduce((sum, q) => sum + q, 0);

  const buildOrderSummary = () => {
    const selectedLines = PRODUCTS.filter((p) => quantities[p.id] > 0).map(
      (p) => `${quantities[p.id]}x ${p.shortName} (${p.weightBadge})`
    );
    return selectedLines.length > 0 ? selectedLines.join(', ') : 'Consulta geral de catálogo';
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) {
      setErrorMsg('Preencha seu nome e telefone/WhatsApp para enviarmos o orçamento.');
      return;
    }
    setErrorMsg('');

    const summary = buildOrderSummary();
    const tipoLabel = customerType === 'b2b' ? 'Buffet / Revenda B2B' : 'Festa / Consumo Próprio';
    const protocol = `SAM-${Math.floor(1000 + Math.random() * 9000)}`;

    const messageText = [
      `Olá, Samadu! Gostaria de solicitar um orçamento (${tipoLabel}).`,
      `Nome: ${name.trim()}`,
      company.trim() ? `Empresa/Buffet: ${company.trim()}` : null,
      `WhatsApp: ${phone.trim()}`,
      city.trim() ? `Cidade/UF: ${city.trim()}` : null,
      `Itens: ${summary}`,
      notes.trim() ? `Observações: ${notes.trim()}` : null,
    ]
      .filter(Boolean)
      .join('\n');

    const whatsappUrl = `${FACTORY_INFO.whatsappOrders}?text=${encodeURIComponent(messageText)}`;
    setSubmittedRef({ protocol, summary, whatsappUrl });
  };

  return (
    <div className="w-full py-12 lg:py-16 bg-background min-h-[80vh]">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 space-y-10">
        <div className="space-y-2 max-w-2xl">
          <span className="font-label-tag text-label-tag uppercase tracking-wider text-secondary">
            Encomendas &amp; Atendimento B2B
          </span>
          <h1 className="font-headline-lg text-headline-lg text-espresso-dark">
            Fale Conosco &amp; Solicite seu Orçamento
          </h1>
          <p className="font-body-md text-body-md text-on-surface-variant">
            Monte sua seleção de casquinhas artesanais Samadu para festas em família, buffets,
            padarias ou revenda e receba atendimento direto da nossa equipe em Jundiaí.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Product Quantity Selector */}
          <div className="lg:col-span-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-headline-sm text-headline-sm text-espresso-dark">
                1. Selecione as casquinhas desejadas
              </h2>
              {totalPacks > 0 && (
                <button
                  type="button"
                  onClick={onResetQuantities}
                  className="font-label-md text-label-md text-on-surface-variant hover:text-primary cursor-pointer"
                >
                  Limpar quantidades
                </button>
              )}
            </div>

            <div className="space-y-4">
              {PRODUCTS.map((product) => {
                const qty = quantities[product.id];
                return (
                  <div
                    key={product.id}
                    className={`p-4 rounded-2xl bg-surface-container-lowest border transition-colors flex flex-col sm:flex-row sm:items-center gap-4 ${
                      qty > 0 ? 'border-crust-gold ring-1 ring-crust-gold/60' : 'border-warm'
                    }`}
                  >
                    <div className="w-full sm:w-24 h-24 rounded-xl overflow-hidden bg-surface-container-low shrink-0">
                      <SafeImage
                        src={product.image}
                        alt={product.imageAlt}
                        className="w-full h-full object-cover"
                        fallbackTitle={product.shortName}
                      />
                    </div>

                    <div className="flex-1 min-w-0 space-y-1">
                      <span className="font-label-tag text-label-tag uppercase text-secondary">
                        {product.categoryTag}
                      </span>
                      <h3 className="font-title-md text-title-md text-espresso-dark">
                        {product.shortName}
                      </h3>
                      <p className="font-body-sm text-body-sm text-on-surface-variant tabular-nums">
                        {product.weightBadge}
                      </p>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        aria-label={`Diminuir quantidade de ${product.shortName}`}
                        onClick={() => onUpdateQuantity(product.id, -1)}
                        disabled={qty === 0}
                        className="w-9 h-9 rounded-lg bg-surface-container text-espresso-dark font-bold flex items-center justify-center hover:bg-surface-container-high disabled:opacity-40 transition-colors cursor-pointer"
                      >
                        -
                      </button>
                      <span className="w-10 text-center font-title-md text-title-md text-espresso-dark tabular-nums">
                        {qty}
                      </span>
                      <button
                        type="button"
                        aria-label={`Aumentar quantidade de ${product.shortName}`}
                        onClick={() => onUpdateQuantity(product.id, 1)}
                        className="w-9 h-9 rounded-lg bg-crust-light text-espresso-dark font-bold flex items-center justify-center hover:bg-secondary-fixed transition-colors cursor-pointer"
                      >
                        +
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="p-4 rounded-xl bg-parchment-surface flex items-center justify-between">
              <div>
                <p className="font-title-md text-title-md text-espresso-dark">
                  Total selecionado
                </p>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  Embalagens reforçadas contra quebra
                </p>
              </div>
              <span className="font-headline-md text-headline-md text-primary tabular-nums">
                {totalPacks} {totalPacks === 1 ? 'pacote' : 'pacotes'}
              </span>
            </div>
          </div>

          {/* Right: Customer & B2B Form */}
          <div className="lg:col-span-6 bg-surface-container-lowest rounded-2xl p-6 lg:p-8 border border-warm shadow-md space-y-6">
            <div className="space-y-3">
              <h2 className="font-headline-sm text-headline-sm text-espresso-dark">
                2. Seus dados para contato
              </h2>

              <div className="grid grid-cols-2 gap-2 p-1 bg-surface-container rounded-lg">
                <button
                  type="button"
                  onClick={() => setCustomerType('evento')}
                  className={`py-2 px-3 rounded-md font-title-md text-label-md transition-colors cursor-pointer ${
                    customerType === 'evento'
                      ? 'bg-surface-container-lowest text-espresso-dark shadow-sm'
                      : 'text-on-surface-variant hover:text-primary'
                  }`}
                >
                  Festas &amp; Uso Doméstico
                </button>
                <button
                  type="button"
                  onClick={() => setCustomerType('b2b')}
                  className={`py-2 px-3 rounded-md font-title-md text-label-md transition-colors cursor-pointer ${
                    customerType === 'b2b'
                      ? 'bg-surface-container-lowest text-espresso-dark shadow-sm'
                      : 'text-on-surface-variant hover:text-primary'
                  }`}
                >
                  Buffet, Padaria ou Revenda
                </button>
              </div>
            </div>

            {submittedRef ? (
              <div className="p-6 rounded-2xl bg-surface-container-low border border-crust-gold/60 space-y-4">
                <div className="flex items-center gap-3 text-tertiary">
                  <span className="material-symbols-outlined text-[28px]">check_circle</span>
                  <div>
                    <p className="font-label-tag text-label-tag uppercase">
                      Solicitação registrada · {submittedRef.protocol}
                    </p>
                    <h3 className="font-headline-sm text-headline-sm text-espresso-dark">
                      Recebemos seu pedido de orçamento!
                    </h3>
                  </div>
                </div>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  <strong className="text-espresso-dark">Resumo:</strong> {submittedRef.summary}
                </p>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  Para atendimento imediato em horário comercial ({FACTORY_INFO.hours}), envie esta
                  mensagem pronta diretamente para o nosso WhatsApp:
                </p>
                <div className="flex flex-wrap gap-3 pt-1">
                  <a
                    href={submittedRef.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-primary text-on-primary font-title-md text-label-lg hover:bg-primary-container transition-colors"
                  >
                    <span className="material-symbols-outlined text-[18px]">chat</span>
                    <span>Enviar agora no WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setSubmittedRef(null)}
                    className="px-4 py-3 rounded-lg bg-surface-container text-espresso-dark font-title-md text-label-lg hover:bg-surface-container-high transition-colors cursor-pointer"
                  >
                    Fazer nova solicitação
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="samadu-name"
                      className="block font-label-md text-label-md text-espresso-dark"
                    >
                      Nome completo *
                    </label>
                    <input
                      id="samadu-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Ex.: Maria Clara Silva"
                      className="w-full px-3.5 py-2.5 rounded-lg bg-surface border border-warm text-on-surface font-body-sm text-body-sm outline-none focus:ring-2 focus:ring-primary/40"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label
                      htmlFor="samadu-phone"
                      className="block font-label-md text-label-md text-espresso-dark"
                    >
                      WhatsApp / Telefone *
                    </label>
                    <input
                      id="samadu-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="(11) 99999-9999"
                      className="w-full px-3.5 py-2.5 rounded-lg bg-surface border border-warm text-on-surface font-body-sm text-body-sm outline-none focus:ring-2 focus:ring-primary/40"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {customerType === 'b2b' && (
                    <div className="space-y-1.5">
                      <label
                        htmlFor="samadu-company"
                        className="block font-label-md text-label-md text-espresso-dark"
                      >
                        Buffet / Padaria / Empresa
                      </label>
                      <input
                        id="samadu-company"
                        type="text"
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        placeholder="Nome do estabelecimento"
                        className="w-full px-3.5 py-2.5 rounded-lg bg-surface border border-warm text-on-surface font-body-sm text-body-sm outline-none focus:ring-2 focus:ring-primary/40"
                      />
                    </div>
                  )}
                  <div className={`space-y-1.5 ${customerType === 'evento' ? 'sm:col-span-2' : ''}`}>
                    <label
                      htmlFor="samadu-city"
                      className="block font-label-md text-label-md text-espresso-dark"
                    >
                      Cidade / Estado (para cálculo de frete ou retirada)
                    </label>
                    <input
                      id="samadu-city"
                      type="text"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder="Ex.: Jundiaí / SP"
                      className="w-full px-3.5 py-2.5 rounded-lg bg-surface border border-warm text-on-surface font-body-sm text-body-sm outline-none focus:ring-2 focus:ring-primary/40"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="samadu-notes"
                    className="block font-label-md text-label-md text-espresso-dark"
                  >
                    Data do evento ou observações
                  </label>
                  <textarea
                    id="samadu-notes"
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Conte se deseja entrega, retirada agendada em Jundiaí ou caixas fechadas para revenda..."
                    className="w-full px-3.5 py-2.5 rounded-lg bg-surface border border-warm text-on-surface font-body-sm text-body-sm outline-none focus:ring-2 focus:ring-primary/40 resize-none"
                  />
                </div>

                {errorMsg && (
                  <p className="font-body-sm text-body-sm text-error font-medium">{errorMsg}</p>
                )}

                <div className="pt-2 flex flex-col sm:flex-row gap-3">
                  <button
                    type="submit"
                    className="flex-1 py-3.5 px-6 rounded-xl bg-primary text-on-primary font-title-md text-label-lg shadow-md hover:bg-primary-container transition-colors flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-[20px]">send</span>
                    <span>Gerar orçamento</span>
                  </button>
                  <a
                    href={FACTORY_INFO.whatsappMain}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-3.5 px-5 rounded-xl bg-crust-light text-espresso-dark font-title-md text-label-lg hover:bg-secondary-fixed transition-colors flex items-center justify-center gap-2"
                  >
                    <span className="material-symbols-outlined text-[20px] text-tertiary">chat</span>
                    <span>WhatsApp direto</span>
                  </a>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
