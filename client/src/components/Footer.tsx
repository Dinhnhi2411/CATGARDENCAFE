import { motion } from "framer-motion";
import {
  Facebook,
  Instagram,
  Twitter,
  MapPin,
  Phone,
  Mail,
  Clock,
} from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-foreground text-background pt-20 pb-10">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-16">
          <div className="col-span-1 md:col-span-1">
            <h3 className="font-serif text-2xl font-bold mb-6 text-primary-foreground">
              Whisker's Garden
            </h3>
            <p className="font-sans text-background/70 leading-relaxed mb-6">
              A sanctuary for cats and coffee lovers alike. Come for the brews,
              stay for the mews.
            </p>
            <div className="flex gap-4">
              <a
                href="#"
                className="bg-background/10 p-2 rounded-full hover:bg-primary hover:text-white transition-colors"
              >
                <Instagram size={20} />
              </a>
              <a
                href="#"
                className="bg-background/10 p-2 rounded-full hover:bg-primary hover:text-white transition-colors"
              >
                <Facebook size={20} />
              </a>
              <a
                href="#"
                className="bg-background/10 p-2 rounded-full hover:bg-primary hover:text-white transition-colors"
              >
                <Twitter size={20} />
              </a>
            </div>
          </div>

          <div className="col-span-1">
            <h4 className="font-serif text-lg font-bold mb-6 text-primary-foreground">
              Visit Us
            </h4>
            <ul className="space-y-4 font-sans text-background/70">
              <li className="flex items-start gap-3">
                <MapPin className="mt-1 shrink-0 text-primary" size={18} />
                <span>
                  132 Lương Phú Village <br />
                  Ben Tre Province
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="shrink-0 text-primary" size={18} />
                <span>(+84)332 233 982</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="shrink-0 text-primary" size={18} />
                <span>whiskers.garden@gmail.com</span>
              </li>
            </ul>
          </div>

          <div className="col-span-1">
            <h4 className="font-serif text-lg font-bold mb-6 text-primary-foreground">
              Opening Hours
            </h4>
            <ul className="space-y-4 font-sans text-background/70">
              <li className="flex items-start gap-3">
                <Clock className="mt-1 shrink-0 text-primary" size={18} />
                <div>
                  <p className="font-bold text-white">Mon - Fri</p>
                  <p>8:00 AM - 7:00 PM</p>
                </div>
              </li>
              <li className="flex items-start gap-3 ml-7">
                <div>
                  <p className="font-bold text-white">Sat - Sun</p>
                  <p>9:00 AM - 8:00 PM</p>
                </div>
              </li>
            </ul>
          </div>

          <div className="col-span-1">
            <h4 className="font-serif text-lg font-bold mb-6 text-primary-foreground">
              Newsletter
            </h4>
            <p className="font-sans text-background/70 mb-4 text-sm">
              Subscribe to get updates on new cats and special events.
            </p>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="Your email"
                className="bg-background/10 border border-background/20 rounded-lg px-4 py-2 w-full text-sm focus:outline-none focus:border-primary text-white placeholder:text-white/30"
              />
              <button className="bg-primary text-white px-4 py-2 rounded-lg font-bold hover:bg-primary/90 transition-colors">
                Go
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-background/50 font-sans">
          <p>&copy; 2025 Whisker's Garden. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-white transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
