import React, { useState } from 'react';
import {
  Phone,
  MessageSquare,
  Mail,
  Send,
  CheckCircle2,
  Clock,
  ChevronDown,
  AlertCircle,
  MapPin,
} from 'lucide-react';
import {
  PHONE_NUMBER_DISPLAY,
  EMAIL_ADDRESS,
  FULL_ADDRESS,
  GBP_URL,
  OPENING_HOURS_LABEL,
  QUICK_QUOTE_SERVICES,
  buildTelLink,
  buildWhatsAppLink,
} from '../data/bragaContent.ts';
import { validateContactFields, submitNetlifyContactForm } from '../utils/contactForm.ts';

export const DirectContactSection: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [location, setLocation] = useState('');
  const [service, setService] = useState<string>(QUICK_QUOTE_SERVICES[0]);
  const [notes, setNotes] = useState('');
  const [botField, setBotField] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError('');

    if (botField) return;

    const fields = { name, email, phone, location, service, notes, botField };
    const validationError = validateContactFields(fields);
    if (validationError) {
      setError(validationError);
      return;
    }

    setIsSubmitting(true);
    try {
      await submitNetlifyContactForm(fields);
      setSubmitted(true);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : `Não foi possível enviar automaticamente. Por favor, ligue para ${PHONE_NUMBER_DISPLAY} ou envie e-mail para ${EMAIL_ADDRESS}.`
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="contacto"
      className="py-16 lg:py-20 bg-slate-50 bg-survey-grid border-b border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-5 xl:col-span-6 space-y-6">
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold text-[#B45309] tracking-wide mb-2">
                <span className="font-mono tabular-nums">06.</span>
                <span>Contacto Direto · Braga</span>
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0F2942] tracking-tight text-balance">
                Peça o seu orçamento ou agende uma medição em Braga
              </h2>
              <p className="mt-2.5 text-sm sm:text-base text-slate-600 leading-relaxed">
                Fale diretamente com o topógrafo por telefone ou WhatsApp. Se já tiver a localização do terreno em Braga ou a caderneta predial, envie-nos para analisarmos no próprio dia.
              </p>
            </div>

            <div className="space-y-3">
              <a
                href={buildTelLink()}
                className="flex items-center justify-between p-4 sm:p-5 rounded-xl bg-white border border-slate-200 hover:border-[#0F2942] active:bg-slate-50 transition-colors duration-150 group"
              >
                <div className="flex items-center gap-3.5 sm:gap-4 min-w-0">
                  <div className="w-11 h-11 rounded-lg bg-[#0F2942] text-white flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs font-medium text-slate-500">
                      Telefone Direto (Braga)
                    </div>
                    <div className="font-mono text-lg sm:text-xl font-bold text-[#0F2942] mt-0.5 tabular-nums truncate">
                      {PHONE_NUMBER_DISPLAY}
                    </div>
                  </div>
                </div>
                <span className="inline-flex px-3.5 py-2 rounded-lg bg-slate-100 text-slate-800 font-semibold text-xs group-hover:bg-[#0F2942] group-hover:text-white transition-colors duration-150 shrink-0">
                  Ligar
                </span>
              </a>

              <a
                href={buildWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-4 sm:p-5 rounded-xl bg-white border border-slate-200 hover:border-[#15803D] active:bg-slate-50 transition-colors duration-150 group"
              >
                <div className="flex items-center gap-3.5 sm:gap-4 min-w-0">
                  <div className="w-11 h-11 rounded-lg bg-[#15803D] text-white flex items-center justify-center shrink-0">
                    <MessageSquare className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs font-medium text-slate-500">
                      WhatsApp Direto
                    </div>
                    <div className="font-mono text-lg sm:text-xl font-bold text-[#0F2942] mt-0.5 tabular-nums truncate">
                      {PHONE_NUMBER_DISPLAY}
                    </div>
                  </div>
                </div>
                <span className="inline-flex px-3.5 py-2 rounded-lg bg-slate-100 text-slate-800 font-semibold text-xs group-hover:bg-[#15803D] group-hover:text-white transition-colors duration-150 shrink-0">
                  Conversar
                </span>
              </a>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                <a
                  href={GBP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-4 rounded-xl bg-white border border-slate-200 hover:border-[#0F2942] transition-colors duration-150 min-w-0"
                >
                  <MapPin className="w-4 h-4 text-[#B45309] shrink-0" />
                  <div className="min-w-0">
                    <div className="text-[11px] text-slate-500">Localização (Google Maps)</div>
                    <div className="text-xs sm:text-sm font-semibold text-[#0F2942] truncate">
                      {FULL_ADDRESS}
                    </div>
                  </div>
                </a>

                <div className="flex items-center gap-3 p-4 rounded-xl bg-white border border-slate-200">
                  <Clock className="w-4 h-4 text-[#B45309] shrink-0" />
                  <div>
                    <div className="text-[11px] text-slate-500">Disponibilidade</div>
                    <div className="text-xs sm:text-sm font-semibold text-[#0F2942]">
                      {OPENING_HOURS_LABEL}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div id="formulario-contacto" className="lg:col-span-7 xl:col-span-6 scroll-mt-16">
            <div className="bg-white rounded-xl border border-slate-200 p-5 sm:p-8">
              <div className="mb-5 pb-4 border-b border-slate-100">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#B45309] mb-1">
                  <Mail className="w-3.5 h-3.5 shrink-0" />
                  <span>Pedido por E-mail</span>
                  <span aria-hidden="true" className="text-slate-400">·</span>
                  <span className="text-slate-500 font-medium">Braga</span>
                </div>
                <h3 className="font-display text-lg sm:text-xl font-bold text-[#0F2942] tracking-tight">
                  Pedir Orçamento ou Contacto Técnico
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
                  Deixe os seus dados e respondemos diretamente para o seu e-mail no próprio dia.
                </p>
              </div>

              {submitted ? (
                <div className="rounded-lg bg-emerald-50/70 border border-emerald-200 p-6 text-center space-y-4">
                  <div className="w-12 h-12 rounded-full bg-[#15803D] text-white flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <h4 className="font-display text-lg font-bold text-[#0F2942]">
                    Pedido Enviado com Sucesso!
                  </h4>
                  <p className="text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
                    Obrigado, <strong>{name}</strong>. Recebemos o seu pedido de{' '}
                    <strong>{service}</strong> e responderemos brevemente para{' '}
                    <strong className="text-[#0F2942] break-all">{email}</strong>.
                  </p>
                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="w-full sm:w-auto min-h-[44px] px-5 py-2.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 font-semibold text-sm transition-colors cursor-pointer"
                    >
                      Enviar Outra Mensagem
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
                  className="space-y-4"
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

                  {error && (
                    <div
                      role="alert"
                      className="p-3 rounded-lg bg-red-50 border border-red-200 text-red-700 text-xs sm:text-sm font-medium flex items-start gap-2"
                    >
                      <AlertCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                      <span>{error}</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="cb-name" className="block text-xs font-semibold text-slate-800 mb-1.5">
                        Nome ou gabinete <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="cb-name"
                        name="nome"
                        type="text"
                        required
                        autoComplete="name"
                        autoCapitalize="words"
                        enterKeyHint="next"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Ex.: João Silva"
                        className="w-full min-h-[44px] rounded-lg border border-slate-300 bg-slate-50/60 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0F2942] focus:bg-white focus:ring-2 focus:ring-[#0F2942]/15 focus:outline-none transition-colors"
                      />
                    </div>

                    <div>
                      <label htmlFor="cb-email" className="block text-xs font-semibold text-slate-800 mb-1.5">
                        E-mail para resposta <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="cb-email"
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
                        className="w-full min-h-[44px] rounded-lg border border-slate-300 bg-slate-50/60 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0F2942] focus:bg-white focus:ring-2 focus:ring-[#0F2942]/15 focus:outline-none transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="cb-phone" className="block text-xs font-semibold text-slate-800 mb-1.5 truncate">
                        Telemóvel <span className="text-slate-400 font-normal">(opcional)</span>
                      </label>
                      <input
                        id="cb-phone"
                        name="telefone"
                        type="tel"
                        inputMode="tel"
                        autoComplete="tel"
                        enterKeyHint="next"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder={PHONE_NUMBER_DISPLAY}
                        className="w-full min-h-[44px] rounded-lg border border-slate-300 bg-slate-50/60 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0F2942] focus:bg-white focus:ring-2 focus:ring-[#0F2942]/15 focus:outline-none transition-colors font-mono tabular-nums"
                      />
                    </div>

                    <div>
                      <label htmlFor="cb-location" className="block text-xs font-semibold text-slate-800 mb-1.5 truncate">
                        Freguesia em Braga <span className="text-slate-400 font-normal">(opcional)</span>
                      </label>
                      <input
                        id="cb-location"
                        name="localidade"
                        type="text"
                        autoCapitalize="words"
                        enterKeyHint="next"
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
                        placeholder="Ex.: Gualtar, Nogueira..."
                        className="w-full min-h-[44px] rounded-lg border border-slate-300 bg-slate-50/60 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0F2942] focus:bg-white focus:ring-2 focus:ring-[#0F2942]/15 focus:outline-none transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="cb-service" className="block text-xs font-semibold text-slate-800 mb-1.5">
                      Serviço pretendido
                    </label>
                    <div className="relative">
                      <select
                        id="cb-service"
                        name="servico"
                        value={service}
                        onChange={(e) => setService(e.target.value)}
                        className="w-full min-h-[44px] appearance-none rounded-lg border border-slate-300 bg-slate-50/60 pl-3.5 pr-9 py-2.5 text-sm text-slate-900 focus:border-[#0F2942] focus:bg-white focus:ring-2 focus:ring-[#0F2942]/15 focus:outline-none transition-colors truncate"
                      >
                        {QUICK_QUOTE_SERVICES.map((srv) => (
                          <option key={srv} value={srv}>
                            {srv}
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
                    <label htmlFor="cb-notes" className="block text-xs font-semibold text-slate-800 mb-1.5">
                      Detalhes do terreno ou notas <span className="text-slate-400 font-normal">(opcional)</span>
                    </label>
                    <textarea
                      id="cb-notes"
                      name="notas"
                      rows={2}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Ex.: freguesia, área aproximada, artigo matricial ou dúvida..."
                      className="w-full rounded-lg border border-slate-300 bg-slate-50/60 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0F2942] focus:bg-white focus:ring-2 focus:ring-[#0F2942]/15 focus:outline-none transition-colors resize-y"
                    />
                  </div>

                  <div className="pt-1">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full min-h-[48px] flex items-center justify-center gap-2.5 py-3 px-6 rounded-lg bg-[#0F2942] hover:bg-[#163A5C] active:scale-[0.99] disabled:opacity-60 text-white font-semibold text-sm transition-all cursor-pointer"
                    >
                      <Send className="w-4 h-4 shrink-0" />
                      <span>{isSubmitting ? 'A enviar pedido...' : 'Enviar Pedido por E-mail'}</span>
                    </button>
                  </div>

                  <div className="pt-0.5 text-center text-[11px] text-slate-500">
                    Resposta direta para o seu e-mail ·{' '}
                    <span className="font-semibold text-slate-700">{EMAIL_ADDRESS}</span>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
