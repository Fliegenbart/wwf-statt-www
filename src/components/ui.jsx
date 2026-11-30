import { motion } from 'framer-motion';
import { campaign } from '../config';

const tones = {
  ink: 'bg-ink text-paper',
  paper: 'bg-paper text-ink',
  signal: 'bg-signal text-ink',
};

// Farben, die vom Grundton des Abschnitts abhängen.
const accent = { ink: 'text-signal', paper: 'text-deep', signal: 'text-ink' };
const muted = { ink: 'text-soft', paper: 'text-mute', signal: 'text-ink/80' };

// Ein Abschnitt der Seite. `path` ergibt die kleine Adresszeile darüber,
// das Leitmotiv aus dem Pitch-Deck.
export function Section({ id, tone = 'paper', path, title, intro, children }) {
  return (
    <section id={id} className={`section-padding ${tones[tone]}`}>
      <div className="section-container">
        <Reveal>
          {path && (
            <p className={`label mb-5 ${muted[tone]}`}>
              <span className={accent[tone]}>wwf</span>.{campaign.exampleDomain}/{path}
            </p>
          )}
          {title && (
            <h2 className="text-4xl sm:text-5xl lg:text-6xl max-w-4xl">{title}</h2>
          )}
          {intro && (
            <p className={`mt-4 text-lg md:text-xl max-w-3xl ${muted[tone]}`}>{intro}</p>
          )}
        </Reveal>
        <div className="mt-10 md:mt-14">{children}</div>
      </div>
    </section>
  );
}

// Blendet Inhalt ein, sobald er ins Bild kommt.
export function Reveal({ children, delay = 0, className = '' }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, delay }}
    >
      {children}
    </motion.div>
  );
}

// Fußnote unter einem Abschnitt, etwa der Hinweis auf Beispielbeträge.
export function Note({ tone = 'paper', children }) {
  return <p className={`mt-8 text-sm ${muted[tone]}`}>{children}</p>;
}

// Adresszeile eines angedeuteten Browserfensters.
export function BrowserBar({ host, dark = false }) {
  const [sub, ...rest] = host.split('.');
  return (
    <div
      className={`flex items-center gap-3 px-4 py-2.5 font-mono text-xs sm:text-sm ${
        dark ? 'bg-ink-line/60 text-paper' : 'bg-paper-line/60 text-ink'
      }`}
    >
      <span className="flex gap-1" aria-hidden="true">
        <span className="w-1.5 h-1.5 rounded-full bg-current opacity-40" />
        <span className="w-1.5 h-1.5 rounded-full bg-current opacity-40" />
        <span className="w-1.5 h-1.5 rounded-full bg-current opacity-40" />
      </span>
      <span className="truncate">
        <span className={sub === 'wwf' ? (dark ? 'text-signal' : 'text-deep') : ''}>{sub}</span>.
        {rest.join('.')}
      </span>
    </div>
  );
}

// Spendenbalken für die Mock-ups.
export function Meter({ percent, label }) {
  return (
    <div
      className="h-3 rounded-full bg-ink-track overflow-hidden"
      role="img"
      aria-label={label}
    >
      <div className="h-full rounded-full bg-signal" style={{ width: `${percent}%` }} />
    </div>
  );
}
