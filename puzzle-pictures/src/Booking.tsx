import { useLanguage } from './Language';
import { termsHash } from './Terms';
import { useRef, useState } from 'react';
import type { FormEvent } from 'react';

const whatsappNumber = '258849150556';
const whatsappUrl = `https://wa.me/${whatsappNumber}`;
const services = ['Retrato individual', 'Moda e editorial', 'Lifestyle e marcas', 'Casamento', 'Outro'];
const peopleRanges = ['1 pessoa', '2 pessoas', '3 a 5 pessoas', '6 a 10 pessoas', '11 a 30 pessoas', '31 a 50 pessoas', '51 a 100 pessoas', '101 a 200 pessoas', 'Mais de 200 pessoas'];

interface BookingRequest {
  name: string;
  service: string;
  date: string;
  location: string;
  people: string;
  notes: string;
}

function localDate() {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
}

function formatDate(date: string, language: 'pt' | 'en') {
  return new Intl.DateTimeFormat(language === 'pt' ? 'pt-MZ' : 'en-GB', { dateStyle: 'long' }).format(new Date(`${date}T12:00:00`));
}

function WhatsAppIcon() {
  return <svg viewBox="0 0 24 24" width="23" height="23" aria-hidden="true"><path d="M20.5 11.7a8.5 8.5 0 0 1-12.6 7.5L3 20.5l1.3-4.8a8.5 8.5 0 1 1 16.2-4Z" fill="none" stroke="currentColor" strokeWidth="1.6" /><path d="M8.2 7.5c-.4 0-.9.7-.9 1.5 0 2.6 3.8 6.2 6.4 6.2.9 0 1.6-.6 1.6-1.1l-2-1.2-.9.8a7.3 7.3 0 0 1-3.1-3l.7-.9-1-2.3Z" fill="currentColor" /></svg>;
}

export default function Booking() {
  const { t, language } = useLanguage();
  const [request, setRequest] = useState<BookingRequest | null>(null);
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState(false);
  const [dateError, setDateError] = useState('');
  const resultRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const [today, setToday] = useState(localDate);

  const message = request ? [
    t('Olá, Puzzle Pictures. Gostaria de consultar disponibilidade para uma sessão.'),
    '',
    `${t("Nome")}: ${request.name}`,
    `${t("Serviço")}: ${t(request.service)}`,
    `${t('Data pretendida')}: ${formatDate(request.date, language)}`,
    `${t("Local")}: ${request.location}`,
    ...(request.people ? [`${t("Número de pessoas")}: ${t(request.people)}`] : []),
    ...(request.notes ? [`${t("Detalhes")}: ${request.notes}`] : []),
  ].join('\n') : '';

  function prepareRequest(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const values = new FormData(event.currentTarget);
    const next = {
      name: String(values.get('name') ?? '').trim(),
      service: String(values.get('service') ?? ''),
      date: String(values.get('date') ?? ''),
      location: String(values.get('location') ?? '').trim(),
      people: peopleRanges.includes(String(values.get('people'))) ? String(values.get('people')) : '',
      notes: String(values.get('notes') ?? '').trim(),
    };
    const currentDate = localDate();
    setToday(currentDate);
    if (!next.name || !next.location) return;
    if (next.date < currentDate) { setDateError('Escolha uma data a partir de hoje.'); return; }
    setDateError('');
    setCopied(false);
    setCopyError(false);
    setRequest(next);
    requestAnimationFrame(() => resultRef.current?.focus());
  }

  async function copyRequest() {
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
      setCopyError(false);
    } catch { setCopyError(true); }
  }

  return <section className="contact section booking" id="contacto" aria-labelledby="contact-title">
    <div className="booking-intro">
      <h2 id="contact-title">{t("Marcar uma sessão")}</h2>
      <p>{t("Escolha o serviço e indique a data e o local. Pode rever o pedido antes de o enviar ao fotógrafo pelo WhatsApp.")}</p>
      <p className="booking-note">{t("A marcação fica confirmada depois de combinar a disponibilidade e o orçamento com a agência.")}</p>
      <ol className="booking-steps"><li><strong>{t("Conte-nos a sua ideia")}</strong><span>{t("Escolha o serviço, a data e o local.")}</span></li><li><strong>{t("Reveja o pedido")}</strong><span>{t("Confirme os detalhes antes de enviar.")}</span></li><li><strong>{t("Combine pelo WhatsApp")}</strong><span>{t("Falamos sobre disponibilidade e orçamento.")}</span></li></ol>
      <a className="whatsapp-contact" href={whatsappUrl} target="_blank" rel="noopener noreferrer"><WhatsAppIcon /><span>{t("Falar com o fotógrafo")}<small>+258 84 915 0556</small></span></a>
      <a className="booking-instagram" href="https://www.instagram.com/puzzlepictures_moz/" target="_blank" rel="noopener noreferrer" aria-label={t("Instagram da Puzzle Pictures")}><svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" strokeWidth="1.7" /><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="1.7" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" /></svg><span>{t("@puzzlepictures_moz")}</span></a>
    </div>
    <div className="booking-content">
      <form className="booking-form" ref={formRef} onSubmit={prepareRequest} onChange={() => { setRequest(null); setCopied(false); setDateError(''); }}>
        <p className="form-note">{t("Todos os campos são obrigatórios, excepto o número de pessoas e os detalhes.")}</p>
        <label className="field field-wide">{t("Nome")}<input name="name" autoComplete="name" required minLength={2} maxLength={100} placeholder={t("O seu nome")} pattern=".*\S.*" /></label>
        <div className="field"><label htmlFor="booking-service">{t("Serviço")}</label><select id="booking-service" name="service" required defaultValue=""><option value="" disabled>{t("Escolha o serviço")}</option>{services.map(service => <option key={service} value={service}>{t(service)}</option>)}</select></div>
        <label className="field">{t("Data pretendida")}<input name="date" type="date" required min={today} onFocus={() => setToday(localDate())} aria-describedby={dateError ? 'date-error' : undefined} aria-invalid={dateError ? true : undefined} /></label>
        {dateError && <p className="field-error field-wide" id="date-error" role="alert">{t(dateError)}</p>}
        <label className="field field-wide">{t("Local")}<input name="location" autoComplete="address-level2" required maxLength={160} pattern=".*\S.*" placeholder={t("Cidade, estúdio ou local do evento")} /></label>
        <div className="field field-wide"><label htmlFor="booking-people">{t("Número de pessoas")}</label><span className="optional" id="booking-people-hint">{t("Opcional. Uma estimativa é suficiente.")}</span><select id="booking-people" name="people" defaultValue="" aria-describedby="booking-people-hint"><option value="">{t("Ainda não sei")}</option>{peopleRanges.map(range => <option key={range} value={range}>{t(range)}</option>)}</select></div>
        <label className="field field-wide">{t("Detalhes")}<span className="optional">{t("Opcional")}</span><textarea name="notes" rows={3} maxLength={1500} placeholder={t("Referências, ideias ou outras informações")} /></label>
        <button className="button primary field-wide" type="submit">{t("Rever pedido")}</button>
        <p className="form-note">{t("Este passo ainda não envia o pedido nem reserva a data.")} {t("Ao marcar, aceita os")} <a className="terms-link" href={termsHash}>{t("termos e condições")}</a>.</p>
      </form>
      {request && <div className="booking-result" ref={resultRef} tabIndex={-1} aria-labelledby="booking-result-title">
        <h3 id="booking-result-title">{t("O seu pedido")}</h3>
        <button className="edit-request" type="button" onClick={() => { setRequest(null); formRef.current?.querySelector('input')?.focus(); }}>{t("Editar os detalhes")}</button>
        <dl><div><dt>{t("Nome")}</dt><dd>{request.name}</dd></div><div><dt>{t("Serviço")}</dt><dd>{t(request.service)}</dd></div><div><dt>{t("Data pretendida")}</dt><dd>{formatDate(request.date, language)}</dd></div><div><dt>{t("Local")}</dt><dd>{request.location}</dd></div>{request.people && <div><dt>{t("Número de pessoas")}</dt><dd>{t(request.people)}</dd></div>}{request.notes && <div><dt>{t("Detalhes")}</dt><dd>{request.notes}</dd></div>}</dl>
        <p>{t("O WhatsApp abre com os dados preenchidos. Envie a mensagem para consultar disponibilidade.")}</p>
        <div className="booking-actions"><a className="button primary" href={`${whatsappUrl}?text=${encodeURIComponent(message)}`} target="_blank" rel="noopener noreferrer"><WhatsAppIcon />{t("Continuar no WhatsApp")}</a><button className="copy-request" type="button" onClick={copyRequest}>{copied ? t('Pedido copiado') : t('Copiar pedido')}</button></div>
        <p className="copy-status" role="status">{copyError ? t('Não foi possível copiar. Pode enviar o pedido pelo botão do WhatsApp.') : copied ? t('Pode colar o pedido numa conversa.') : ''}</p>
      </div>}
    </div>
  </section>;
}
