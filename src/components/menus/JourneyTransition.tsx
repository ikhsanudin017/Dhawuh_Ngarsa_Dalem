import React from 'react';
import { useT } from '../../i18n';

export const JourneyTransition: React.FC = () => {
  const t = useT();
  return <div className="journey-transition" role="status" aria-live="polite" aria-label={t("Memasuki perjalanan 3D")}>
    <div className="journey-transition-content">
      <span className="journey-transition-kicker">DHAWUH NGARSA DALEM</span>
      <div className="journey-sigil" aria-hidden="true">
        <svg viewBox="0 0 160 160" fill="none">
          <circle cx="80" cy="80" r="70" stroke="currentColor" strokeWidth="1" />
          <circle cx="80" cy="80" r="56" stroke="currentColor" strokeWidth="1" strokeDasharray="2 6" />
          <path d="M80 18 90 62 142 80 90 98 80 142 70 98 18 80 70 62Z" stroke="currentColor" strokeWidth="1.5" />
          <path d="M80 47 91 80 80 113 69 80Z" fill="currentColor" fillOpacity=".85" />
          <circle cx="80" cy="80" r="10" fill="#371e18" stroke="currentColor" strokeWidth="2" />
          <circle cx="80" cy="80" r="3" fill="currentColor" />
        </svg>
      </div>
      <p className="journey-transition-label">{t("PERJALANAN DIMULAI")}</p>
      <h2>{t("Menuju Sumbu Filosofi")}</h2>
      <p className="journey-transition-subtitle">{t("Tujuh titik belajar menanti di sepanjang jalan.")}</p>
      <div className="journey-route" aria-hidden="true">
        <span className="journey-route-line" />
        {Array.from({ length: 7 }, (_, index) => <span className="journey-route-point" key={index} />)}
      </div>
    </div>
  </div>;
};
