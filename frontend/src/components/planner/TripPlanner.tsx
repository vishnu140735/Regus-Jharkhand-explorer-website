import { useState } from "react";
import { motion } from "framer-motion";
import { photos } from "@/data/places";
import { toast } from "@/components/ui/use-toast";

const preferences = [
  { id: "nature", label: "Nature & wildlife" },
  { id: "adventure", label: "Adventure" },
  { id: "culture", label: "Culture & heritage" },
  { id: "spirituality", label: "Spirituality" },
  { id: "photography", label: "Photography" },
  { id: "tribal", label: "Tribal life" },
];

type Itinerary = {
  title: string;
  duration: string;
  travelers: string;
  budget: string;
  highlights: string[];
  recommendations: string[];
};

const TripPlanner = () => {
  const [selectedPreferences, setSelectedPreferences] = useState<string[]>([]);
  const [formData, setFormData] = useState({
    duration: "",
    travelers: "",
    budget: "",
  });
  const [generatedItinerary, setGeneratedItinerary] = useState<Itinerary | null>(null);

  const togglePreference = (id: string) => {
    setSelectedPreferences((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const generateItinerary = () => {
    if (selectedPreferences.length === 0) {
      toast({
        title: "Choose a preference",
        description: "Pick at least one kind of day before generating a route.",
        variant: "destructive",
      });
      return;
    }

    setGeneratedItinerary({
      title: "A quiet route through Jharkhand",
      duration: formData.duration || "5 days",
      travelers: formData.travelers || "2",
      budget: formData.budget || "Flexible",
      highlights: [
        "Day 1 — Ranchi. Rock Garden, then Tagore Hill at dusk.",
        "Day 2 — Hundru and Jonha, with the afternoon kept open.",
        "Day 3 — Betla. A morning safari and a slow forest road back.",
        "Day 4 — A village stay, craft, and an evening of music.",
        "Day 5 — Netarhat at sunrise, then the road home.",
      ],
      recommendations: [
        "October to March is the easiest season on the plateau.",
        "Pack a light layer for Netarhat mornings.",
        "A homestay keeps the route closer to the towns you pass.",
      ],
    });

    toast({
      title: "Route ready",
      description: "Your days are sketched on the right.",
    });
  };

  return (
    <div className="min-h-screen bg-background px-5 pb-20 pt-24">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
          <p className="text-xs uppercase tracking-[0.28em] text-muted-foreground">Plan a trip</p>
          <h1 className="mt-2 text-5xl font-medium tracking-tight">A few days, not a checklist.</h1>
          <p className="mt-3 max-w-md text-muted-foreground">
            Tell us the pace, the company, and what you came for. The route stays short on purpose.
          </p>

          <div className="mt-8 flex flex-wrap gap-2">
            {preferences.map((preference) => {
              const active = selectedPreferences.includes(preference.id);
              return (
                <button
                  key={preference.id}
                  onClick={() => togglePreference(preference.id)}
                  className={`rounded-full border px-4 py-1.5 text-sm transition ${
                    active
                      ? "border-foreground bg-foreground text-background"
                      : "border-border text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {preference.label}
                </button>
              );
            })}
          </div>

          <div className="mt-8 max-w-md space-y-5">
            <label className="block text-sm">
              How long
              <input
                value={formData.duration}
                onChange={(event) => setFormData({ ...formData, duration: event.target.value })}
                placeholder="5 days"
                className="mt-2 w-full border-b border-border bg-transparent py-2 outline-none focus:border-foreground"
              />
            </label>
            <label className="block text-sm">
              Travelers
              <input
                type="number"
                min={1}
                value={formData.travelers}
                onChange={(event) => setFormData({ ...formData, travelers: event.target.value })}
                placeholder="2"
                className="mt-2 w-full border-b border-border bg-transparent py-2 outline-none focus:border-foreground"
              />
            </label>
            <label className="block text-sm">
              Budget, in rupees
              <input
                value={formData.budget}
                onChange={(event) => setFormData({ ...formData, budget: event.target.value })}
                placeholder="20000–30000"
                className="mt-2 w-full border-b border-border bg-transparent py-2 outline-none focus:border-foreground"
              />
            </label>
          </div>

          <button
            onClick={generateItinerary}
            className="mt-8 rounded-full bg-foreground px-6 py-3 text-sm text-background"
          >
            Sketch the route
          </button>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
          {generatedItinerary ? (
            <div>
              <div className="relative min-h-[240px] overflow-hidden rounded-3xl">
                <img src={photos.trail} alt="A forest road" className="absolute inset-0 h-full w-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-black/15" />
                <div className="relative flex min-h-[240px] flex-col justify-end p-6 text-white">
                  <p className="text-xs uppercase tracking-[0.2em] text-white/70">{generatedItinerary.duration}</p>
                  <h2 className="mt-2 text-3xl font-medium tracking-tight">{generatedItinerary.title}</h2>
                  <p className="mt-2 text-sm text-white/75">
                    {generatedItinerary.travelers} travelers · {generatedItinerary.budget}
                  </p>
                </div>
              </div>

              <ol className="mt-6 space-y-4">
                {generatedItinerary.highlights.map((day, index) => (
                  <li key={day} className="flex gap-4 border-b border-border pb-4 text-sm">
                    <span className="text-muted-foreground">{String(index + 1).padStart(2, "0")}</span>
                    <span>{day}</span>
                  </li>
                ))}
              </ol>

              <div className="mt-6">
                <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Before you leave</p>
                <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
                  {generatedItinerary.recommendations.map((tip) => (
                    <li key={tip}>{tip}</li>
                  ))}
                </ul>
              </div>
            </div>
          ) : (
            <div className="relative min-h-[520px] overflow-hidden rounded-3xl">
              <img src={photos.valley} alt="Hills in the morning" className="absolute inset-0 h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-black/20" />
              <div className="absolute bottom-8 left-8 right-8 text-white">
                <p className="text-xs uppercase tracking-[0.2em] text-white/70">Your route</p>
                <h2 className="mt-2 text-4xl font-medium tracking-tight">It appears here.</h2>
                <p className="mt-2 max-w-sm text-sm text-white/75">
                  Choose what you want from the days, then sketch a route across the plateau.
                </p>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default TripPlanner;
