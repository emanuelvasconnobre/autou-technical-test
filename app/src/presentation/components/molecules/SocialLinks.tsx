import { Github, Linkedin } from "lucide-react";

const SocialLinks = () => (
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
);

export default SocialLinks;
