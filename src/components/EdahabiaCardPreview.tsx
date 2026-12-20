import { motion } from 'framer-motion';

interface EdahabiaCardPreviewProps {
  cardNumber: string;
  cardholderName: string;
  expiry: string;
  cvv: string;
  isFlipped: boolean;
}

export function EdahabiaCardPreview({
  cardNumber,
  cardholderName,
  expiry,
  cvv,
  isFlipped,
}: EdahabiaCardPreviewProps) {
  const digits = cardNumber.replace(/\D/g, '');
  const padded = digits.padEnd(16, '•');
  const displayNumber = `${padded.slice(0, 4)}  ${padded.slice(4, 8)}  ${padded.slice(
    8,
    12
  )}  ${padded.slice(12, 16)}`;

  const displayName = cardholderName.trim() ? cardholderName.toUpperCase() : 'NOM PRENOM';
  const displayExpiry = expiry.trim() || 'MM/AA';
  const displayCvv = cvv.trim().padEnd(3, '•');

  return (
    <div className="w-full max-w-[360px] mx-auto" style={{ perspective: '1000px' }}>
      <motion.div
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        className="relative w-full aspect-[1.586/1]"
        style={{ transformStyle: 'preserve-3d' }}
      >
        {/* Front Face */}
        <div
          className="absolute inset-0 rounded-2xl p-5 sm:p-6 flex flex-col justify-between text-white overflow-hidden shadow-lg"
          style={{
            backfaceVisibility: 'hidden',
            background:
              'linear-gradient(135deg, #0b1f3a 0%, #16325b 52%, #0e2442 100%)',
          }}
        >
          {/* Subtle gold metallic arcs */}
          <div
            className="pointer-events-none absolute -top-12 -left-10 w-44 h-44 rounded-full opacity-20"
            style={{
              background: 'radial-gradient(circle, #eab308 0%, transparent 70%)',
            }}
          />
          <div
            className="pointer-events-none absolute -bottom-16 -right-10 w-52 h-52 rounded-full opacity-15"
            style={{
              background: 'radial-gradient(circle, #d4af37 0%, transparent 70%)',
            }}
          />

          <div className="relative flex items-start justify-between gap-3">
            <div>
              <p className="text-[11px] font-medium tracking-wide text-amber-300/95">
                بريد الجزائر · ALGÉRIE POSTE
              </p>
              <p className="font-display text-lg font-bold text-amber-200 mt-0.5 leading-none">
                الذهبية
              </p>
            </div>
            <span className="font-mono text-xs font-semibold tracking-widest text-amber-300/90" dir="ltr">
              EDAHABIA
            </span>
          </div>

          {/* Gold EMV Chip */}
          <div className="relative my-2 flex items-center justify-between">
            <div
              className="w-11 h-8 rounded-md border border-amber-200/60"
              style={{
                background:
                  'linear-gradient(135deg, #f3d77c 0%, #d4af37 48%, #a67c00 100%)',
              }}
            >
              <div className="w-full h-full grid grid-cols-3 grid-rows-2 opacity-40">
                <div className="border-r border-b border-amber-950/60" />
                <div className="border-r border-b border-amber-950/60" />
                <div className="border-b border-amber-950/60" />
                <div className="border-r border-amber-950/60" />
                <div className="border-r border-amber-950/60" />
                <div />
              </div>
            </div>
          </div>

          {/* Card Number */}
          <div className="relative">
            <p
              dir="ltr"
              className="font-mono text-[17px] sm:text-[19px] font-medium tracking-[0.14em] text-white/95 tabular-nums"
            >
              {displayNumber}
            </p>
          </div>

          {/* Holder & Expiry */}
          <div className="relative flex items-end justify-between gap-4 pt-2 border-t border-white/10">
            <div className="min-w-0">
              <p className="text-[10px] text-slate-300/80 mb-0.5">حامل البطاقة</p>
              <p
                dir="ltr"
                className="font-mono text-xs sm:text-sm font-medium tracking-wider text-amber-100 truncate text-right"
              >
                {displayName}
              </p>
            </div>
            <div className="shrink-0 text-left" dir="ltr">
              <p className="text-[10px] text-slate-300/80 mb-0.5">VALIDE</p>
              <p className="font-mono text-xs sm:text-sm font-medium text-amber-100 tabular-nums">
                {displayExpiry}
              </p>
            </div>
          </div>
        </div>

        {/* Back Face (CVV) */}
        <div
          className="absolute inset-0 rounded-2xl flex flex-col justify-between text-white overflow-hidden shadow-lg"
          style={{
            backfaceVisibility: 'hidden',
            transform: 'rotateY(180deg)',
            background:
              'linear-gradient(135deg, #0b1f3a 0%, #16325b 60%, #0e2442 100%)',
          }}
        >
          <div className="mt-6 h-10 w-full bg-slate-950/90" />

          <div className="px-6 py-2">
            <p className="text-[11px] text-amber-200/90 mb-1.5 text-left" dir="ltr">
              CVV2 / CVC2
            </p>
            <div className="h-10 rounded bg-slate-100 flex items-center justify-end px-4">
              <span className="font-mono text-base font-semibold tracking-[0.2em] text-slate-900 tabular-nums">
                {displayCvv}
              </span>
            </div>
          </div>

          <div className="px-6 pb-5 flex items-center justify-between text-[11px] text-slate-300/80">
            <span>بطاقة دفع إلكتروني محاكاة للتجربة</span>
            <span className="font-mono text-amber-300" dir="ltr">
              CIB / EDAHABIA
            </span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
