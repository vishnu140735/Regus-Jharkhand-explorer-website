import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ShoppingBag, Star, MapPin, Home } from "lucide-react";
import { photos } from "@/data/places";

const listings = [
  {
    id: 1,
    type: "artisan",
    name: "Tribal Dokra Art",
    provider: "Rajesh Kumar",
    price: "₹2,500",
    rating: 4.8,
    location: "Ranchi",
    image: photos.craft,
  },
  {
    id: 2,
    type: "homestay",
    name: "Forest View Cottage",
    provider: "Green Valley Homestays",
    price: "₹3,500/night",
    rating: 4.9,
    location: "Netarhat",
    image: photos.stay,
  },
  {
    id: 3,
    type: "guide",
    name: "Wildlife Safari Guide",
    provider: "Amit Singh",
    price: "₹1,500/day",
    rating: 5.0,
    location: "Betla",
    image: photos.trail,
  },
  {
    id: 4,
    type: "artisan",
    name: "Handwoven Tussar Silk",
    provider: "Weaver's Collective",
    price: "₹5,000",
    rating: 4.7,
    location: "Dumka",
    image: photos.craft,
  },
  {
    id: 5,
    type: "homestay",
    name: "Riverside Retreat",
    provider: "Nature's Nest",
    price: "₹2,800/night",
    rating: 4.6,
    location: "Dassam",
    image: photos.stay,
  },
  {
    id: 6,
    type: "guide",
    name: "Cultural Heritage Tour",
    provider: "Priya Sharma",
    price: "₹2,000/day",
    rating: 4.9,
    location: "Ranchi",
    image: photos.trail,
  },
];

import { useState } from "react";

const MarketplaceGrid = () => {
  const [activeFilter, setActiveFilter] = useState("All");

  const filteredListings =
    activeFilter === "All"
      ? listings
      : listings.filter((l) =>
          (activeFilter === "Artisans" && l.type === "artisan") ||
          (activeFilter === "Homestays" && l.type === "homestay") ||
          (activeFilter === "Guides" && l.type === "guide")
        );

  const handleAction = (listing) => {
    if (listing.type === "artisan") {
      alert(`Buy request for ${listing.name}`);
    } else if (listing.type === "homestay") {
      alert(`Reserve request for ${listing.name}`);
    } else if (listing.type === "guide") {
      alert(`Book request for ${listing.name}`);
    }
  };

  return (
    <div className="min-h-screen py-24 bg-gradient-to-b from-muted/20 to-background">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-earth bg-clip-text text-transparent">
              Local
            </span>{" "}
            Marketplace
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Connect with local artisans, book authentic homestays, and hire certified guides
          </p>
        </motion.div>

        {/* Filter Tabs */}
        <div className="flex justify-center mb-8">
          <div className="inline-flex gap-2 p-1 bg-muted rounded-lg">
            {["All", "Artisans", "Homestays", "Guides"].map((filter) => (
              <Button
                key={filter}
                variant={filter === activeFilter ? "default" : "ghost"}
                size="sm"
                className="px-6"
                onClick={() => setActiveFilter(filter)}
              >
                {filter}
              </Button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3 md:grid-cols-12">
          {filteredListings.map((listing, index) => (
            <motion.article
              key={listing.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className={`overflow-hidden rounded-3xl ${index === 0 ? "md:col-span-7" : "md:col-span-5"}`}
            >
              <div className="relative h-56">
                <img src={listing.image} alt={listing.name} className="h-full w-full object-cover" />
                <span className="absolute left-3 top-3 rounded-full bg-white/90 px-2 py-1 text-[10px] uppercase tracking-wider text-black">
                  {listing.type}
                </span>
              </div>
              <div className="px-1 py-4">
                <h3 className="text-lg font-medium">{listing.name}</h3>
                <p className="text-sm text-muted-foreground">by {listing.provider}</p>
                <div className="mt-3 flex items-center justify-between text-sm">
                  <span className="flex items-center gap-1">
                    <Star className="h-4 w-4 fill-current" />
                    {listing.rating}
                  </span>
                  <span className="flex items-center gap-1 text-muted-foreground">
                    <MapPin className="h-3 w-3" />
                    {listing.location}
                  </span>
                </div>
                <div className="mt-4 flex items-center justify-between">
                  <span className="text-lg">{listing.price}</span>
                  <Button size="sm" variant="outline" className="rounded-full" onClick={() => handleAction(listing)}>
                    {listing.type === "artisan" && <ShoppingBag className="mr-1 h-4 w-4" />}
                    {listing.type === "homestay" && <Home className="mr-1 h-4 w-4" />}
                    {listing.type === "guide" ? "Book" : listing.type === "artisan" ? "Buy" : "Reserve"}
                  </Button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MarketplaceGrid;