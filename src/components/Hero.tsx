import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative text-center px-4 pt-32 pb-20 overflow-hidden">
      {/* Ambient glow behind hero */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-[#FF9F0A]/[0.06] rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute top-20 left-1/3 w-[300px] h-[300px] bg-[#FF3B30]/[0.04] rounded-full blur-[120px] pointer-events-none" />

      <div className="relative animate-fade-up">
        <p className="text-[13px] font-semibold tracking-[0.2em] uppercase text-[#FF9F0A]/80 mb-8">
          Crowdsourced transit truth
        </p>

        <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-white/95 leading-[1.08] tracking-tight max-w-4xl mx-auto">
          Public transport doesn&apos;t just move people
          <br />
          <span className="text-gradient">
            bad predictions trap them.
          </span>
        </h1>

        <p className="text-base md:text-lg text-white/55 mt-10 max-w-lg mx-auto leading-relaxed">
          Apps say &ldquo;4 minutes.&rdquo; You wait 22.{" "}
          <span className="text-white/90 font-semibold">TrueWait</span>{" "}
          crowdsources the real wait times and maps where predictions fail.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mt-14">
          <Link
            href="/report"
            className="group relative px-8 py-4 bg-[#FF9F0A] hover:bg-[#FFB340] text-[#050510] font-bold text-sm rounded-xl btn-glow transition-all duration-300"
          >
            Report a Wait
            <svg className="inline-block w-4 h-4 ml-2 -mr-1 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </Link>
          <Link
            href="/map"
            className="px-8 py-4 glass glass-hover text-white/80 hover:text-white font-bold text-sm rounded-xl transition-all duration-300"
          >
            View the Map
          </Link>
        </div>
      </div>
    </section>
  );
}
