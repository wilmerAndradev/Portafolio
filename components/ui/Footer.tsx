export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-white/5 bg-[#030712] py-8">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="font-space text-xs tracking-wider text-white/30">
          wilmerandrade.dev — {currentYear}
        </p>
        <p className="font-space text-xs tracking-wider text-white/30 text-center md:text-right">
          Diseñado y construido por Wilmer Andrade
        </p>
      </div>
    </footer>
  );
}
