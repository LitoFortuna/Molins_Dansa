import { Shield, RefreshCw } from 'lucide-react';
import { AdminConfigPanel } from '../features/admin/AdminConfigPanel';
import { MillWheel } from '../components/MillWheel';
import { useI18n } from '../i18n/useI18n';

const LINKS = [
  { view: 'bases', path: '/bases', label: 'footer.bases' },
  { view: 'privacy', path: '/privacitat', label: 'footer.privacy' },
  { view: 'schools', path: '/escoles', label: 'footer.schools' },
];

// Marca de quien desarrolla la web (CEROCAOS): dos "C" altas y estrechas, la
// azul a la izquierda y la clara solapada a la derecha, con las puntas hacia dentro.
const DeveloperMark = () => (
  <svg viewBox="0 0 18 22" className="h-6 w-auto" aria-hidden="true" focusable="false">
    <path d="M8.6 2H4.5A2.5 2.5 0 0 0 2 4.5v13A2.5 2.5 0 0 0 4.5 20h4.1" fill="none" stroke="#0351b4" strokeWidth="4" />
    <path d="M16.2 7.2V4.3A2.3 2.3 0 0 0 13.9 2h-2.2A2.3 2.3 0 0 0 9.4 4.3v13.4A2.3 2.3 0 0 0 11.7 20h2.2a2.3 2.3 0 0 0 2.3-2.3v-2.9" fill="none" stroke="#d9d5cf" strokeWidth="3.6" />
  </svg>
);

// Peu de pàgina: camp invers (tinta), una invitació, els enllaços legals i el
// nom tallat per la vora inferior. A la portada ocupa tota la pantalla; a la
// resta de pàgines és més baix (`compact`).
export const Footer = ({ compact = false, isAdmin, navigateTo, seedDatabase, contestConfig, configLoaded, handleSaveConfig }) => {
  const { t } = useI18n();

  return (
    <footer className={`on-dark relative flex flex-col justify-between overflow-hidden bg-ink px-5 pt-16 text-paper md:px-6 md:pt-24 ${compact ? 'min-h-[64svh]' : 'min-h-svh'}`}>
      <div className="grid gap-12 md:grid-cols-12">
        <div className="md:col-span-7">
          <p className="display max-w-[15ch] text-head leading-[1.04]">{t('footer.invite')}</p>
          <a
            href="mailto:info@dancespace.cat"
            className="tap mt-8 inline-flex items-center bg-brand px-8 py-3 font-semibold text-white transition-colors hover:bg-paper hover:text-brand-deep"
          >
            {t('footer.write')}
          </a>
        </div>

        <ul className="grid content-start gap-1 text-body md:col-span-5 lg:col-span-3 lg:col-start-10">
          {LINKS.map((link) => (
            <li key={link.view}>
              <a
                href={link.path}
                onClick={(e) => { e.preventDefault(); navigateTo(link.view); }}
                className="tap inline-flex items-center hover:underline hover:decoration-2 hover:underline-offset-4"
              >
                {t(link.label)}
              </a>
            </li>
          ))}
        </ul>
      </div>

      {isAdmin && (
        <div className="mt-12 grid max-w-3xl gap-4 bg-paper/10 p-5 text-small">
          <div className="flex items-center gap-2 font-semibold text-sun">
            <Shield size={16} aria-hidden="true" /> {t('footer.adminActive')}
          </div>
          <button onClick={seedDatabase} className="tap flex items-center gap-2 self-start text-paper hover:underline">
            <RefreshCw size={14} aria-hidden="true" /> {t('footer.loadSeedData')}
          </button>
          <AdminConfigPanel contestConfig={contestConfig} configLoaded={configLoaded} onSave={handleSaveConfig} />
        </div>
      )}

      <div className="mt-16 md:mt-24">
        <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-1 pb-3 text-small text-paper/80">
          <span>{t('footer.credits')}</span>
          <a href="mailto:info@dancespace.cat" className="hover:text-paper hover:underline">info@dancespace.cat</a>
        </div>
        {/* El nom torna, enorme i tallat per la vora inferior. */}
        <div aria-hidden="true" className="display monument pointer-events-none flex-nowrap translate-y-[27%] select-none text-[27vw] md:text-[calc((100vw-3rem)/4.78)]">
          <span>M</span>
          <MillWheel className="monument-wheel" />
          <span>LINS</span>
        </div>
      </div>

      {/* Crèdit de desenvolupament: tapa la part baixa del nom (el talla). */}
      <div className="relative z-10 -mx-5 flex items-center justify-center gap-3 whitespace-nowrap bg-ink px-5 py-6 text-[0.8125rem] uppercase tracking-[0.12em] text-paper/60 md:-mx-6 md:px-6 md:text-small md:tracking-[0.2em]">
        <span>Desarrollado por</span>
        <DeveloperMark />
        <span translate="no">Cerocaos</span>
      </div>
    </footer>
  );
};
