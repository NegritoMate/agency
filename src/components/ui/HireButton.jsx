import { motion } from 'framer-motion';
import ArrowRight from 'lucide-react/dist/esm/icons/arrow-right';

export default function HireButton() {
  return (
    <motion.a
      href="#contact"
      whileHover={{ scale: 1.01 }}
      whileTap={{ scale: 0.99 }}
      /* w-full + max-[90vw] on mobile, max-w-[950px] on desktop.
         Responsive padding to prevent text overflow layout breaks.
      */
      className="group relative cursor-pointer py-4 px-6 lg:py-8 lg:px-16 w-full max-w-full lg:max-w-[950px] min-h-[48px] lg:min-h-[72px] bg-white rounded-[100px] overflow-hidden no-underline flex items-center justify-center border border-white/10 transition-all duration-700 ease-[cubic-bezier(0.19,1,0.22,1)]"
    >
      {/* ESTADO INICIAL (Negro Sólido) */}
      <div className="relative z-10 flex items-center gap-3 lg:gap-6 text-black font-bold font-mono text-xs lg:text-xl tracking-[0.2em] lg:tracking-[0.4em] transition-all duration-700 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:-translate-y-[150%] group-hover:opacity-0">
        <span>HIRE_THE_STUDIO</span>
        <ArrowRight size={16} strokeWidth={2.5} className="lg:w-6 lg:h-6" />
      </div>

      {/* ESTADO HOVER (Outline Blanco) */}
      <div className="absolute inset-0 z-20 flex items-center justify-center gap-3 lg:gap-6 translate-y-[150%] group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-700 ease-[cubic-bezier(0.19,1,0.22,1)]">
        <span
          className="text-xs lg:text-xl font-bold font-mono tracking-[0.2em] lg:tracking-[0.4em] text-transparent"
          style={{ WebkitTextStroke: '1px white' }}
        >
          HIRE_THE_STUDIO
        </span>
        <ArrowRight size={16} className="text-white lg:w-6 lg:h-6" strokeWidth={2.5} />
      </div>

      {/* FONDO NEGRO: Animación "Liquid Fill" */}
      <div className="absolute inset-0 bg-[#0c0c0b] translate-y-full group-hover:translate-y-0 transition-transform duration-700 ease-[cubic-bezier(0.19,1,0.22,1)]" />
    </motion.a>
  );
}
