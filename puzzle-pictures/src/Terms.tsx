import { useEffect, useRef, useState } from 'react';
import { useLanguage } from './Language';

type Section = { title: string; body: string[] };
type Copy = { heading: string; updated: string; intro: string; close: string; sections: Section[] };

const copy: Record<'pt' | 'en', Copy> = {
  pt: {
    heading: 'Termos e condições',
    updated: 'Última actualização: Dezembro de 2026',
    intro: 'Estes termos aplicam-se às sessões e serviços de fotografia da Puzzle Pictures, marcados através deste site, do WhatsApp ou do Instagram. Ao confirmar uma marcação, aceita estes termos.',
    close: 'Fechar',
    sections: [
      { title: '1. Pedidos e marcações', body: [
        'Enviar um pedido pelo site não reserva a data. A marcação só fica confirmada quando a data, o local, o serviço e o valor forem acordados por escrito com a agência e, quando aplicável, o sinal for pago.',
      ] },
      { title: '2. Orçamento e pagamento', body: [
        'Cada sessão tem um orçamento próprio, com o valor, o sinal e os prazos de pagamento. Salvo acordo em contrário, o valor restante deve ser pago antes da entrega das fotografias.',
        'Deslocações fora da área combinada podem ter custos adicionais, que serão sempre comunicados antes da confirmação.',
      ] },
      { title: '3. Alterações e cancelamentos', body: [
        'Se precisar de mudar ou cancelar uma sessão, avise-nos o mais cedo possível. Tentaremos encontrar uma nova data, conforme a disponibilidade. As condições de devolução do sinal são as indicadas no orçamento.',
        'Se a agência não puder realizar a sessão por motivo de força maior ou doença, propomos uma nova data ou devolvemos os valores pagos pelo serviço não prestado.',
      ] },
      { title: '4. No dia da sessão', body: [
        'Pedimos pontualidade. Atrasos do cliente podem reduzir o tempo da sessão. Quando a sessão decorre num local privado, cabe ao cliente obter a autorização necessária.',
      ] },
      { title: '5. Entrega das fotografias', body: [
        'As fotografias são entregues em formato digital, dentro do prazo indicado no orçamento. A selecção e a edição seguem o estilo da Puzzle Pictures. Os ficheiros originais sem edição não são entregues, salvo acordo prévio.',
        'Recomendamos que guarde uma cópia das fotografias assim que as receber.',
      ] },
      { title: '6. Direitos de autor e utilização', body: [
        'Os direitos de autor das fotografias pertencem à Puzzle Pictures. O cliente pode usá-las para fins pessoais. A utilização comercial ou publicitária depende do que for acordado no orçamento.',
        'Pedimos que não altere as fotografias com filtros ou edições e que mencione @puzzlepictures_moz quando as partilhar.',
        'A agência pode mostrar fotografias no portfólio e nas redes sociais. Se preferir que as suas fotografias não sejam publicadas, diga-nos antes ou depois da sessão.',
      ] },
      { title: '7. Dados pessoais', body: [
        'Os dados que partilha connosco (nome, contacto, data, local e detalhes) são usados apenas para responder ao pedido e organizar a sessão. Não vendemos nem partilhamos estes dados com terceiros para fins comerciais.',
        'Os pedidos são enviados através do WhatsApp, que tem a sua própria política de privacidade. Pode pedir a correcção ou a eliminação dos seus dados a qualquer momento.',
      ] },
      { title: '8. Responsabilidade', body: [
        'A responsabilidade da agência por qualquer serviço está limitada ao valor pago por esse serviço.',
      ] },
      { title: '9. Lei aplicável e contacto', body: [
        'Estes termos regem-se pela lei da República de Moçambique. Para qualquer questão, contacte-nos pelo WhatsApp ou pelo Instagram @puzzlepictures_moz.',
      ] },
    ],
  },
  en: {
    heading: 'Terms and conditions',
    updated: 'Last updated: December 2026',
    intro: 'These terms apply to Puzzle Pictures photography sessions and services booked through this website, WhatsApp or Instagram. By confirming a booking, you accept these terms.',
    close: 'Close',
    sections: [
      { title: '1. Requests and bookings', body: [
        'Sending a request through the website does not reserve the date. A booking is only confirmed once the date, location, service and price have been agreed in writing with the agency and, where applicable, the deposit has been paid.',
      ] },
      { title: '2. Quotes and payment', body: [
        'Each session has its own quote, setting out the price, the deposit and the payment deadlines. Unless otherwise agreed, the balance must be paid before the photos are delivered.',
        'Travel outside the agreed area may involve extra costs, which will always be shared before the booking is confirmed.',
      ] },
      { title: '3. Changes and cancellations', body: [
        'If you need to change or cancel a session, please tell us as early as possible. We will try to find a new date, subject to availability. Deposit refund conditions are those set out in the quote.',
        'If the agency cannot carry out the session because of illness or circumstances beyond its control, we will offer a new date or refund the amounts paid for the service not provided.',
      ] },
      { title: '4. On the day', body: [
        'Please be on time. Late arrival may shorten the session. When a session takes place at a private location, the client is responsible for obtaining any permission needed.',
      ] },
      { title: '5. Photo delivery', body: [
        'Photos are delivered digitally within the timeframe stated in the quote. Selection and editing follow the Puzzle Pictures style. Unedited original files are not delivered unless agreed in advance.',
        'We recommend saving a copy of your photos as soon as you receive them.',
      ] },
      { title: '6. Copyright and use', body: [
        'Copyright in the photos belongs to Puzzle Pictures. Clients may use them for personal purposes. Commercial or advertising use depends on what is agreed in the quote.',
        'Please do not alter the photos with filters or edits, and credit @puzzlepictures_moz when sharing them.',
        'The agency may show photos in its portfolio and on social media. If you would rather your photos were not published, let us know before or after the session.',
      ] },
      { title: '7. Personal data', body: [
        'The details you share with us (name, contact, date, location and notes) are used only to answer your request and organise the session. We do not sell or share this data with third parties for commercial purposes.',
        'Requests are sent through WhatsApp, which has its own privacy policy. You can ask us to correct or delete your data at any time.',
      ] },
      { title: '8. Liability', body: [
        'The agency’s liability for any service is limited to the amount paid for that service.',
      ] },
      { title: '9. Governing law and contact', body: [
        'These terms are governed by the laws of the Republic of Mozambique. For any questions, contact us on WhatsApp or on Instagram at @puzzlepictures_moz.',
      ] },
    ],
  },
};

export const termsHash = '#termos';

export default function Terms() {
  const { language } = useLanguage();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(() => window.location.hash === termsHash);
  const text = copy[language];

  useEffect(() => {
    const sync = () => setOpen(window.location.hash === termsHash);
    window.addEventListener('hashchange', sync);
    return () => window.removeEventListener('hashchange', sync);
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) { dialog.showModal(); dialog.scrollTop = 0; }
    else if (!open && dialog.open) dialog.close();
  }, [open]);

  const close = () => {
    setOpen(false);
    if (window.location.hash === termsHash) history.replaceState(null, '', window.location.pathname + window.location.search);
  };

  return <dialog className="terms" ref={dialogRef} aria-labelledby="terms-title" onClose={close}>
    <div className="terms-inner">
      <div className="terms-top">
        <span>puzzle pictures</span>
        <button className="terms-close" type="button" onClick={close}>{text.close}</button>
      </div>
      <h2 id="terms-title">{text.heading}</h2>
      <p className="terms-updated">{text.updated}</p>
      <p className="terms-intro">{text.intro}</p>
      {text.sections.map(section => <section key={section.title}>
        <h3>{section.title}</h3>
        {section.body.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
      </section>)}
    </div>
  </dialog>;
}
