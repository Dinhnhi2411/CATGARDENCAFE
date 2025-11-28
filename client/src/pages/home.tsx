import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import CatGallery from "@/components/CatGallery";
import Menu from "@/components/Menu";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import { Leaf } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden selection:bg-primary/20 selection:text-primary-foreground">
      <Navigation />
      
      <main>
        <Hero />
        
        {/* Transition Section */}
        <section className="py-16 bg-background relative z-10 -mt-10 rounded-t-[3rem] shadow-[0_-10px_40px_rgba(0,0,0,0.1)]">
          <div className="container mx-auto px-4 text-center">
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center justify-center p-3 bg-accent/20 text-secondary-foreground rounded-full mb-6"
            >
              <Leaf size={24} />
            </motion.div>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="font-serif text-3xl md:text-4xl font-bold mb-6 text-primary-foreground/80"
            >
              A peaceful retreat in the heart of the city
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="max-w-3xl mx-auto font-sans text-lg leading-relaxed text-muted-foreground"
            >
              We believe in the healing power of nature and the comfort of animal companionship. 
              Our garden is designed to be a sanctuary where you can unwind, enjoy a cup of 
              ethically sourced coffee, and spend time with our adoptable rescue cats.
            </motion.p>
          </div>
        </section>

        <CatGallery />
        <Menu />
        
        {/* Visit CTA */}
        <section id="visit" className="py-24 bg-primary text-primary-foreground relative overflow-hidden">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/wood-pattern.png')] opacity-10 mix-blend-multiply"></div>
          <div className="container mx-auto px-4 relative z-10 text-center">
            <h2 className="font-serif text-4xl md:text-5xl font-bold mb-8">Ready to Visit?</h2>
            <p className="font-sans text-xl mb-10 max-w-2xl mx-auto opacity-90">
              We recommend booking a table, especially on weekends. Walk-ins are welcome but subject to availability.
            </p>
            <button className="bg-white text-primary font-bold text-lg px-8 py-4 rounded-full hover:bg-accent hover:text-accent-foreground transition-colors shadow-lg transform hover:-translate-y-1 duration-300">
              Book Your Spot Now
            </button>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
}
