import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import Features from "./components/Features.jsx";
import About from "./components/About.jsx";
import LatestNews from "./components/LatestNews.jsx";
import Gallery from "./components/Gallery.jsx";
import DataSection from "./components/DataSection.jsx";
import DataTableSection from "./components/DataTableSection.jsx";
import ContactForm from "./components/ContactForm.jsx";
import Footer from "./components/Footer.jsx";
import { useTheme } from "./context/ThemeContext.jsx";

export default function App() {
  const { theme } = useTheme();

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <div className="absolute inset-0 -z-10 bg-linear-to-b from-white to-slate-50 dark:from-slate-950 dark:to-slate-950" />
   
      <Navbar />
      <main className="mx-auto w-full max-w-6xl px-4">
        <Hero />
        <Features />
        <About />
        <LatestNews />
        <Gallery />
        <DataSection />
        <DataTableSection />
        <ContactForm />
      </main>
      <Footer />

      <div
        style={{ opacity: theme === "dark" ? 0.9 : 1 }}
        className="fixed bottom-4 right-4 rounded-full bg-white/80 px-3 py-2 text-xs shadow backdrop-blur dark:bg-slate-900/70"
      >
        Theme: <span className="font-semibold">{theme}</span>
      </div>
    </div>
  );
}
