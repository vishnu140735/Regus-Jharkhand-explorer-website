import { useNavigate } from "react-router-dom";

const seasons = [
  { name: "Sarhul", when: "Spring", note: "Sal flowers open the year in Ranchi and the villages around it." },
  { name: "Karma", when: "After the rains", note: "Song and circle dance around a Karam branch in Gumla and Lohardaga." },
  { name: "Sohrai", when: "Harvest", note: "Cattle are honoured, and Hazaribagh walls are painted overnight." },
  { name: "Tusu", when: "Winter", note: "Harvest songs close the year across the plateau." },
];

const SeasonStrip = () => {
  const navigate = useNavigate();

  return (
    <section className="bg-background px-5 py-16">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 flex items-end justify-between gap-6">
          <div>
            <p className="text-xs uppercase tracking-[0.28em] text-muted-foreground">The year on the plateau</p>
            <h2 className="mt-2 font-display text-4xl tracking-tight sm:text-5xl">Festivals that keep the calendar</h2>
          </div>
          <button
            onClick={() => navigate("/events")}
            className="hidden text-sm text-muted-foreground underline-offset-4 hover:underline sm:block"
          >
            See the full year
          </button>
        </div>
        <div className="sohrai-rule mb-6 rounded-full" />
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {seasons.map((season) => (
            <button
              key={season.name}
              onClick={() => navigate(`/events?q=${encodeURIComponent(season.name)}`)}
              className="rounded-3xl border border-border bg-card p-5 text-left transition hover:-translate-y-0.5 hover:border-earth"
            >
              <p className="text-[11px] uppercase tracking-[0.22em] text-earth">{season.when}</p>
              <p className="mt-3 font-display text-3xl">{season.name}</p>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{season.note}</p>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SeasonStrip;
