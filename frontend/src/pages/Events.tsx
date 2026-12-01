import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { motion } from "framer-motion";
import { CalendarPlus, MapPin } from "lucide-react";
import { photos } from "@/data/places";

type Festival = {
  name: string;
  type: string;
  group: "Cultural" | "Tribal" | "Adventure" | "Religious";
  description: string;
  date: string;
  location: string;
  expected: string;
  image: string;
};

const events: Festival[] = [
  {
    name: "Sarhul Festival",
    type: "Cultural",
    group: "Cultural",
    description: "Spring festival celebrating nature and the first harvest.",
    date: "March 24-26, 2026",
    location: "Ranchi",
    expected: "50,000+",
    image: photos.forest,
  },
  {
    name: "Chhath Puja",
    type: "Religious",
    group: "Religious",
    description: "Riverbank worship of the sun, with fasting and offerings at dusk.",
    date: "November 5, 2026",
    location: "Ranchi and riverbanks statewide",
    expected: "80,000+",
    image: photos.sunset,
  },
  {
    name: "Jharkhand Tribal Festival",
    type: "Cultural",
    group: "Tribal",
    description: "World Tribal Day with music, dance, art, food, and conversation.",
    date: "August 9-10, 2026",
    location: "Ranchi",
    expected: "25,000+",
    image: photos.craft,
  },
  {
    name: "Karam Festival",
    type: "Tribal",
    group: "Tribal",
    description: "Harvest festival honoring the Karam tree, with dance and song.",
    date: "September 15, 2026",
    location: "Lohardaga, Gumla",
    expected: "20,000+",
    image: photos.valley,
  },
  {
    name: "Sohrai Festival",
    type: "Tribal",
    group: "Tribal",
    description: "Cattle and harvest rites, and the famous Sohrai wall paintings.",
    date: "November 2-5, 2026",
    location: "Santhal Pargana & Hazaribagh",
    expected: "15,000+",
    image: photos.hills,
  },
  {
    name: "Patratu Adventure Festival",
    type: "Adventure",
    group: "Adventure",
    description: "Water sports, mountain biking, and cultural evenings at the lake.",
    date: "September 7-9, 2026",
    location: "Patratu Lake Resort, Ramgarh",
    expected: "10,000+",
    image: photos.lake,
  },
  {
    name: "Bhagta Parab",
    type: "Tribal",
    group: "Tribal",
    description: "A festival of physical feats, Chhau dance, and daring rituals.",
    date: "April 18-20, 2026",
    location: "Tamar region",
    expected: "10,000+",
    image: photos.trail,
  },
  {
    name: "Adivasi Mahakumbh Mela",
    type: "Tribal",
    group: "Tribal",
    description: "A grand tribal gathering of cultural exchange in Palamau.",
    date: "February 16-18, 2026",
    location: "Palamau",
    expected: "8,000+",
    image: photos.wildlife,
  },
  {
    name: "Hazaribagh Festival",
    type: "Cultural",
    group: "Cultural",
    description: "Folk theatre, crafts, and town fairs.",
    date: "February 12-14, 2026",
    location: "Hazaribagh",
    expected: "6,000+",
    image: photos.street,
  },
  {
    name: "Netarhat Tribal Festival",
    type: "Tribal",
    group: "Tribal",
    description: "Traditional performances on the plateau at Netarhat.",
    date: "May 28-30, 2026",
    location: "Netarhat",
    expected: "5,000+",
    image: photos.sunset,
  },
  {
    name: "Bandna Festival",
    type: "Tribal",
    group: "Tribal",
    description: "Songs and rituals held to honor cattle across rural Jharkhand.",
    date: "October 29, 2026",
    location: "Rural Jharkhand",
    expected: "5,000+",
    image: photos.elephant,
  },
  {
    name: "Rajrappa Dance Festival",
    type: "Cultural",
    group: "Cultural",
    description: "Folk and tribal dance, music, and food beside the temple.",
    date: "January 26-27, 2026",
    location: "Rajrappa temple, Ramgarh",
    expected: "4,000+",
    image: photos.shrine,
  },
  {
    name: "Jani Shikar",
    type: "Tribal",
    group: "Tribal",
    description: "A women's hunt held once every twelve years, recalling a Kurukh victory.",
    date: "Next: 2031",
    location: "Rohtas Garh",
    expected: "3,000+",
    image: photos.forest,
  },
  {
    name: "World Tourism Day",
    type: "Cultural",
    group: "Cultural",
    description: "Music, food, and short adventures held to welcome visitors.",
    date: "September 27, 2026",
    location: "Ranchi",
    expected: "2,000+",
    image: photos.city,
  },
];

const filters = ["All", "Cultural", "Tribal", "Adventure", "Religious"] as const;

function createICS(event: Festival) {
  const dateRegex = /([A-Za-z]+) (\d+)(?:-(\d+))?, (\d{4})/;
  const match = event.date.match(dateRegex);
  if (!match) return null;
  const month = match[1];
  const startDay = match[2];
  const endDay = match[3] || match[2];
  const year = match[4];
  const monthNum = new Date(`${month} 1, 2000`).getMonth() + 1;
  const pad = (n: string) => n.toString().padStart(2, "0");
  const startDate = `${year}${pad(String(monthNum))}${pad(startDay)}T090000`;
  const endDate = `${year}${pad(String(monthNum))}${pad(endDay)}T180000`;
  return `BEGIN:VCALENDAR\nVERSION:2.0\nBEGIN:VEVENT\nSUMMARY:${event.name}\nDESCRIPTION:${event.description}\nLOCATION:${event.location}\nDTSTART:${startDate}\nDTEND:${endDate}\nEND:VEVENT\nEND:VCALENDAR`;
}

function addToCalendar(event: Festival) {
  const ics = createICS(event);
  if (!ics) {
    window.alert("Calendar export is not available for this date.");
    return;
  }
  const blob = new Blob([ics.replace(/\n/g, "\r\n")], { type: "text/calendar" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `${event.name.replace(/\s+/g, "_")}.ics`;
  document.body.appendChild(link);
  link.click();
  setTimeout(() => {
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }, 100);
}

const Events = () => {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");
  const [params] = useSearchParams();
  const query = (params.get("q") || "").trim().toLowerCase();

  const visible = useMemo(() => {
    const byGroup = filter === "All" ? events : events.filter((event) => event.group === filter);
    if (!query) return byGroup;
    return byGroup.filter((event) => `${event.name} ${event.location}`.toLowerCase().includes(query));
  }, [filter, query]);

  const featured = visible[0];
  const rest = visible.slice(1);

  return (
    <div className="min-h-screen bg-background px-5 pb-20 pt-24">
      <div className="mx-auto max-w-6xl">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
          <p className="text-xs uppercase tracking-[0.28em] text-muted-foreground">Events</p>
          <h1 className="mt-2 text-5xl font-medium tracking-tight">Festivals on the plateau.</h1>
          <p className="mt-3 max-w-xl text-muted-foreground">
            Harvest rites, riverbank prayers, and town fairs. Save a date, then plan the drive.
          </p>
        </motion.div>

        <div className="mt-8 flex flex-wrap gap-2">
          {filters.map((item) => (
            <button
              key={item}
              onClick={() => setFilter(item)}
              className={`rounded-full px-4 py-1.5 text-sm transition ${
                filter === item
                  ? "bg-foreground text-background"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        {featured && (
          <motion.article
            key={featured.name}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="relative mt-8 min-h-[420px] overflow-hidden rounded-3xl"
          >
            <img src={featured.image} alt={featured.name} className="absolute inset-0 h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-black/10" />
            <div className="relative flex min-h-[420px] flex-col justify-end p-6 text-white sm:p-8">
              <p className="text-xs uppercase tracking-[0.2em] text-white/70">{featured.type}</p>
              <h2 className="mt-2 text-4xl font-medium tracking-tight">{featured.name}</h2>
              <p className="mt-2 max-w-lg text-sm text-white/80">{featured.description}</p>
              <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-white/75">
                <span>{featured.date}</span>
                <span className="inline-flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5" />
                  {featured.location}
                </span>
                <span>{featured.expected} expected</span>
              </div>
              <button
                onClick={() => addToCalendar(featured)}
                className="mt-6 inline-flex w-fit items-center gap-2 rounded-full bg-white px-4 py-2 text-sm text-black"
              >
                <CalendarPlus className="h-4 w-4" />
                Add to calendar
              </button>
            </div>
          </motion.article>
        )}

        <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {rest.map((event, index) => (
            <motion.article
              key={event.name}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: Math.min(index, 6) * 0.04 }}
              className="overflow-hidden rounded-3xl"
            >
              <div className="relative h-52">
                <img src={event.image} alt={event.name} className="h-full w-full object-cover" />
                <span className="absolute left-3 top-3 rounded-full bg-white/90 px-2 py-1 text-[10px] uppercase tracking-wider text-black">
                  {event.type}
                </span>
              </div>
              <div className="px-1 py-4">
                <p className="flex items-center gap-1 text-xs text-muted-foreground">
                  <MapPin className="h-3 w-3" />
                  {event.location}
                </p>
                <h3 className="mt-1 text-lg font-medium">{event.name}</h3>
                <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">{event.description}</p>
                <div className="mt-4 flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">{event.date}</span>
                  <button
                    onClick={() => addToCalendar(event)}
                    className="inline-flex items-center gap-1 rounded-full border border-border px-3 py-1 text-xs"
                  >
                    <CalendarPlus className="h-3.5 w-3.5" />
                    Save
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {visible.length === 0 && (
          <p className="mt-10 text-muted-foreground">No festivals in this group yet.</p>
        )}
      </div>
    </div>
  );
};

export default Events;
