import { motion } from "framer-motion";
import { useMemo } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { MapPin } from "lucide-react";
import { categories, destinations, featuredPlaces } from "@/data/places";

const ExploreGrid = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const query = useMemo(() => {
    const q = new URLSearchParams(location.search).get("q") || "";
    return q.toLowerCase();
  }, [location.search]);

  const filtered = useMemo(() => {
    if (!query) return destinations;
    return destinations.filter((place) =>
      [place.name, place.description, place.category].some((value) => value.toLowerCase().includes(query))
    );
  }, [query]);

  const openMap = (name: string) => navigate(`/map?name=${encodeURIComponent(name)}`);

  return (
    <div className="min-h-screen bg-background px-5 pb-20 pt-24">
      <div className="mx-auto max-w-6xl">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
          <p className="text-xs uppercase tracking-[0.28em] text-muted-foreground">Explore</p>
          <h1 className="mt-2 text-5xl font-medium tracking-tight">Places worth the drive.</h1>
          <p className="mt-3 max-w-xl text-muted-foreground">
            Slide through a region, or search for one name. Every photo opens that place on the map.
          </p>
          {query && (
            <p className="mt-3 text-sm text-muted-foreground">
              {filtered.length} matches for “{query}”
            </p>
          )}
        </motion.div>

        {!query && (
          <div className="mt-10 grid grid-cols-1 gap-3 md:grid-cols-12">
            {featuredPlaces.slice(0, 4).map((place, index) => (
              <button
                key={place.id}
                onClick={() => openMap(place.name)}
                className={`group relative min-h-[240px] overflow-hidden rounded-3xl text-left ${
                  index === 0 ? "md:col-span-7 md:min-h-[420px]" : "md:col-span-5"
                }`}
              >
                <img src={place.image} alt={place.name} className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-black/10" />
                <div className="absolute bottom-5 left-5 right-5 text-white">
                  <p className="text-xs uppercase tracking-[0.2em] text-white/70">{place.category}</p>
                  <h2 className="mt-1 text-2xl font-medium">{place.name}</h2>
                  <p className="mt-1 max-w-md text-sm text-white/75">{place.description}</p>
                </div>
              </button>
            ))}
          </div>
        )}

        <div className="mt-14 space-y-12">
          {(query ? ["Results"] : categories).map((category) => {
            const places = query
              ? filtered
              : destinations.filter((place) => place.category === category);
            if (!places.length) return null;
            return (
              <section key={category}>
                <div className="mb-4 flex items-baseline justify-between">
                  <h2 className="text-xl font-medium tracking-tight">{category}</h2>
                  <span className="text-xs text-muted-foreground">{places.length}</span>
                </div>
                <div className="no-scrollbar -mx-5 flex snap-x gap-3 overflow-x-auto px-5 pb-2">
                  {places.map((place, index) => (
                    <motion.button
                      key={place.id}
                      initial={{ opacity: 0, x: 24 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: Math.min(index, 6) * 0.04 }}
                      onClick={() => openMap(place.name)}
                      className="group w-[78vw] shrink-0 snap-start overflow-hidden rounded-3xl text-left sm:w-80"
                    >
                      <div className="relative h-52">
                        <img src={place.image} alt={place.name} className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
                        {place.vrAvailable && (
                          <span className="absolute left-3 top-3 rounded-full bg-white/90 px-2 py-1 text-[10px] uppercase tracking-wider text-black">
                            Walkthrough
                          </span>
                        )}
                      </div>
                      <div className="px-1 py-3">
                        <p className="flex items-center gap-1 text-xs text-muted-foreground">
                          <MapPin className="h-3 w-3" />
                          Jharkhand
                        </p>
                        <h3 className="mt-1 text-lg font-medium">{place.name}</h3>
                        <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">{place.description}</p>
                      </div>
                    </motion.button>
                  ))}
                </div>
              </section>
            );
          })}
          {query && filtered.length === 0 && (
            <p className="text-muted-foreground">Nothing matches that search. Try a town, a fall, or a park.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default ExploreGrid;
