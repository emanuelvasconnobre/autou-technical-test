import Link from "next/link";
import TechBadge from "../atoms/TechBadge";
import HeroSection from "../organisms/HeroSection";
import { ArrowRight } from "lucide-react";
import AboutSection from "../organisms/AboutSection";

type Props = {
  technologies: string[];
};

const HomePage = ({ technologies }: Props) => {
  return (
    <div className="relative">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-sky-900/20 via-slate-900/40 to-slate-900"></div>

      <HeroSection />

      <AboutSection technologies={technologies} />

      <section className="relative px-6 py-16">
        <div className="max-w-4xl mx-auto text-center">
          <div className="bg-gradient-to-r from-sky-500/10 to-indigo-500/10 backdrop-blur-sm rounded-3xl border border-white/10 p-12">
            <h2 className="text-xl min-sm:text-3xl font-bold text-white mb-6">
              Pronto para analizar seus emails?
            </h2>
            <p className="text-md min-sm:text-lg text-gray-300 mb-8">
              Suba o texto do seu email e deixe nossa IA determinar seu nível de
              produtividade.
            </p>
            <Link
              href="/chat"
              className="inline-flex items-center space-x-2 bg-gradient-to-r from-sky-600 to-indigo-600 text-white px-8 py-4 rounded-xl font-semibold hover:from-sky-500 hover:to-indigo-500 transition-all duration-300 hover:shadow-2xl hover:shadow-sky-500/25"
            >
              <span>Analisar email</span>
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
