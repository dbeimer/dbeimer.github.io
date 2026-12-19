import React from "react";

import WrittingText from "../components/WrittingText";

export default function HeroWithAssistant() {
  return (
    <section className="w-full md:pt-6 mb-12 md:mb-20">
      <div className="flex justify-center mb-5 md:hidden hero-image-reveal">
        <div
          className="glitch-img scanlines w-32 h-32 sm:w-40 sm:h-40 rounded-full overflow-hidden cursor-pointer"
          style={{ backgroundImage: "url('/profile.png')" }}
        >
          <img
            src="/profile.png"
            width={160}
            height={160}
            alt="Beimer Campos"
            className="w-full h-full object-cover object-center grayscale contrast-110"
          />
        </div>
      </div>

      <div
        className="hidden md:block float-right ml-8 mb-4 hero-image-reveal"
      >
        <div
          className="glitch-img scanlines w-48 lg:w-56 aspect-[3/4] overflow-hidden cursor-pointer"
          style={{ backgroundImage: "url('/profile.png')" }}
        >
          <img
            src="/profile.png"
            width={224}
            height={300}
            alt="Beimer Campos"
            className="w-full h-full object-cover object-center grayscale contrast-110"
          />
        </div>
      </div>

      <div className="text-center md:text-left">
        <h1 className="font-display italic text-4xl sm:text-5xl md:text-6xl font-normal leading-none tracking-tight hero-text-reveal">
          <WrittingText text="Beimer Campos" />
        </h1>
        <p className="font-mono text-[10px] sm:text-xs text-black/60 dark:text-white/60 mt-1.5 tracking-wider hero-text-reveal">
          Ingeniero de software backend
        </p>
        <p className="text-black/70 dark:text-white/70 text-base leading-relaxed font-body mt-4 md:mt-6 max-w-[68ch] hero-text-reveal-delay text-left">
          Soy desarrollador backend y trabajo con Node.js y Python. Tengo experiencia
          en procesamiento batch, desarrollo de APIs REST y bases de datos SQL y
          NoSQL. Me gusta aprender y compartir lo que aprendo; ahora estudio machine
          learning. Si necesitas apoyo técnico para tu empresa o quieres compartir
          retos de programación, conversemos.
        </p>
        <div className="mt-4 md:mt-6 flex flex-wrap gap-3 justify-center md:justify-start hero-text-reveal-delay-2">
          <a
            href="https://github.com/dbeimer"
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-[11px] sm:text-xs bg-black dark:bg-white text-white dark:text-black uppercase tracking-widest px-4 sm:px-5 py-2 sm:py-2.5 hover:opacity-70 transition-all duration-300 active:scale-95"
          >Contactar por GitHub</a>
          <a
            target="_blank"
            className="font-mono text-[11px] sm:text-xs border border-black dark:border-white uppercase tracking-widest px-4 sm:px-5 py-2 sm:py-2.5 hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-all duration-300 active:scale-95"
            href="/CV.pdf">Descargar CV</a>
        </div>
      </div>

      <div className="clear-both" />
    </section>
  );
}
