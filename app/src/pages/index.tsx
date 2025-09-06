import { FC } from "react";
import HomePage from "@/presentation/components/pages/HomePage";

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
