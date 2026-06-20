// packages/ui/src/footer.tsx
import Link from 'next/link';

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white" aria-labelledby="footer-heading">
      <h2 id="footer-heading" className="sr-only">Footer de Xtracta</h2>
      <div className="container mx-auto px-4 pt-10 md:pt-20 pb-12 max-w-7xl border-t border-black/5">
        
        {/* ==================== SECCIÓN CTA: HYPER-PREMIUM ==================== */}
        <section className="relative mb-16 group">
          <div className="relative bg-[#050505] rounded-[3rem] p-10 md:p-20 overflow-hidden border border-white/5 shadow-2xl">
            
            {/* Luces de fondo dinámicas (Glows) */}
            <div className="absolute -top-24 -right-24 size-100 xl:size-150 bg-blue-600/40 blur-[140px] rounded-full group-hover:bg-blue-600/30 transition-colors duration-700" />
            <div className="absolute -bottom-24 -left-24 size-100 bg-indigo-500/10 blur-[100px] rounded-full" />

            <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-16">
              <div className="max-w-3xl lg:text-left">
                {/* Badge flotante mejorado (Material Symbols) */}
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/5 backdrop-blur-md border border-white/10 rounded-full mb-8">
                  <span className="material-symbols-rounded text-blue-400 animate-pulse text-[16px]" style={{ fontVariationSettings: "'FILL' 1" }}>bolt</span>
                  <span className="text-xs md:text-xs font-semibold md:font-bold text-white uppercase tracking-[0.2em]">Potencia tu despacho hoy</span>
                </div>

                <h2 className="text-5xl md:text-7xl font-medium md:font-bold text-white tracking-tighter leading-[1.02] mb-8">
                  El futuro de tu despacho <br />
                  <span className="bg-gradient-to-r from-[#01E7FF] to-[#1819FF] bg-clip-text text-transparent">comienza con <span className='font-normal text-6xl md:text-8xl' style={{ fontFamily: 'var(--font-museo, MuseoModerno, sans-serif)' }}>Xtracta.</span></span>
                </h2>
                
                <p className="text-slate-400 text-base md:text-xl md:font-medium max-w-xl leading-relaxed">
                  Automatiza lo técnico, domina lo estratégico.<br />La plataforma que procesa miles de XML en segundos con precisión absoluta.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ==================== FOOTER COMPACTO (APPLE STYLE) ==================== */}
        <div className="bg-white border-t border-black/5 pt-16">
          <div className="container mx-auto px-6 max-w-6xl">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8">
              
              {/* BLOQUE 1: MARCA Y REDES SOCIALES */}
              <div className="md:col-span-5 space-y-6">
                <Link href="/" className="inline-block hover:opacity-70 transition-opacity">
                  <span className="text-5xl font-light text-[#1d1d1f] tracking-tighter" style={{ fontFamily: 'var(--font-museo, MuseoModerno, sans-serif)' }}>
                    Xtracta<span className="text-[#0071e3] font-bold">.</span>
                  </span>
                </Link>
                <p className="text-gray-500 text-sm leading-relaxed max-w-sm font-medium">
                  La plataforma definitiva para contadores modernos en México. 
                  Información técnica procesada para decisiones inteligentes.
                </p>
                
                {/* Redes Sociales: SVG puro, 0 dependencias, carga en 0.001ms */}
                <div className="flex flex-wrap gap-2.5 pt-2">
                  <a 
                    href="https://www.linkedin.com/company/xtracta-mx/posts/?feedView=all" 
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn de Xtracta"
                    className="w-10 h-10 rounded-xl bg-white flex items-center justify-center text-gray-500 hover:bg-[#0071e3] hover:text-white transition-all duration-300 border border-black/5 shadow-sm"
                  >
                    <svg viewBox="0 0 24 24" fill="currentColor" className="w-[18px] h-[18px]">
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zM7.119 20.452H3.554V9h3.565v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                    </svg>
                  </a>
                </div>
              </div>

              {/* BLOQUE 2: HERRAMIENTAS */}
              <div className="md:col-span-2 space-y-5">
                <h4 className="font-bold text-[#1d1d1f] text-xs uppercase tracking-[0.2em]">Herramientas</h4>
                {/* Dejado en blanco a propósito según tu código original */}
              </div> 

              {/* BLOQUE 3: RECURSOS */}
              <nav aria-label="Recursos" className="md:col-span-2 space-y-5">
                <h4 className="font-bold text-[#1d1d1f] text-xs uppercase tracking-[0.2em]">Recursos</h4>
                <ul className="space-y-3">
                  {[
                    { name: 'Blog', href: '/blog' } // Ajustado a '/blog' que es nuestra ruta real
                  ].map((item) => (
                  <li key={item.name}>
                      <Link 
                        href={item.href} 
                        className="text-gray-500 text-sm font-semibold hover:text-[#0071e3] transition-colors flex items-center group"
                      >
                        <span className="material-symbols-rounded text-[16px] opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all duration-300">chevron_right</span>
                        {item.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>

              {/* BLOQUE 4: SOPORTE TÉCNICO */}
              <address className="md:col-span-3 space-y-5 not-italic">
                <h4 className="font-bold text-[#1d1d1f] text-xs uppercase tracking-[0.2em]">Soporte</h4>
                <div className="p-4 bg-gray-50 rounded-2xl border border-black/5 shadow-sm">
                  <p className="text-sm text-gray-500 font-semibold mb-3 tracking-tight">¿Necesitas ayuda técnica?</p>
                  <a href="mailto:hola@xtracta.mx" className="text-base font-medium text-[#0071e3] flex items-center gap-1 group w-max">
                    hola@xtracta.mx
                    <span className="material-symbols-rounded text-[18px] group-hover:translate-x-1 transition-transform">arrow_forward</span>
                  </a>
                </div>
              </address>
            </div>

            {/* Bottom Bar (Legal Links) */}
            <div className="mt-10 pt-8 border-t border-black/5 flex flex-col sm:flex-row justify-between items-center gap-4">
              <p className="text-[#86868b] text-sm font-medium tracking-tight text-center sm:text-left">
                © {currentYear} Xtracta. Hecho con pasión por la tecnología contable.
              </p>
              <nav aria-label="Legal" className="flex flex-wrap justify-center gap-6 sm:gap-8 text-sm font-medium text-[#86868b]">
                <Link href="/privacidad" className="hover:text-[#1d1d1f] transition-colors tracking-tight">Privacidad</Link>
                <Link href="/terminos" className="hover:text-[#1d1d1f] transition-colors tracking-tight">Términos</Link>
                <Link href="/cookies" className="hover:text-[#1d1d1f] transition-colors tracking-tight">Cookies</Link>
              </nav>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};