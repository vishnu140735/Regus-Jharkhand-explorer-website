import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, MapPin } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { featuredPlaces, photos } from "@/data/places";

const words = ["waterfalls", "sal forests", "pilgrim towns", "quiet lakes"];

const HeroSection = () => {
  const navigate = useNavigate();
  const [wordIndex, setWordIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setWordIndex((current) => (current + 1) % words.length);
    }, 2400);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section className="relative min-h-screen overflow-hidden bg-neutral-950 text-white">
      <motion.img
        src={photos.valley}
        alt="Hills at first light"
        initial={{ scale: 1.08 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.8, ease: "easeOut" }}
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/25 to-black/80" />

      <div className="relative z-10 mx-auto flex min-h-screen max-w-6xl flex-col justify-end px-5 pb-10 pt-28">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-xs uppercase tracking-[0.35em] text-white/70"
        >
          Chotanagpur plateau
        </motion.p>

        <h1 className="mt-4 max-w-3xl font-display text-5xl font-medium leading-[0.95] tracking-tight sm:text-7xl">
          Wander through
          <span className="relative mt-2 block h-[1.05em] overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.span
                key={words[wordIndex]}
                initial={{ y: "110%" }}
                animate={{ y: "0%" }}
                exit={{ y: "-110%" }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="absolute left-0 text-white/90"
              >
                {words[wordIndex]}
              </motion.span>
            </AnimatePresence>
          </span>
        </h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.25 }}
          className="mt-6 max-w-md text-sm leading-relaxed text-white/75 sm:text-base"
        >
          A quieter way across Jharkhand: Hundru and Dassam, the sal roads into Betla, Netarhat at first light, and homestays between them.
        </motion.p>

        <div className="mt-8 flex items-center gap-6 text-sm">
          <button
            onClick={() => navigate("/explore")}
            className="inline-flex items-center gap-2 border-b border-white pb-1"
          >
            Start exploring
            <ArrowRight className="h-4 w-4" />
          </button>
          <button
            onClick={() => navigate("/planner")}
            className="text-white/70 hover:text-white"
          >
            Plan a route
          </button>
        </div>

        <div className="no-scrollbar mt-12 flex snap-x gap-3 overflow-x-auto pb-2">
          {featuredPlaces.map((place, index) => (
            <motion.button
              key={place.id}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.15 + index * 0.08 }}
              onClick={() => navigate(`/explore?q=${encodeURIComponent(place.name)}`)}
              className="group relative h-40 w-64 shrink-0 snap-start overflow-hidden rounded-2xl text-left"
            >
              <img
                src={place.image}
                alt={place.name}
                className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
              <div className="absolute bottom-3 left-3 right-3">
                <p className="flex items-center gap-1 text-[11px] uppercase tracking-[0.18em] text-white/70">
                  <MapPin className="h-3 w-3" />
                  {place.category.split("&")[0].trim()}
                </p>
                <p className="mt-1 text-lg font-medium">{place.name}</p>
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
