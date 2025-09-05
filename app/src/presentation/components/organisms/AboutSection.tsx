import TechBadge from "../atoms/TechBadge";

type Props = {
  technologies: string[];
};

const AboutSection = ({ technologies }: Props) => (
  <section className="relative px-6 py-16">
    <div className="max-w-6xl mx-auto">
      <div className="bg-gradient-to-r from-white/5 to-white/0 backdrop-blur-sm rounded-3xl border border-white/10 p-12">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-xl min-sm:text-3xl font-bold text-white mb-6">
              Sobre o projeto
            </h2>
            <p className="text-gray-300 leading-relaxed mb-6">
              Este projeto de avaliação técnica demonstra proficiência em
              desenvolvimento full-stack, integração de machine learning e uso
              de tecnologias web modernas. O sistema processa o conteúdo de
              e-mails com algoritmos avançados de NLP, gerando insights
              acionáveis.
            </p>
            <p className="text-gray-300 leading-relaxed">
              Construído com foco em escalabilidade e experiência do usuário, o
              aplicativo evidencia a capacidade de criar soluções prontas para
              produção que resolvem problemas reais de comunicação e
              produtividade no ambiente de negócios.
            </p>
          </div>
          <div>
            <h3 className="text-lg min-sm:text-xl font-semibold text-white mb-6">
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
);

export default AboutSection;
