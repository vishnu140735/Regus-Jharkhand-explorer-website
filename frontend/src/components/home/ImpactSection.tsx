import { motion } from "framer-motion";
import { photos } from "@/data/places";

const notes = [
  { value: "2,500", label: "tons of carbon kept in the forest" },
  { value: "50+", label: "local jobs tied to each season" },
  { value: "32", label: "artisan households on the marketplace" },
  { value: "15k", label: "trees planted with bookings" },
];

const ImpactSection = () => {
  return (
    <section className="px-5 pb-24">
      <div className="mx-auto grid max-w-6xl overflow-hidden rounded-[2rem] bg-neutral-950 text-white md:grid-cols-2">
        <div className="relative min-h-[320px]">
          <img src={photos.forest} alt="Sal forest" className="absolute inset-0 h-full w-full object-cover" />
          <div className="absolute inset-0 bg-black/35" />
          <p className="absolute bottom-6 left-6 right-6 text-sm text-white/80">
            Travel that leaves the forest standing, and the money in the village.
          </p>
        </div>
        <div className="flex flex-col justify-between p-8 sm:p-10">
          <div>
            <p className="text-xs uppercase tracking-[0.28em] text-white/50">A small promise</p>
            <h2 className="mt-3 font-display text-4xl tracking-tight">Go, and leave the place better.</h2>
          </div>
          <div className="mt-10 grid grid-cols-2 gap-x-6 gap-y-8">
            {notes.map((note, index) => (
              <motion.div
                key={note.label}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
              >
                <p className="text-3xl font-medium">{note.value}</p>
                <p className="mt-1 text-sm text-white/60">{note.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ImpactSection;
