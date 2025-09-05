import { FC } from "react";

type TechBadgeProps = {
  name: string;
};

const TechBadge: FC<TechBadgeProps> = ({ name }) => (
  <span className="px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-sm text-gray-300 border border-white/20 hover:border-sky-400/50 transition-colors">
    {name}
  </span>
);

export default TechBadge;
