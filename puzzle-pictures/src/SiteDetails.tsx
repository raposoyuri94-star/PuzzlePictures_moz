import Booking from './Booking';
import Photographer from './Photographer';

export default function SiteDetails() {
  return (<>
    <section className="about section" id="sobre" aria-labelledby="about-title"><h2 id="about-title">Puzzle Pictures</h2><div className="about-copy"><p>Agência de fotografia em Moçambique. Retratos individuais, editoriais de moda e fotografia de casamento.</p><p>Para marcar uma sessão, envie-nos uma mensagem com o tipo de trabalho, a data e o local.</p></div></section>
    <section className="services section" id="servicos" aria-labelledby="services-title"><div className="section-heading"><h2 id="services-title">Serviços</h2></div><div className="service-layout"><div className="service-list"><details open><summary><span>Retratos e editorial</span><svg className="details-icon" viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="m6 9 6 6 6-6" fill="none" stroke="currentColor" strokeWidth="1.5"/></svg></summary><p>Sessões individuais em estúdio ou no exterior. Conversamos sobre a roupa, a localização e as fotografias de que precisa.</p><a href="#contacto">Consultar disponibilidade</a></details><details><summary><span>Lifestyle e marcas</span><svg className="details-icon" viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="m6 9 6 6 6-6" fill="none" stroke="currentColor" strokeWidth="1.5"/></svg></summary><p>Fotografia para marcas, produtos e editoriais. Envie o briefing e as referências para definirmos a sessão.</p><a href="#contacto">Pedir orçamento</a></details><details><summary><span>Casamentos e momentos</span><svg className="details-icon" viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="m6 9 6 6 6-6" fill="none" stroke="currentColor" strokeWidth="1.5"/></svg></summary><p>Fotografia dos preparativos, da cerimónia e da celebração. Envie a data e o local para consultar disponibilidade.</p><a href="#contacto">Consultar disponibilidade</a></details></div></div></section>
    <Photographer />
    <Booking />
    <section className="faq section" aria-labelledby="faq-title">
      <div><h2 id="faq-title">Antes da sessão</h2><p>Algumas respostas para preparar o seu pedido.</p></div>
      <div className="faq-list">
        <details><summary>Como confirmo uma marcação?</summary><p>Preencha o pedido e envie a mensagem pelo WhatsApp. A sessão fica confirmada depois de combinar a disponibilidade e o orçamento com a agência.</p></details>
        <details><summary>As sessões são só em estúdio?</summary><p>Fazemos sessões em estúdio e no exterior. Indique a cidade e o local pretendido no pedido para combinarmos os detalhes.</p></details>
        <details><summary>Como posso pedir um orçamento?</summary><p>Escolha o serviço e indique a data e o local. Nos detalhes, pode acrescentar o número de pessoas e as suas referências. A agência combina consigo o orçamento pelo WhatsApp.</p></details>
      </div>
    </section>
  </>);
}

export function Footer() {
  return (<footer><a className="footer-brand" href="#">puzzle pictures</a><p>Fotografia.<br />Moçambique.</p><a href="https://www.instagram.com/puzzlepictures_moz/" target="_blank" rel="noopener noreferrer">Instagram</a><span>© <span id="year">{new Date().getFullYear()}</span> Puzzle Pictures</span><a className="back-top" href="#">Voltar ao início</a><span className="site-credit">Made by NexzoAgency</span></footer>
  );
}
