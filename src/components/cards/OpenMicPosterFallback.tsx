import { Mic } from 'lucide-react';

export function OpenMicPosterFallback({ compact = false }: { compact?: boolean }) {
  return (
    <span className={`pointer-events-none absolute inset-0 flex h-full w-full flex-col items-center overflow-hidden bg-gradient-to-br from-[#351117] via-[#731c29] to-[#b51f2b] text-center text-white ${compact ? 'justify-center px-1' : 'justify-start px-4 pt-[18%]'}`}>
      <span aria-hidden="true" className="absolute inset-0 opacity-30 [background-image:radial-gradient(circle_at_50%_35%,rgba(250,204,21,0.5),transparent_38%),linear-gradient(135deg,transparent_48%,rgba(255,255,255,0.08)_49%,transparent_50%)]" />
      <span className={`relative mb-2 flex shrink-0 items-center justify-center rounded-full border border-amber-300/70 bg-black/15 text-amber-300 shadow-[0_8px_20px_rgba(0,0,0,0.3)] ${compact ? 'h-9 w-9' : 'h-20 w-20 sm:h-24 sm:w-24'}`}>
        <Mic className={compact ? 'h-5 w-5' : 'h-10 w-10 sm:h-12 sm:w-12'} strokeWidth={1.6} />
      </span>
      <span className={`relative mt-0.5 max-w-full font-black uppercase leading-tight tracking-[0.08em] text-white ${compact ? 'text-[7px]' : 'text-sm sm:text-base'}`}>
        <span className="block">OPEN MIC RUTIN</span>
        <span className="block">STANDUPINDO PANDEGLANG</span>
      </span>
      <span aria-hidden="true" className={`relative rounded-full bg-amber-300/80 ${compact ? 'my-1 h-0.5 w-5' : 'my-3 h-0.5 w-12'}`} />
    </span>
  );
}
