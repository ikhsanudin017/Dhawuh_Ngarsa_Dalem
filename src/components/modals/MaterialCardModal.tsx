import React from 'react';
import { ChevronRight, X, CheckCircle2 } from 'lucide-react';
import { MaterialCard } from '../../data/materials';
import { MaterialIllustration } from '../svg/MaterialIllustration';
import { useGameStore } from '../../store/useGameStore';
import { tr } from '../../i18n';
import { localizedDisclaimer } from '../../data/translatedMaterials';

interface MaterialCardModalProps {
  card: MaterialCard;
  onClose: () => void;
  actionLabel?: string;
  onNextCard?: () => void;
  onRead?: () => void;
}

export const MaterialCardModal: React.FC<MaterialCardModalProps> = ({
  card,
  onClose,
  actionLabel = 'Lanjutkan',
  onNextCard,
  onRead,
}) => {
  const language = useGameStore((s) => s.language);
  const t = (text: string) => tr(text, language);
  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/60 p-3 sm:p-6 backdrop-blur-sm" role="dialog" aria-modal="true" aria-label={card.title}>
      <div className="keraton-card relative w-full max-w-4xl max-h-[91dvh] rounded-2xl flex flex-col overflow-hidden">
        {/* Header Bar */}
        <div className="flex items-center justify-between px-6 pt-5 pb-2 border-b border-emas/40">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-marun">
              {t('Titik')} {card.pointNumber} {t('dari')} 7
            </span>
            {card.levelLabel && (
              <span className="ml-2 inline-block rounded-full bg-emas/25 px-2.5 py-0.5 text-[11px] font-semibold text-sogan">
                {card.levelLabel}
              </span>
            )}
          </div>
          <button
            onClick={onClose}
            className="rounded-full p-1.5 text-sogan/70 hover:bg-sogan/10 hover:text-sogan transition"
            autoFocus aria-label={t('Tutup')}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="custom-scroll overflow-y-auto px-6 py-4 space-y-4">
          <h2 className="text-center font-serif text-xl sm:text-2xl font-bold text-keraton">
            {card.title}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-start">
            {/* Left Column: Inline SVG Illustration */}
            <div className="md:col-span-5">
              <MaterialIllustration type={card.svgType} language={language} />
              {card.formulaBox && (
                <div className="mt-3 rounded-xl bg-keraton/10 border border-keraton/30 p-3 space-y-1.5">
                  <div className="text-xs font-bold uppercase tracking-wider text-keraton">
                    {t('Rumus & Contoh Cepat')}
                  </div>
                  {card.formulaBox.map((line, idx) => (
                    <div key={idx} className="text-xs sm:text-sm font-semibold text-sogan">
                      • {line}
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Right Column: Material Text & Tables */}
            <div className="md:col-span-7 space-y-3 text-sm sm:text-[15px] leading-relaxed text-sogan">
              {card.paragraphs.map((p, i) => (
                <p key={i}>
                  {p}
                </p>
              ))}

              {card.table && (
                <div className="overflow-x-auto rounded-lg border border-emas">
                  <table className="w-full text-center text-xs sm:text-sm">
                    <thead className="bg-keraton text-krem">
                      <tr>
                        {card.table.headers.map((h, i) => (
                          <th key={i} className="px-3 py-2 font-semibold border-r border-emas/30 last:border-r-0">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="bg-white/80">
                      {card.table.rows.map((row, rIdx) => (
                        <tr key={rIdx} className="border-t border-emas/40">
                          {row.map((cell, cIdx) => (
                            <td
                              key={cIdx}
                              className={`px-3 py-2 border-r border-emas/30 last:border-r-0 ${
                                cIdx === 0 ? 'font-bold bg-krem text-sogan' : 'font-semibold text-marun'
                              }`}
                            >
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {card.highlights && (
                <div className="rounded-xl bg-emas/15 border border-emas p-3 space-y-1.5">
                  {card.highlights.map((h, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs sm:text-sm font-medium text-sogan">
                      <CheckCircle2 className="w-4 h-4 shrink-0 text-keraton mt-0.5" />
                      <span>{h}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          <p className="text-[11px] italic text-sogan/70 border-t border-emas/30 pt-2">
            {localizedDisclaimer(language)}
          </p>
        </div>

        {/* Footer Action */}
        <div className="flex items-center justify-center gap-2 px-2 py-3 bg-krem border-t border-emas/40">
          {onNextCard ? (
            <>
              <button
                onClick={onRead ?? onClose}
                className="rounded-full border-2 border-sogan/40 px-3 py-2 text-sm font-semibold text-sogan hover:bg-sogan/10 transition"
              >
                {onRead ? t('Selesai baca') : t('Tutup')}
              </button>
              <button
                onClick={onNextCard}
                className="flex items-center gap-1.5 rounded-full bg-marun px-4 py-2.5 text-sm font-bold text-krem shadow-md hover:bg-sogan transition"
              >
                <span>{actionLabel}</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </>
          ) : (
            <button
              onClick={onRead ?? onClose}
              className="flex items-center gap-1.5 rounded-full bg-marun px-8 py-2.5 text-sm font-bold text-krem shadow-md hover:bg-sogan transition"
            >
              <span>{actionLabel}</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
