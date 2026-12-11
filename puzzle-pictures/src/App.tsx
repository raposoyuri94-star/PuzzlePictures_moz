import { useLanguage, LanguageSwitch } from './Language';
import { useEffect, useRef, useState } from 'react';
import type { Category, Photo } from './photos';
import { photos } from './photos';
import SiteDetails, { Footer } from './SiteDetails';

const links = [
  { id: 'inicio', label: 'Início' },
  { id: 'trabalhos', label: 'Portfólio' },
  { id: 'sobre', label: 'Sobre' },
  { id: 'servicos', label: 'Serviços' },
  { id: 'fotografo', label: 'O fotógrafo' },
  { id: 'contacto', label: 'Contacto' },
];
const filters: { id: Category; label: string }[] = [
  { id: 'all', label: 'Todos' },
  { id: 'portrait', label: 'Retratos' },
  { id: 'lifestyle', label: 'Lifestyle' },
  { id: 'moments', label: 'Momentos' },
];

function Navbar() {
  const { t } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState('inicio');
  const headerRef = useRef<HTMLElement>(null);
  const menuRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      const offset = (headerRef.current?.getBoundingClientRect().height ?? 88) + 30;
      let current = 'inicio';
      links.forEach(({ id }) => {
        const section = document.getElementById(id);
        if (section && section.getBoundingClientRect().top <= offset) current = id;
      });
      if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2) current = 'contacto';
      setActive(current);
      frame = 0;
    };
    const scroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    const resize = () => { if (window.innerWidth > 760) setMenuOpen(false); scroll(); };
    update();
    window.addEventListener('scroll', scroll, { passive: true });
    window.addEventListener('resize', resize);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', scroll);
      window.removeEventListener('resize', resize);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const keydown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') { setMenuOpen(false); menuRef.current?.focus(); }
    };
    const outside = (event: MouseEvent) => {
      if (event.target instanceof Node && !headerRef.current?.contains(event.target)) setMenuOpen(false);
    };
    document.addEventListener('keydown', keydown);
    document.addEventListener('click', outside);
    return () => { document.removeEventListener('keydown', keydown); document.removeEventListener('click', outside); };
  }, [menuOpen]);

  return <header className="header" ref={headerRef}>
    <a className="brand" href="#inicio" aria-label={t("Puzzle Pictures, início")} onClick={() => setMenuOpen(false)}>
      <svg viewBox="0 0 48 48" aria-hidden="true"><path d="M4 4h15v5a5 5 0 1 0 10 0V4h15v15h-5a5 5 0 1 0 0 10h5v15H29v-5a5 5 0 1 0-10 0v5H4V29h5a5 5 0 1 0 0-10H4Z" /></svg>
      <span>puzzle<br />pictures</span>
    </a>
    <LanguageSwitch />
    <button className="menu-toggle" ref={menuRef} aria-expanded={menuOpen} aria-controls="main-nav" onClick={() => setMenuOpen(!menuOpen)}><span>Menu</span><span className="menu-lines" aria-hidden="true" /></button>
    <nav id="main-nav" className={menuOpen ? 'is-open' : ''} aria-label={t("Navegação principal")}>
      {links.map(link => <a key={link.id} href={`#${link.id}`} className={link.id === 'contacto' ? 'mobile-contact' : undefined} aria-current={active === link.id ? 'location' : undefined} onClick={() => setMenuOpen(false)}>{t(link.label)}</a>)}
    </nav>
    <a className="contact-link" href="#contacto" aria-current={active === 'contacto' ? 'location' : undefined}>{t("Marcar sessão")}</a>
  </header>;
}

function PhotoButton({ photo, onOpen, className = '', hero = false }: { photo: Photo; onOpen: (photo: Photo) => void; className?: string; hero?: boolean }) {
  const { t } = useLanguage();
  return <button className={`photo-button ${className}`} data-image={photo.src} aria-label={`${t('Ampliar')} ${t(photo.title)}`} onClick={() => onOpen(photo)}>
    <img src={photo.src} alt={t(photo.alt)} width={photo.width} height={photo.height} style={photo.position ? { objectPosition: photo.position } : undefined} loading={hero ? 'eager' : 'lazy'} fetchPriority={hero ? 'high' : 'auto'} />
    {!hero && <span className="image-open" aria-hidden="true">{t("Ver")}</span>}
  </button>;
}

interface GalleryState { items: Photo[]; index: number }

function Lightbox({ gallery, onClose, onStep }: { gallery: GalleryState | null; onClose: () => void; onStep: (step: number) => void }) {
  const { t } = useLanguage();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const touchStart = useRef<number | null>(null);
  const isOpen = gallery !== null;
  const lastPhoto = useRef<Photo | undefined>(undefined);
  // Keep the last photo on screen while the viewer fades out.
  const photo = gallery?.items[gallery.index] ?? lastPhoto.current;
  if (gallery) lastPhoto.current = photo;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (isOpen && !dialog.open) dialog.showModal();
    else if (!isOpen && dialog.open) dialog.close();
  }, [isOpen]);

  return <dialog className="lightbox" aria-label={t("Galeria de fotografias")} ref={dialogRef} onCancel={onClose} onClose={onClose}
    onKeyDown={event => {
      if (event.key === 'ArrowLeft') { event.preventDefault(); onStep(-1); }
      if (event.key === 'ArrowRight') { event.preventDefault(); onStep(1); }
    }} onClick={event => { if (event.target === event.currentTarget) onClose(); }}>
    <div className="lightbox-top"><span>puzzle pictures</span><button className="close-lightbox" aria-label={t("Fechar galeria")} onClick={onClose}>{t("Fechar")}</button></div>
    <div className="lightbox-stage" onClick={event => { if (event.target === event.currentTarget) onClose(); }}>
      <button className="lightbox-prev" aria-label={t("Fotografia anterior")} onClick={() => onStep(-1)}><Chevron previous /></button>
      {photo && <img src={photo.src} alt={t(photo.alt)}
        onTouchStart={event => { touchStart.current = event.changedTouches[0].clientX; }}
        onTouchEnd={event => {
          if (touchStart.current === null) return;
          const distance = event.changedTouches[0].clientX - touchStart.current;
          if (Math.abs(distance) > 60) onStep(distance < 0 ? 1 : -1);
          touchStart.current = null;
        }} />}
      <button className="lightbox-next" aria-label={t("Fotografia seguinte")} onClick={() => onStep(1)}><Chevron /></button>
    </div>
    <div className="lightbox-bottom"><p aria-live="polite">{photo ? t(photo.caption) : ''}</p><span className="lightbox-count">{gallery && `${gallery.index + 1} / ${gallery.items.length}`}</span></div>
  </dialog>;
}

function Chevron({ previous = false }: { previous?: boolean }) {
  return <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d={previous ? 'm14 6-6 6 6 6' : 'm10 6 6 6-6 6'} fill="none" stroke="currentColor" strokeWidth="1.5" /></svg>;
}

export default function App() {
  const { t } = useLanguage();
  const [filter, setFilter] = useState<Category>('all');
  const [gallery, setGallery] = useState<GalleryState | null>(null);
  // Only animate gallery entrances after the visitor changes the filter, never on page load.
  const [filtered, setFiltered] = useState(false);
  const visiblePhotos = photos.filter(photo => filter === 'all' || photo.category === filter);
  const openPhoto = (photo: Photo) => {
    const index = visiblePhotos.findIndex(item => item.src === photo.src);
    setGallery(index < 0 ? { items: [photo, ...visiblePhotos], index: 0 } : { items: visiblePhotos, index });
  };
  const stepPhoto = (step: number) => setGallery(current => current ? { ...current, index: (current.index + step + current.items.length) % current.items.length } : null);

  return <>
    <a className="skip-link" href="#conteudo">{t("Saltar para o conteúdo")}</a>
    <Navbar />
    <main id="conteudo">
      <section className="hero" id="inicio" aria-labelledby="hero-title">
        <div className="hero-copy"><p className="hero-location">{t("Fotografia em Moçambique")}</p><h1 id="hero-title">{t("O seu momento.")}<br />{t("O nosso olhar.")}</h1><p className="hero-description">{t("Retratos, moda e casamentos.")}<br />{t("Fotografia com espaço para ser quem é.")}</p><div className="hero-actions"><a className="button primary" href="#trabalhos">{t("Explorar portfólio")}</a><a className="hero-booking" href="#contacto">{t("Marcar uma sessão")}</a></div><p className="hero-footnote">{t("Em estúdio ou no exterior. Vamos combinar?")}</p></div>
        <div className="hero-composition"><PhotoButton photo={photos[0]} onOpen={openPhoto} className="hero-main" hero /><div className="hero-side"><PhotoButton photo={photos[2]} onOpen={openPhoto} className="hero-secondary" hero /><p>{t("Um olhar de perto.")}<br /><span>{t("Retratos por Puzzle Pictures")}</span></p></div></div>
      </section>
      <section className="work section" id="trabalhos" aria-labelledby="work-title">
        <div className="section-heading"><h2 id="work-title">{t("O nosso olhar,")}<br />{t("em fotografias.")}</h2><p>{t("Explore os retratos e os momentos.")}<br />{t("Toque numa fotografia para a ver de perto.")}</p></div>
        <div className="work-toolbar"><div className="filters" role="group" aria-label={t("Filtrar fotografias")}>
          {filters.map(item => <button key={item.id} className={filter === item.id ? 'active' : ''} data-filter={item.id} aria-pressed={filter === item.id} onClick={() => { setFilter(item.id); setFiltered(true); }}>{t(item.label)}{item.id === 'all' && <> <span>{photos.length}</span></>}</button>)}
        </div><p className="collection-label" aria-live="polite"><span id="photo-count">{visiblePhotos.length}</span> {t("fotografias")}</p></div>
        <div className={filtered ? 'gallery is-filtered' : 'gallery'}>{visiblePhotos.map((photo, index) => <figure key={photo.src} className="project" data-category={photo.category}
          style={filtered ? { transitionDelay: `${Math.min(index, 6) * 35}ms` } : undefined}>
          <PhotoButton photo={photo} onOpen={openPhoto} />
          <figcaption><h3>{t(photo.title)}</h3>{photo.label && <span>{t(photo.label)}</span>}</figcaption>
        </figure>)}</div>
        <div className="work-footer"><a className="text-link" href="https://www.instagram.com/puzzlepictures_moz/" target="_blank" rel="noopener noreferrer">{t("Portfólio no Instagram")}</a></div>
      </section>
      <SiteDetails />
    </main>
    <Footer />
    <Lightbox gallery={gallery} onClose={() => setGallery(null)} onStep={stepPhoto} />
  </>;
}
