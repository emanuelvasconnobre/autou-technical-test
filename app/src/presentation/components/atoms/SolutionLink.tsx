import { ArrowRight } from "lucide-react";
import Link from "next/link";

type NavLinkProps = {
  href: string;
  children: React.ReactNode;
};

const SolutionLink = ({ href, children }: NavLinkProps) => {
  return (
    <Link
      href={href}
      className="group bg-gradient-to-r from-sky-600 to-indigo-600 text-white px-8 py-4 rounded-xl font-semibold hover:from-sky-500 hover:to-indigo-500 transition-all duration-300 flex items-center space-x-2 hover:shadow-2xl hover:shadow-sky-500/25"
    >
      <span>{children}</span>
      <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
    </Link>
  );
};

export default SolutionLink;
