import { Mail, MapPin } from "lucide-react";
import Mark from "@/components/brand/Mark";
import FeedbackForm from "./FeedbackForm";

const Footer = () => {
  return (
    <footer className="bg-gradient-to-b from-muted/30 to-muted/50 border-t">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="mb-4 flex items-center space-x-2">
              <Mark className="h-7 w-7 text-primary" />
              <span className="font-display text-2xl">Regus</span>
            </div>
            <p className="text-muted-foreground">
              A field guide to the Chotanagpur plateau: forests, falls, festivals,
              and the households that host you. Money stays with guides, weavers,
              and homestays in the same towns you visit.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-3">About Us</h3>
            <ul className="space-y-2 text-muted-foreground">
              <li>Our Mission: Sustainable eco-tourism for Jharkhand</li>
              <li>Community First: Support local artisans and homestays</li>
              <li>Conservation: Protect forests and biodiversity</li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-3">Contact Us</h3>
            <ul className="space-y-3 text-muted-foreground">
              <li className="flex items-start space-x-2">
                <Mail className="mt-0.5 h-4 w-4 text-primary" />
                <span>hello@regusjharkhand.in</span>
              </li>
              <li className="flex items-start space-x-2">
                <MapPin className="mt-0.5 h-4 w-4 text-primary" />
                <span>Ranchi, Jharkhand, India</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Feedback Section */}
        <div className="mt-10 pt-6 border-t flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="w-full md:w-1/2">
            <h3 className="text-lg font-semibold mb-2 text-primary">Feedback</h3>
            <FeedbackForm />
          </div>
          <div className="text-sm text-muted-foreground flex flex-col md:flex-row items-center gap-2 md:gap-4">
            <p>© {new Date().getFullYear()} Regus. The plateau, taken slowly.</p>
            <div className="flex items-center gap-4">
              <a className="hover:text-foreground" href="#">Privacy</a>
              <a className="hover:text-foreground" href="#">Terms</a>
              <a className="hover:text-foreground" href="#">Support</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;








