import React, { useState, useEffect, useRef } from 'react';
import {
  X,
  Send,
  Mail,
  CheckCircle2,
  AlertCircle,
  Clock,
  ChevronDown,
} from 'lucide-react';
import {
  EMAIL_ADDRESS,
  QUICK_QUOTE_SERVICES,
  PHONE_NUMBER_DISPLAY,
} from '../data/bragaContent.ts';
import { validateContactFields, submitNetlifyContactForm } from '../utils/contactForm.ts';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialMessage?: string;
  defaultService?: string;
}

export const ContactModal: React.FC<ContactModalProps> = ({
  isOpen,
  onClose,
  initialMessage = '',
  defaultService,
}) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [location, setLocation] = useState('Braga');
  const [service, setService] = useState(defaultService || QUICK_QUOTE_SERVICES[0]);
  const [message, setMessage] = useState(initialMessage);
  const [botField, setBotField] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const nameInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (initialMessage) setMessage(initialMessage);
  }, [initialMessage]);

  useEffect(() => {
    if (defaultService) setService(defaultService);
  }, [defaultService]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      if (typeof window !== 'undefined' && window.innerWidth >= 640) {
        setTimeout(() => nameInputRef.current?.focus(), 80);
      }
    } else {
      document.body.style.overflow = '';
      setSubmitted(false);
      setErrorMsg('');
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (botField) return;

    const fields = { name, email, phone, location, service, notes: message, botField };
    const validationError = validateContactFields(fields);
    if (validationError) {
      setErrorMsg(validationError);
      return;
    }

    setIsSubmitting(true);
    setErrorMsg('');

    try {
      await submitNetlifyContactForm(fields);
      setSubmitted(true);
    } catch (err) {
      setErrorMsg(
        err instanceof Error
          ? err.message
          : `Não foi possível enviar automaticamente. Por favor, envie e-mail direto para ${EMAIL_ADDRESS}.`
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-modal-title"
      className="fixed inset-0 z-[60] bg-slate-900/60 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4 md:p-6"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-white rounded-t-2xl sm:rounded-2xl border-t sm:border border-slate-200 max-w-xl w-full max-h-[94dvh] sm:max-h-[90vh] flex flex-col shadow-2xl overflow-hidden">
        <div className="sm:hidden pt-2 pb-0.5 flex justify-center shrink-0">
          <div className="w-10 h-1 rounded-full bg-slate-300" />
        </div>

        <div className="px-4 pt-2 pb-2.5 sm:px-8 sm:pt-6 sm:pb-4 border-b border-slate-100 flex items-start justify-between gap-3 shrink-0 bg-white">
          <div className="min-w-0">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-[#1E3A8A] mb-0.5">
              <Mail className="w-3.5 h-3.5 shrink-0" />
              <span>Contacto por E-mail · Braga</span>
            </div>
            <h3 id="contact-modal-title" className="text-base sm:text-xl font-bold text-slate-900 tracking-tight">
              Pedido de Orçamento ou Contacto
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-11 h-11 -mr-1.5 -mt-1 flex items-center justify-center text-slate-400 hover:text-slate-700 active:bg-slate-100 rounded-xl hover:bg-slate-100 transition-colors shrink-0 cursor-pointer"
            aria-label="Fechar formulário"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="px-4 py-3.5 sm:px-8 sm:py-6 overflow-y-auto overscroll-contain flex-1">
          {submitted ? (
            <div className="text-center py-4 space-y-5">
              <div className="w-14 h-14 bg-emerald-50 border border-emerald-200 rounded-full flex items-center justify-center text-emerald-600 mx-auto">
                <CheckCircle2 className="w-8 h-8" />
              </div>

              <div className="space-y-2">
                <h4 className="text-xl sm:text-2xl font-bold text-slate-900">
                  Pedido Enviado com Sucesso!
                </h4>
                <p className="text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
                  Recebemos o seu contacto. O topógrafo irá analisar a informação e responder diretamente para o seu e-mail:
                </p>
                <p className="text-sm sm:text-base font-bold text-[#1E3A8A] bg-blue-50 py-2 px-4 rounded-xl inline-block break-all">
                  {email}
                </p>
              </div>

              <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl max-w-md mx-auto text-xs text-slate-600 space-y-2 text-left">
                <div className="flex items-center gap-2 text-slate-700 font-semibold">
                  <Clock className="w-4 h-4 text-[#1E3A8A]" />
                  <span>Prazo de resposta</span>
                </div>
                <p>
                  Respondemos com proposta técnica ou esclarecimento no próprio dia ou em menos de 24 horas úteis.
                </p>
                <div className="pt-2 border-t border-slate-200 text-[11px] text-slate-500">
                  Remetido para: <span className="font-semibold text-slate-700">{EMAIL_ADDRESS}</span>
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="w-full sm:w-auto min-h-[48px] px-8 py-3 bg-[#1E3A8A] hover:bg-blue-900 text-white font-bold text-base sm:text-sm rounded-xl transition-colors cursor-pointer"
                >
                  Concluir
                </button>
              </div>
            </div>
          ) : (
            <form
              name="pedido-contacto"
              method="POST"
              data-netlify="true"
              netlify-honeypot="bot-field"
              onSubmit={handleSubmit}
              className="space-y-3 sm:space-y-4"
              noValidate
            >
              <input type="hidden" name="form-name" value="pedido-contacto" />
              <p className="hidden" aria-hidden="true">
                <label>
                  Não preencha este campo:{' '}
                  <input
                    name="bot-field"
                    value={botField}
                    onChange={(e) => setBotField(e.target.value)}
                    tabIndex={-1}
                    autoComplete="off"
                  />
                </label>
              </p>

              {errorMsg && (
                <div
                  role="alert"
                  className="p-3 bg-red-50 border border-red-200 rounded-xl text-xs sm:text-sm font-medium text-red-700 flex items-start gap-2"
                >
                  <AlertCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                  <span>{errorMsg}</span>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                <div>
                  <label htmlFor="modal-name" className="block text-xs font-semibold text-slate-800 mb-1">
                    Nome ou gabinete <span className="text-red-600">*</span>
                  </label>
                  <input
                    ref={nameInputRef}
                    id="modal-name"
                    name="nome"
                    type="text"
                    required
                    autoComplete="name"
                    autoCapitalize="words"
                    enterKeyHint="next"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Ex.: João Silva"
                    className="w-full min-h-[44px] sm:min-h-[48px] rounded-xl border border-slate-300 bg-slate-50/70 px-3.5 py-2.5 sm:px-4 sm:py-3 text-base sm:text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#1E3A8A] focus:bg-white focus:ring-2 focus:ring-[#1E3A8A]/15 focus:outline-none transition-all"
                  />
                </div>

                <div>
                  <label htmlFor="modal-email" className="block text-xs font-semibold text-slate-800 mb-1">
                    E-mail para resposta <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="modal-email"
                    name="email"
                    type="email"
                    inputMode="email"
                    required
                    autoComplete="email"
                    autoCapitalize="none"
                    autoCorrect="off"
                    spellCheck={false}
                    enterKeyHint="next"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="exemplo@gmail.com"
                    className="w-full min-h-[44px] sm:min-h-[48px] rounded-xl border border-slate-300 bg-slate-50/70 px-3.5 py-2.5 sm:px-4 sm:py-3 text-base sm:text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#1E3A8A] focus:bg-white focus:ring-2 focus:ring-[#1E3A8A]/15 focus:outline-none transition-all"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 sm:gap-4">
                <div>
                  <label htmlFor="modal-phone" className="block text-xs font-semibold text-slate-800 mb-1 truncate">
                    Telemóvel <span className="text-slate-400 font-normal">(opcional)</span>
                  </label>
                  <input
                    id="modal-phone"
                    name="telefone"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    enterKeyHint="next"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder={PHONE_NUMBER_DISPLAY}
                    className="w-full min-h-[44px] sm:min-h-[48px] rounded-xl border border-slate-300 bg-slate-50/70 px-3 py-2.5 sm:px-4 sm:py-3 text-base sm:text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#1E3A8A] focus:bg-white focus:ring-2 focus:ring-[#1E3A8A]/15 focus:outline-none transition-all tabular-nums"
                  />
                </div>

                <div>
                  <label htmlFor="modal-location" className="block text-xs font-semibold text-slate-800 mb-1 truncate">
                    Freguesia / Local <span className="text-slate-400 font-normal">(opcional)</span>
                  </label>
                  <input
                    id="modal-location"
                    name="localidade"
                    type="text"
                    autoCapitalize="words"
                    enterKeyHint="next"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="Ex.: Nogueira, Gualtar..."
                    className="w-full min-h-[44px] sm:min-h-[48px] rounded-xl border border-slate-300 bg-slate-50/70 px-3 py-2.5 sm:px-4 sm:py-3 text-base sm:text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#1E3A8A] focus:bg-white focus:ring-2 focus:ring-[#1E3A8A]/15 focus:outline-none transition-all"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="modal-service" className="block text-xs font-semibold text-slate-800 mb-1">
                  Serviço pretendido
                </label>
                <div className="relative">
                  <select
                    id="modal-service"
                    name="servico"
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    className="w-full min-h-[44px] sm:min-h-[48px] appearance-none rounded-xl border border-slate-300 bg-slate-50/70 pl-3.5 pr-9 py-2.5 sm:pl-4 sm:pr-10 sm:py-3 text-sm text-slate-900 focus:border-[#1E3A8A] focus:bg-white focus:ring-2 focus:ring-[#1E3A8A]/15 focus:outline-none transition-all truncate"
                  >
                    {QUICK_QUOTE_SERVICES.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    className="w-4 h-4 text-slate-500 pointer-events-none absolute right-3 top-1/2 -translate-y-1/2"
                    aria-hidden="true"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="modal-message" className="block text-xs font-semibold text-slate-800 mb-1">
                  Detalhes do terreno ou pedido <span className="text-slate-400 font-normal">(opcional)</span>
                </label>
                <textarea
                  id="modal-message"
                  name="notas"
                  rows={2}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Indique a freguesia em Braga, área aproximada ou o tipo de levantamento que precisa..."
                  className="w-full rounded-xl border border-slate-300 bg-slate-50/70 px-3.5 py-2.5 sm:px-4 sm:py-3 text-base sm:text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#1E3A8A] focus:bg-white focus:ring-2 focus:ring-[#1E3A8A]/15 focus:outline-none transition-all resize-y"
                />
              </div>

              <div className="pt-1">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full min-h-[48px] sm:min-h-[52px] py-3 px-6 bg-[#1E3A8A] hover:bg-blue-900 active:scale-[0.99] text-white font-bold text-base sm:text-sm rounded-xl shadow-xs flex items-center justify-center gap-2.5 transition-all disabled:opacity-50 cursor-pointer"
                >
                  <Send className="w-4 h-4 shrink-0" />
                  <span>{isSubmitting ? 'A enviar pedido...' : 'Enviar Pedido por E-mail'}</span>
                </button>
              </div>

              <div className="pt-0.5 text-center text-[11px] text-slate-500">
                Resposta direta para o seu e-mail · <span className="font-semibold text-slate-700">{EMAIL_ADDRESS}</span>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
