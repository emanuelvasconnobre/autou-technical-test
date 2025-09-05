import { FC } from "react";
import Link from "next/link";
import { ArrowRight, Github, Linkedin } from "lucide-react";
import Head from "next/head";

type TechBadgeProps = {
  name: string;
};

const TechBadge: FC<TechBadgeProps> = ({ name }) => {
  return (
    <span className="px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-sm text-gray-300 border border-white/20 hover:border-sky-400/50 transition-colors">
      {name}
    </span>
  );
};

const HomePage: FC = () => {
  const technologies: string[] = [
    "React",
    "Next.js",
    "Node.js",
    "Python",
    "FastAPI",
    "Pydantic",
    "Gemini LLM",
    "Natural Language Processing",
    "TypeScript",
    "Tailwind CSS",
    "API Integration",
  ];

  return (
    <div className="relative">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-sky-900/20 via-slate-900/40 to-slate-900"></div>

      <section className="relative px-6 py-20">
        <div className="max-w-6xl mx-auto text-center">
          <div className="inline-block p-1 bg-gradient-to-r from-sky-500 to-indigo-500 rounded-full mb-6">
            <div className="bg-slate-900 rounded-full px-6 py-2">
              <span className="text-sm text-sky-300 font-medium">
                Case técnico AutoU
              </span>
            </div>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold text-white mb-8 leading-tight">
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-indigo-400">
              EmailAnalyzer
            </span>
          </h1>

          <p className="text-xl text-gray-300 mb-12 max-w-3xl mx-auto leading-relaxed">
            Um sistema inteligente que analisa o conteúdo de e-mails para
            identificar níveis de produtividade, fornece explicações detalhadas
            e sugere respostas automáticas utilizando tecnologias avançadas de
            IA.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
            <Link
              href="/chat"
              className="group bg-gradient-to-r from-sky-600 to-indigo-600 text-white px-8 py-4 rounded-xl font-semibold hover:from-sky-500 hover:to-indigo-500 transition-all duration-300 flex items-center space-x-2 hover:shadow-2xl hover:shadow-sky-500/25"
            >
              <span>Testar solução</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <div className="flex space-x-4">
              <a
                href="https://github.com/emanuelvasconnobre"
                target="_blank"
                className="p-3 rounded-lg bg-white/5 backdrop-blur-sm border border-white/10 text-gray-300 hover:text-white hover:border-sky-400/50 transition-all"
              >
                <Github className="w-6 h-6" />
              </a>
              <a
                href="https://www.linkedin.com/in/emanuel-vasconcelos-404329201/"
                target="_blank"
                className="p-3 rounded-lg bg-white/5 backdrop-blur-sm border border-white/10 text-gray-300 hover:text-white hover:border-sky-400/50 transition-all"
              >
                <Linkedin className="w-6 h-6" />
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="relative px-6 py-16">
        <div className="max-w-6xl mx-auto">
          <div className="bg-gradient-to-r from-white/5 to-white/0 backdrop-blur-sm rounded-3xl border border-white/10 p-12">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl font-bold text-white mb-6">
                  Sobre o projeto
                </h2>
                <p className="text-gray-300 leading-relaxed mb-6">
                  Este projeto de avaliação técnica demonstra proficiência em
                  desenvolvimento full-stack, integração de machine learning e
                  uso de tecnologias web modernas. O sistema processa o conteúdo
                  de e-mails com algoritmos avançados de NLP, gerando insights
                  acionáveis.
                </p>
                <p className="text-gray-300 leading-relaxed">
                  Construído com foco em escalabilidade e experiência do
                  usuário, o aplicativo evidencia a capacidade de criar soluções
                  prontas para produção que resolvem problemas reais de
                  comunicação e produtividade no ambiente de negócios.
                </p>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-white mb-6">
                  Tecnologias usadas
                </h3>
                <div className="flex flex-wrap gap-3">
                  {technologies.map((tech, index) => (
                    <TechBadge key={index} name={tech} />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="relative px-6 py-16">
        <div className="max-w-4xl mx-auto text-center">
          <div className="bg-gradient-to-r from-sky-500/10 to-indigo-500/10 backdrop-blur-sm rounded-3xl border border-white/10 p-12">
            <h2 className="text-3xl font-bold text-white mb-6">
              Pronto para analizar seus emails?
            </h2>
            <p className="text-lg text-gray-300 mb-8">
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
