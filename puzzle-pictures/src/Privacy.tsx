import { useEffect, useState } from 'react';

const measurementId = import.meta.env.VITE_GA_MEASUREMENT_ID ?? '';
const configured = /^G-[A-Z0-9]+$/.test(measurementId);
const preferenceKey = 'puzzle-analytics-v1';
type Choice = 'accepted' | 'rejected' | null;
let started = false;
const analyticsWindow = window as unknown as Record<string, unknown>;

function readChoice(): Choice {
  try {
    const saved = JSON.parse(localStorage.getItem(preferenceKey) ?? 'null');
    return saved && saved.expires > Date.now() && ['accepted', 'rejected'].includes(saved.choice) ? saved.choice : null;
  } catch { return null; }
}

function startAnalytics() {
  if (!configured) return;
  analyticsWindow[`ga-disable-${measurementId}`] = false;
  if (started) {
    (analyticsWindow.gtag as (...args: unknown[]) => void)('consent', 'update', { analytics_storage: 'granted' });
    return;
  }
  started = true;
  const queue = (analyticsWindow.dataLayer ??= []) as unknown[];
  // Preserve the argument format expected by Google's tag.
  function gtag(..._args: unknown[]) { queue.push(arguments); }
  analyticsWindow.gtag = gtag;
  gtag('consent', 'default', { analytics_storage: 'granted', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' });
  gtag('js', new Date());
  gtag('config', measurementId, {
    send_page_view: false,
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
    cookie_expires: 60 * 60 * 24 * 180,
    cookie_update: false,
  });
  // Exclude URL queries, hashes, referrers and booking fields from our pageview.
  gtag('event', 'page_view', {
    page_location: window.location.origin + window.location.pathname,
    page_referrer: '',
    page_title: 'Puzzle Pictures',
  });
  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;
  document.head.appendChild(script);
}

function stopAnalytics() {
  analyticsWindow[`ga-disable-${measurementId}`] = true;
  const gtag = analyticsWindow.gtag as ((...args: unknown[]) => void) | undefined;
  gtag?.('consent', 'update', { analytics_storage: 'denied' });
  const hostname = window.location.hostname.split('.');
  for (const cookie of document.cookie.split(';')) {
    const name = cookie.split('=')[0].trim();
    if (name !== '_ga' && !name.startsWith('_ga_')) continue;
    document.cookie = `${name}=; Max-Age=0; path=/`;
    for (let i = 0; i < hostname.length; i++) {
      document.cookie = `${name}=; Max-Age=0; path=/; domain=${hostname.slice(i).join('.')}`;
    }
  }
}

export default function Privacy() {
  const [choice, setChoice] = useState<Choice>(readChoice);
  const [settings, setSettings] = useState(false);
  useEffect(() => {
    if (choice === 'accepted') startAnalytics();
    const sync = () => {
      const next = readChoice();
      if (next !== 'accepted') stopAnalytics();
      setChoice(next);
    };
    window.addEventListener('storage', sync);
    return () => window.removeEventListener('storage', sync);
  }, [choice]);

  function choose(next: Exclude<Choice, null>) {
    try { localStorage.setItem(preferenceKey, JSON.stringify({ choice: next, expires: Date.now() + 180 * 86400000 })); } catch { /* Keep the choice for this visit if storage is unavailable. */ }
    if (next === 'rejected') stopAnalytics();
    else analyticsWindow[`ga-disable-${measurementId}`] = false;
    setChoice(next);
    setSettings(false);
  }

  return <section className="privacy section" id="privacidade" aria-labelledby="privacy-title">
    <h2 id="privacy-title">Privacidade e condições de utilização</h2>
    <details>
      <summary>Como tratamos os seus dados</summary>
      <p>A Puzzle Pictures usa os dados que envia para responder a pedidos de fotografia. O formulário prepara a mensagem no seu navegador; os dados são enviados ao WhatsApp apenas quando abre a conversa e envia a mensagem. Não envie informações sensíveis nos detalhes.</p>
      <p>{configured ? 'Com a sua autorização, usamos Google Analytics para compreender as visitas e melhorar o site.' : 'A medição de visitas está preparada, mas ainda não está activa neste site.'} Quando activa e autorizada, a ferramenta pode tratar identificadores de cookies, visitas, dados do navegador e dispositivo e localização aproximada. A ligação ao serviço também transmite o endereço IP ao Google. Não enviamos os campos do formulário nos nossos eventos de análise.</p>
      <p>Os cookies de análise são configurados para durar até 180 dias. Guardamos a sua preferência neste navegador por 180 dias. Pode recusar ou retirar a autorização em qualquer momento; isso impede novas medições, mas não apaga dados já recebidos pelo Google. A conservação dos dados de análise depende das definições da conta Google Analytics.</p>
      <p>Google, WhatsApp e Instagram tratam dados segundo as suas próprias políticas e podem processá-los fora de Moçambique. O alojamento e o serviço de fontes Google Fonts também podem receber dados técnicos de ligação, independentemente da análise opcional.</p>
      <p>Consulte a <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">política do Google</a> e a <a href="https://www.whatsapp.com/legal/privacy-policy" target="_blank" rel="noopener noreferrer">política do WhatsApp</a>. Para questões sobre privacidade ou pedidos relativos aos seus dados, contacte a Puzzle Pictures pelo <a href="https://wa.me/258849150556" target="_blank" rel="noopener noreferrer">+258 84 915 0556</a>.</p>
    </details>
    <details><summary>Condições de marcação</summary><p>O envio de um pedido não confirma uma reserva. A disponibilidade, o preço e as condições da sessão são combinados directamente com a agência antes da confirmação.</p></details>
    <button className="privacy-settings" onClick={() => setSettings(true)}>Preferências de privacidade</button>
    {(settings || (configured && choice === null)) && <aside className="privacy-banner" aria-labelledby="analytics-title">
      <h3 id="analytics-title">Análise de visitas</h3>
      <p>{configured ? 'Podemos usar cookies do Google Analytics para compreender as visitas. Só activamos a análise se aceitar. Pode continuar a usar o site se recusar.' : 'A análise ainda não está configurada. Pode guardar a sua preferência.'} <a href="#privacidade">Ler a política de privacidade</a>.</p>
      <div className="privacy-actions"><button onClick={() => choose('rejected')}>Recusar análise</button><button onClick={() => choose('accepted')}>Aceitar análise</button>{choice !== null && <button onClick={() => setSettings(false)}>Fechar</button>}</div>
      <p className="privacy-choice" role="status">{choice === 'accepted' ? 'Preferência actual: análise aceite.' : choice === 'rejected' ? 'Preferência actual: análise recusada.' : 'Nenhuma análise foi autorizada.'}</p>
    </aside>}
  </section>;
}
