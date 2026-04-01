export default function Footer() {
  return (
    <footer className="bg-dark-navy text-white py-12 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="text-xl font-display font-bold tracking-tighter flex items-center gap-1">
          XENON
          <span className="text-neon-green italic transform -skew-x-12 inline-block">~</span>
        </div>
        
        <div className="flex flex-wrap justify-center gap-8 text-sm text-gray-400">
          <a href="#" className="hover:text-neon-green transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-neon-green transition-colors">Terms of Service</a>
          <a href="#" className="hover:text-neon-green transition-colors">Cookie Settings</a>
          <a href="#" className="hover:text-neon-green transition-colors">Accessibility</a>
        </div>

        <div className="text-sm text-gray-500">
          © 2026 Xenon Bank. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
