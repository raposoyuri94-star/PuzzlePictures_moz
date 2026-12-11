import { useLanguage } from './Language';
const photographer = {
  name: 'Elton Djudju',
  bio: `Sou Elton Djudju, fotógrafo moçambicano com mais de 5 anos de experiência em retratos, fotografia de casais, casamentos, projectos corporativos e narrativas visuais criativas. Estudei na Orms Cape Town School of Photography, onde aprofundei a minha abordagem técnica e artística à criação de imagens.

Trabalho entre Maputo e a Cidade do Cabo, combinando uma composição cuidada com emoções naturais, em estúdio ou no exterior.

Estou disponível para colaborações criativas, trabalho com agências e projectos como freelancer.`,
  bioEnglish: `My name is Elton Djudju, a Mozambican photographer with over 5 years of experience in portraiture, couples, weddings, corporate projects and creative storytelling. I studied at the Orms Cape Town School of Photography, where I deepened my technical and artistic approach to image making.

I work between Maputo and Cape Town, blending clean composition with natural emotion, whether in studio or on location.

I’m available for creative collaborations, agency work, and freelance projects.`,
  // Place the portrait in public/assets/photos and use its filename below.
  portraitFilename: 'elton-djudju.jpg',
};

export default function Photographer() {
  const { t, language } = useLanguage();
  return <section className="photographer section" id="fotografo" aria-labelledby="photographer-title">
    <div className={photographer.portraitFilename ? 'photographer-portrait has-photo' : 'photographer-portrait'}>
      {photographer.portraitFilename ? <img
        src={`${import.meta.env.BASE_URL}assets/photos/${photographer.portraitFilename}`}
        alt={photographer.name ? `${t('Retrato de')} ${photographer.name}` : t('O fotógrafo da Puzzle Pictures')}
        width="636" height="636" loading="lazy"
      /> : <div className="photographer-placeholder">
        <svg viewBox="0 0 64 64" width="64" height="64" fill="none" aria-hidden="true"><path d="M10 19h12l5-7h10l5 7h12v32H10z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" /><circle cx="32" cy="35" r="11" stroke="currentColor" strokeWidth="1.5" /><path d="M46 25h3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
        <span>{t("Por trás da câmara")}</span>
        <small>Puzzle Pictures</small>
      </div>}
    </div>
    <div className="photographer-copy">
      <h2 id="photographer-title">{t("Conheça")}<br />{t("o fotógrafo.")}</h2>
      {photographer.name && <h3>{photographer.name}</h3>}
      <p className="photographer-bio">{(language === 'en' ? photographer.bioEnglish : photographer.bio) || t('Em breve, conheça a pessoa por trás das fotografias: a sua história, as suas inspirações e a forma como vê cada sessão.')}</p>
      <div className="photographer-conversation"><p>{t("Tem uma ideia para uma sessão?")}</p><a className="button primary" href="https://wa.me/258849150556" target="_blank" rel="noopener noreferrer">{t("Converse com o fotógrafo")}</a></div>
    </div>
  </section>;
}
