import Link from "next/link";
import { useRouter } from "next/router";

type NavLinkProps = {
  href: string;
  children: React.ReactNode;
};

const NavLink = ({ href, children }: NavLinkProps) => {
  const router = useRouter();

  const isActive = router.pathname === href;

  return (
    <Link
      href={href}
      className={`text-xs min-sm:text-base px-4 py-2 rounded-lg transition-all ${
        isActive
          ? "bg-sky-600 text-white"
          : "text-gray-300 hover:text-white hover:bg-white/5"
      }`}
    >
      {children}
    </Link>
  );
};

export default NavLink;
