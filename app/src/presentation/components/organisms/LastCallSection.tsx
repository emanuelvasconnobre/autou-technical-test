import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { FC } from "react";
import SolutionLink from "../atoms/SolutionLink";

const LastCallSection: FC = () => (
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
        <SolutionLink href={"/chat"}>Analisar email</SolutionLink>
      </div>
    </div>
  </section>
);

export default LastCallSection;
