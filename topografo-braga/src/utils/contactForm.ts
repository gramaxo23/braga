import { EMAIL_ADDRESS, PHONE_NUMBER_DISPLAY, isValidPortuguesePhone } from '../data/bragaContent.ts';

export interface ContactSubmissionFields {
  name: string;
  email: string;
  phone: string;
  location: string;
  service: string;
  notes: string;
  botField: string;
}

export function validateContactFields(fields: ContactSubmissionFields): string | null {
  if (!fields.name.trim()) {
    return 'Por favor, indique o seu nome ou gabinete.';
  }

  const email = fields.email.trim();
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return 'Por favor, indique um endereço de e-mail válido para podermos responder.';
  }

  if (fields.phone.trim() && !isValidPortuguesePhone(fields.phone)) {
    return 'O número de telefone indicado não é válido (deve conter 9 dígitos).';
  }

  return null;
}

export async function submitNetlifyContactForm(fields: ContactSubmissionFields): Promise<void> {
  if (fields.botField) {
    return;
  }

  const payload = new URLSearchParams({
    'form-name': 'pedido-contacto',
    'bot-field': fields.botField,
    nome: fields.name.trim(),
    email: fields.email.trim(),
    telefone: fields.phone.trim(),
    servico: fields.service,
    localidade: fields.location.trim() || 'Braga',
    notas: fields.notes.trim(),
  }).toString();

  const isProductionNetlify =
    typeof window !== 'undefined' &&
    (window.location.hostname.includes('netlify') ||
      window.location.hostname === 'topografobraga.pt' ||
      window.location.hostname.endsWith('.topografobraga.pt'));

  try {
    const response = await fetch('/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: payload,
    });

    if (!response.ok && isProductionNetlify) {
      throw new Error('Erro ao submeter o formulário.');
    }
  } catch (err) {
    if (isProductionNetlify) {
      throw new Error(
        `Não foi possível enviar automaticamente. Por favor, ligue para ${PHONE_NUMBER_DISPLAY} ou envie e-mail para ${EMAIL_ADDRESS}.`
      );
    }
    void err;
  }
}
