import Link from "next/link";
import { ArrowRight } from "lucide-react";
import SocialLinks from "../molecules/SocialLinks";
import { FC } from "react";
import SolutionLink from "../atoms/SolutionLink";

const HeroSection: FC = () => (
  <section className="relative px-6 py-12 min-sm:py-20">
    <div className="max-w-6xl mx-auto text-center">
      <div className="inline-block p-1 bg-gradient-to-r from-sky-500 to-indigo-500 rounded-full mb-6">
        <div className="bg-slate-900 rounded-full px-6 py-2">
          <span className="text-xs min-sm:text-sm text-sky-300 font-medium">
            Case técnico AutoU
          </span>
        </div>
      </div>

      <h1 className="text-3xl min-sm:text-5xl md:text-7xl font-bold text-white mb-8 leading-tight">
        <span className="block text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-indigo-400">
          EmailAnalyzer
        </span>
      </h1>

      <p className="text-lg min-sm:text-xl text-gray-300 mb-12 max-w-3xl mx-auto leading-relaxed">
        Um sistema inteligente que analisa o conteúdo de e-mails para
        identificar níveis de produtividade, fornece explicações detalhadas e
        sugere respostas automáticas utilizando tecnologias avançadas de IA.
      </p>

      <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
        <SolutionLink href={"/chat"}>Testar solução</SolutionLink>
        <SocialLinks />
      </div>
    </div>
  </section>
);

export default HeroSection;
