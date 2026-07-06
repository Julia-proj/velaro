'use client';

import { useTranslations } from 'next-intl';
import { Reveal } from './Reveal';
import { Icon } from './icons';
import { SITE, waLink } from '@/lib/site';
import styles from './Contacto.module.css';

export default function Contacto() {
  const t = useTranslations('contacto');
  const tCommon = useTranslations('common');
  const points = t.raw('points') as string[];
  const waHref = waLink(tCommon('whatsappMessage'));

  return (
    <section id="contacto" className={`section ${styles.section}`}>
      <div className={`container ${styles.grid}`}>
        <Reveal className={styles.left}>
          <span className="kicker">{t('kicker')}</span>
          <h2 className="display">
            {t('titleLine1')} <span className="accent">{t('titleAccent')}</span>
          </h2>
          <p className="lead" style={{ marginTop: '1.4rem' }}>{t('subtitle')}</p>

          <ul className={styles.points}>
            {points.map((p) => (
              <li key={p}>
                <Icon.check width={18} height={18} />
                {p}
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.12} className={styles.card}>
          <div className={styles.cardGlow} />
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className={`btn btn-primary ${styles.waBtn}`}
          >
            <Icon.whatsapp width={20} height={20} />
            {t('whatsapp')}
          </a>

          <div className={styles.channels}>
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.channel}
            >
              <span className={styles.cIcon}><Icon.whatsapp width={22} height={22} /></span>
              <span>
                <em>WhatsApp</em>
                <strong>{t('whatsapp')}</strong>
              </span>
            </a>
            <a href={`tel:${SITE.phone}`} className={styles.channel}>
              <span className={styles.cIcon}><Icon.phone width={22} height={22} /></span>
              <span>
                <em>{t('phoneLabel')}</em>
                <strong>{SITE.phoneDisplay}</strong>
              </span>
            </a>
            <a href={`mailto:${t('email')}`} className={styles.channel}>
              <span className={styles.cIcon}><Icon.mail width={22} height={22} /></span>
              <span>
                <em>Email</em>
                <strong>{t('email')}</strong>
              </span>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
