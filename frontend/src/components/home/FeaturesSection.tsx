import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { featuredPlaces, photos } from "@/data/places";

const tiles = [
  {
    title: "Open water",
    text: "Falls and reservoirs you can reach in a morning.",
    image: photos.falls,
    path: "/explore?q=falls",
    className: "md:col-span-7 md:row-span-2 min-h-[420px]",
  },
  {
    title: "Plan the days",
    text: "A short route, not a packed itinerary.",
    image: photos.trail,
    path: "/planner",
    className: "md:col-span-5 min-h-[200px]",
  },
  {
    title: "Stay with someone local",
    text: "Homestays, silk, and guides from the same towns.",
    image: photos.stay,
    path: "/marketplace",
    className: "md:col-span-5 min-h-[200px]",
  },
  {
    title: featuredPlaces[2].name,
    text: featuredPlaces[2].description,
    image: featuredPlaces[2].image,
    path: "/explore?q=Betla",
    className: "md:col-span-4 min-h-[260px]",
  },
  {
    title: featuredPlaces[1].name,
    text: "Sunrise above the plateau.",
    image: featuredPlaces[1].image,
    path: "/explore?q=Netarhat",
    className: "md:col-span-4 min-h-[260px]",
  },
  {
    title: "The map",
    text: "Every place, placed.",
    image: photos.hills,
    path: "/map",
    className: "md:col-span-4 min-h-[260px]",
  },
];

const FeaturesSection = () => {
  const navigate = useNavigate();

  return (
    <section className="bg-background px-5 py-20">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 flex items-end justify-between gap-6">
          <div>
            <p className="text-xs uppercase tracking-[0.28em] text-muted-foreground">The plateau</p>
            <h2 className="mt-2 font-display text-4xl tracking-tight sm:text-5xl">A bento of places</h2>
          </div>
          <button
            onClick={() => navigate("/explore")}
            className="hidden text-sm text-muted-foreground underline-offset-4 hover:underline sm:block"
          >
            See all destinations
          </button>
        </div>

        <div className="grid grid-cols-1 gap-3 md:grid-cols-12">
          {tiles.map((tile, index) => (
            <motion.button
              key={tile.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ delay: index * 0.05 }}
              onClick={() => navigate(tile.path)}
              className={`group relative overflow-hidden rounded-3xl text-left ${tile.className}`}
            >
              <img
                src={tile.image}
                alt={tile.title}
                className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-[1.04]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-black/10" />
              <div className="relative flex h-full flex-col justify-end p-6 text-white">
                <h3 className="text-2xl font-medium tracking-tight">{tile.title}</h3>
                <p className="mt-1 max-w-sm text-sm text-white/75">{tile.text}</p>
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
