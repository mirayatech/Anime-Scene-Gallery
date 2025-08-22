import { motion } from "framer-motion";
import { ANIMATION_CONFIG } from "../lib/constant";
import { AnimeTitle } from "../lib/types";

type AnimeTitleTextProps = {
  title: AnimeTitle;
  onHover: (text: string) => void;
  onHoverEnd: () => void;
};

export const AnimeTitleText = ({
  title,
  onHover,
  onHoverEnd,
}: AnimeTitleTextProps) => (
  <motion.div
    className="transition-colors duration-300 hover:text-zinc-500 cursor-pointer flex flex-col justify-between h-full relative"
    animate={ANIMATION_CONFIG.initial}
    whileHover={ANIMATION_CONFIG.hover}
    transition={ANIMATION_CONFIG.transition}
    onMouseEnter={() => onHover(title.id)}
    onMouseMove={() => onHover(title.id)}
    onMouseLeave={onHoverEnd}
  >
    {/* Quote */}
    <p className="text-base sm:text-lg md:text-xl lg:text-2xl xl:text-3xl">
      {title.quote}
    </p>

    {/* Anime title aligned to bottom-right */}
    <p className="self-end text-sm sm:text-base text-zinc-500 mt-2">
      -{title.character}, {title.displayName}
    </p>
  </motion.div>
);
