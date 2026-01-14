import Image from "next/image";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-black text-white selection:bg-white selection:text-black">
      {/* Navigation */}
      <nav className="fixed top-0 z-50 flex w-full items-center justify-between px-8 py-6 backdrop-blur-md">
        <div className="text-xl font-bold tracking-tighter uppercase italic">
          Mamalón Tattoo
        </div>
        <div className="flex gap-8 text-sm font-medium uppercase tracking-widest text-zinc-400">
          <a href="#portfolio" className="hover:text-white transition-colors">Portfolio</a>
          <a href="#about" className="hover:text-white transition-colors">About</a>
          <a href="#booking" className="hover:text-white transition-colors">Booking</a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative flex h-screen w-full items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="/hero.png"
            alt="Mamalón Tattoo Studio"
            fill
            className="object-cover opacity-60 grayscale transition-transform duration-1000 hover:scale-105"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black" />
        </div>

        <div className="relative z-10 flex flex-col items-center text-center px-4">
          <h1 className="text-6xl md:text-9xl font-black uppercase tracking-tighter italic text-glow">
            Memoria <br /> Infinita
          </h1>
          <p className="mt-6 max-w-lg text-lg md:text-xl font-light tracking-wide text-zinc-300">
            Donde cada trazo cuenta una historia eterna. Tecnología y arte ancestral en un solo lugar.
          </p>
          <a
            href="#booking"
            className="mt-12 group relative inline-flex items-center justify-center overflow-hidden rounded-full bg-white px-8 py-4 font-bold text-black transition-all hover:scale-105"
          >
            <span className="relative z-10 uppercase tracking-widest text-sm">Reserva tu sesión</span>
          </a>
        </div>
      </section>

      {/* Portfolio / Timeline Section */}
      <section id="portfolio" className="relative flex flex-col items-center py-24 px-4 bg-black">
        <h2 className="text-4xl font-bold uppercase tracking-tighter mb-20 italic">Historias Grabadas</h2>

        {/* Timeline Line */}
        <div className="absolute left-1/2 h-full w-[1px] -translate-x-1/2 bg-zinc-800" />

        <div className="flex w-full max-w-5xl flex-col gap-32">
          {/* Portfolio Item 1 */}
          <div className="relative flex w-full flex-col md:flex-row items-center justify-between gap-12 group">
            <div className="flex flex-1 flex-col items-center md:items-end text-center md:text-right order-2 md:order-1">
              <span className="text-xs font-mono text-zinc-500 mb-2 uppercase tracking-[0.2em]">01. Origen</span>
              <h3 className="text-2xl font-bold uppercase tracking-tight">El Guerrero Inmortal</h3>
              <p className="mt-4 text-zinc-400 max-w-xs font-light leading-relaxed">
                "Un tributo a la resiliencia y la fuerza interior que nos define en la adversidad."
              </p>
            </div>

            <div className="relative z-10 h-4 w-4 rounded-full bg-white ring-4 ring-black ring-offset-0 order-1 md:absolute md:left-1/2 md:-translate-x-1/2" />

            <div className="flex-1 order-3 h-[400px] w-full relative overflow-hidden rounded-lg border border-zinc-900 border-glow grayscale group-hover:grayscale-0 transition-all duration-700">
              {/* Placeholders for actual tattoo images */}
              <div className="absolute inset-0 bg-zinc-900 animate-pulse" />
            </div>
          </div>

          {/* Portfolio Item 2 */}
          <div className="relative flex w-full flex-col md:flex-row items-center justify-between gap-12 group">
            <div className="flex-1 order-3 md:order-1 h-[400px] w-full relative overflow-hidden rounded-lg border border-zinc-900 border-glow grayscale group-hover:grayscale-0 transition-all duration-700">
              <div className="absolute inset-0 bg-zinc-900 animate-pulse" />
            </div>

            <div className="relative z-10 h-4 w-4 rounded-full bg-white ring-4 ring-black order-1 md:absolute md:left-1/2 md:-translate-x-1/2" />

            <div className="flex flex-1 flex-col items-center md:items-start text-center md:text-left order-2 group-hover:translate-x-2 transition-transform">
              <span className="text-xs font-mono text-zinc-500 mb-2 uppercase tracking-[0.2em]">02. Síntesis</span>
              <h3 className="text-2xl font-bold uppercase tracking-tight">Geometría Sagrada</h3>
              <p className="mt-4 text-zinc-400 max-w-xs font-light leading-relaxed">
                "La perfección de la forma se encuentra con la imperfección de la piel."
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="w-full border-t border-zinc-900 py-12 px-8 text-center text-zinc-500">
        <div className="mb-6 text-sm flex justify-center gap-8 uppercase tracking-widest italic">
          <span>Instagram</span>
          <span>Binance Pay</span>
          <span>SOP v1.0</span>
        </div>
        <p className="text-[10px] tracking-widest uppercase">&copy; 2024 Mamalón Tattoo. Arte con Propósito.</p>
      </footer>
    </div>
  );
}
