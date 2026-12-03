import { useEffect } from 'react';
import { FACTORY_INFO } from '../data/samaduData';

interface LegalModalProps {
  type: 'privacidade' | 'termos' | null;
  onClose: () => void;
}

export function LegalModal({ type, onClose }: LegalModalProps) {
  useEffect(() => {
    if (!type) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [type, onClose]);

  if (!type) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-espresso-dark/60 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        className="bg-surface-container-lowest max-w-lg w-full rounded-2xl p-6 shadow-2xl space-y-4 border border-warm"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between">
          <h3 className="font-headline-sm text-headline-sm text-espresso-dark">
            {type === 'privacidade' ? 'Política de Privacidade' : 'Termos de Uso'}
          </h3>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-on-surface-variant hover:text-primary cursor-pointer"
            aria-label="Fechar"
          >
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>
        <div className="space-y-3 font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
          {type === 'privacidade' ? (
            <>
              <p>
                A Samadu Massas Artesanais utiliza os dados informados em formulários de orçamento e
                solicitação de catálogo exclusivamente para retorno comercial, envio de fichas
                técnicas e atendimento aos pedidos realizados pelos nossos clientes.
              </p>
              <p>
                Para dúvidas ou solicitações relacionadas aos seus dados, entre em contato pelo
                telefone {FACTORY_INFO.phoneDisplay} ({FACTORY_INFO.hours}).
              </p>
            </>
          ) : (
            <>
              <p>
                As informações de rendimento, peso líquido e conservação dos produtos Samadu servem
                como referência para festas, eventos e uso profissional em buffets e confeitarias.
              </p>
              <p>
                Retiradas na unidade produtiva em Jundiaí ({FACTORY_INFO.addressLine1}) ocorrem
                exclusivamente mediante agendamento prévio.
              </p>
            </>
          )}
        </div>
        <div className="pt-2 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 rounded-lg bg-primary text-on-primary font-title-md text-label-lg cursor-pointer"
          >
            Entendi
          </button>
        </div>
      </div>
    </div>
  );
}
