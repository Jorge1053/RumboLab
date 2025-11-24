// app/layout.jsx
import "./globals.css";

export const metadata = {
  title: "RumboLab – Tu brújula laboral en LATAM",
  description:
    "Descubre sueldos reales, tiempos de formación y experiencias laborales contadas por personas como tú.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body className="min-h-screen bg-[color:var(--background)] text-[color:var(--foreground)]">
        <div className="min-h-screen flex flex-col">
          <header className="border-b border-slate-200 bg-white/90 backdrop-blur">
            <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-sky-500 to-blue-600 flex items-center justify-center shadow-sm">
                  <span className="font-bold text-lg tracking-tight text-white">
                    R
                  </span>
                </div>
                <div className="flex flex-col leading-none">
                  <span className="font-semibold text-sm text-slate-900">
                    RumboLab
                  </span>
                  <span className="text-xs text-slate-500">
                    Tu brújula laboral en LATAM
                  </span>
                </div>
              </div>
              <nav className="hidden sm:flex items-center gap-4 text-sm text-slate-600">
                <a href="/" className="hover:text-slate-900 transition">
                  Inicio
                </a>
                <a href="#como-funciona" className="hover:text-slate-900 transition">
                  Cómo funciona
                </a>
                <a href="#carreras" className="hover:text-slate-900 transition">
                  Carreras
                </a>
              </nav>
            </div>
          </header>

          <main className="flex-1">{children}</main>

          <footer className="border-t border-slate-200 bg-slate-50 text-xs text-slate-500">
            <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
              <span>© {new Date().getFullYear()} RumboLab</span>
              <span>Construido para decisiones de vida más informadas.</span>
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}
