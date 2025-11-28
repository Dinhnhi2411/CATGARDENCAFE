import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import cat1 from '@assets/generated_images/cute_ginger_cat_playing_with_a_butterfly_in_a_garden.png';
import cat2 from '@assets/generated_images/fluffy_white_cat_sleeping_on_a_wooden_chair_outdoors.png';
import cat3 from '@assets/generated_images/calico_cat_climbing_a_wooden_scratching_post.png';

const cats = [
  {
    id: 1,
    name: 'Ginger',
    role: 'Chief Greeter',
    desc: 'Loves butterflies and sunny spots.',
    image: cat1,
    tags: ['Playful', 'Friendly']
  },
  {
    id: 2,
    name: 'Snowball',
    role: 'Nap Expert',
    desc: 'Can sleep through anything. Loves chin scratches.',
    image: cat2,
    tags: ['Calm', 'Cuddly']
  },
  {
    id: 3,
    name: 'Patches',
    role: 'Adventurer',
    desc: 'Always climbing something. Watch your snacks!',
    image: cat3,
    tags: ['Active', 'Curious']
  }
];

export default function CatGallery() {
  return (
    <section id="cats" className="py-24 bg-background relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-secondary/20 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-4">Meet Our Residents</h2>
          <p className="font-sans text-muted-foreground text-lg max-w-2xl mx-auto">
            All our cats are rescues looking for love. Come say hello, play a bit, and maybe find your new best friend.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {cats.map((cat, index) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
            >
              <Card className="overflow-hidden border-none shadow-lg bg-card hover:shadow-xl transition-shadow duration-300 group h-full flex flex-col">
                <div className="relative h-80 overflow-hidden">
                  <motion.img 
                    src={cat.image} 
                    alt={cat.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                    <p className="text-white font-sans italic text-sm">{cat.desc}</p>
                  </div>
                </div>
                <CardContent className="p-6 flex-grow flex flex-col justify-between relative bg-white/50 dark:bg-black/20 backdrop-blur-sm">
                  <div>
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="font-serif text-2xl font-bold text-foreground">{cat.name}</h3>
                      <span className="text-xs font-bold uppercase tracking-wider text-primary/80 bg-primary/10 px-2 py-1 rounded-sm">
                        {cat.role}
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-2 mt-4">
                      {cat.tags.map(tag => (
                        <Badge key={tag} variant="secondary" className="bg-secondary/50 hover:bg-secondary/70 text-secondary-foreground border-none">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
