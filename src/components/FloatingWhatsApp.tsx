'use client';

import { useTranslations } from 'next-intl';
import { Icon } from './icons';
import { waLink } from '@/lib/site';
import styles from './FloatingWhatsApp.module.css';

export default function FloatingWhatsApp() {
  const t = useTranslations('common');
  return (
    <a
      href={waLink(t('whatsappMessage'))}
      target="_blank"
      rel="noopener noreferrer"
      className={styles.fab}
      aria-label="WhatsApp"
    >
      <Icon.whatsapp width={28} height={28} />
      <span className={styles.pulse} />
    </a>
  );
}
