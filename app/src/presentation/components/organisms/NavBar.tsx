import Link from "next/link";
import { Mail } from "lucide-react";
import NavLink from "../atoms/NavLink";

const Navbar = () => {
  return (
    <nav className="sticky top-0 z-50 backdrop-blur-md bg-white/5 border-b border-white/10">
      <div className="max-w-6xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center space-x-2">
            <Mail className="w-6 h-6 min-sm:w-8 min-sm:h-8 text-sky-400" />
            <span className="text-sm min-sm:text-xl font-bold text-white ">EmailAnalyzer</span>
          </Link>
          <div className="flex space-x-6">
            <NavLink href="/">Home</NavLink>
            <NavLink href="/chat">Chat</NavLink>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
