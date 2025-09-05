import { FC } from "react";
import Link from "next/link";
import { ArrowRight, Github, Linkedin } from "lucide-react";
import Head from "next/head";
import HomePage from "@/presentation/components/pages/HomePage";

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

const Page: FC = () => {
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
    <HomePage technologies={technologies} />
  );
};

export default Page;
