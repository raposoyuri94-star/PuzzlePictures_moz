import { useLanguage } from './Language';
import Booking from './Booking';
import Photographer from './Photographer';
import Terms, { termsHash } from './Terms';

export default function SiteDetails() {
  const { t } = useLanguage();
  return (<>
    <section className="about section" id="sobre" aria-labelledby="about-title"><h2 id="about-title">Puzzle Pictures</h2><div className="about-copy"><p>{t("Agência de fotografia em Moçambique. Retratos individuais, editoriais de moda e fotografia de casamento.")}</p><p>{t("Para marcar uma sessão, envie-nos uma mensagem com o tipo de trabalho, a data e o local.")}</p></div></section>
    <section className="services section" id="servicos" aria-labelledby="services-title"><div className="section-heading"><h2 id="services-title">{t("Serviços")}</h2></div><div className="service-layout"><div className="service-list"><details open><summary><span>{t("Retratos e editorial")}</span><svg className="details-icon" viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="m6 9 6 6 6-6" fill="none" stroke="currentColor" strokeWidth="1.5"/></svg></summary><p>{t("Sessões individuais em estúdio ou no exterior. Conversamos sobre a roupa, a localização e as fotografias de que precisa.")}</p><a href="#contacto">{t("Consultar disponibilidade")}</a></details><details><summary><span>{t("Lifestyle e marcas")}</span><svg className="details-icon" viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="m6 9 6 6 6-6" fill="none" stroke="currentColor" strokeWidth="1.5"/></svg></summary><p>{t("Fotografia para marcas, produtos e editoriais. Envie o briefing e as referências para definirmos a sessão.")}</p><a href="#contacto">{t("Pedir orçamento")}</a></details><details><summary><span>{t("Casamentos e momentos")}</span><svg className="details-icon" viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="m6 9 6 6 6-6" fill="none" stroke="currentColor" strokeWidth="1.5"/></svg></summary><p>{t("Fotografia dos preparativos, da cerimónia e da celebração. Envie a data e o local para consultar disponibilidade.")}</p><a href="#contacto">{t("Consultar disponibilidade")}</a></details></div></div></section>
    <Photographer />
    <Booking />
    <section className="faq section" aria-labelledby="faq-title">
      <div><h2 id="faq-title">{t("Antes da sessão")}</h2><p>{t("Algumas respostas para preparar o seu pedido.")}</p></div>
      <div className="faq-list">
        <details><summary>{t("Como confirmo uma marcação?")}</summary><p>{t("Preencha o pedido e envie a mensagem pelo WhatsApp. A sessão fica confirmada depois de combinar a disponibilidade e o orçamento com a agência.")}</p></details>
        <details><summary>{t("As sessões são só em estúdio?")}</summary><p>{t("Fazemos sessões em estúdio e no exterior. Indique a cidade e o local pretendido no pedido para combinarmos os detalhes.")}</p></details>
        <details><summary>{t("Como posso pedir um orçamento?")}</summary><p>{t("Escolha o serviço e indique a data e o local. Pode indicar uma estimativa do número de pessoas e, nos detalhes, as suas referências. A agência combina consigo o orçamento pelo WhatsApp.")}</p></details>
      </div>
    </section>
  </>);
}

export function Footer() {
  const { t } = useLanguage();
  return (<><footer><a className="footer-brand" href="#"><img src="favicon.svg" alt="" width="46" height="46" /><span>puzzle<br />pictures</span></a><p>{t("Fotografia.")}<br />{t("Moçambique.")}</p><a href="https://www.instagram.com/puzzlepictures_moz/" target="_blank" rel="noopener noreferrer">Instagram</a><span>© <span id="year">{new Date().getFullYear()}</span> Puzzle Pictures</span><a href={termsHash}>{t("Termos e condições")}</a><a className="back-top" href="#">{t("Voltar ao início")}</a><span className="site-credit">Made by <a href="https://www.nexzoagency.co" target="_blank" rel="noopener noreferrer">Nexzo Agency</a></span></footer><Terms /></>
  );
}
