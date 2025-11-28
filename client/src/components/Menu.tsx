import { motion } from 'framer-motion';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Separator } from '@/components/ui/separator';

const menuItems = {
  coffee: [
    { name: 'Garden Latte', desc: 'Espresso, steamed milk, lavender syrup', price: '$5.50' },
    { name: 'Cat\'s Pajamas', desc: 'Cappuccino with chocolate dusting', price: '$4.75' },
    { name: 'Rustic Brew', desc: 'Pour-over single origin coffee', price: '$4.00' },
    { name: 'Purrfect Mocha', desc: 'Dark chocolate, espresso, whipped cream', price: '$5.75' },
  ],
  tea: [
    { name: 'Earl Grey Garden', desc: 'Black tea with bergamot and rose petals', price: '$4.50' },
    { name: 'Calming Chamomile', desc: 'Whole flower chamomile with honey', price: '$4.50' },
    { name: 'Green Whiskers', desc: 'Jasmine green tea', price: '$4.25' },
  ],
  treats: [
    { name: 'Paw Print Scones', desc: 'Blueberry scones with clotted cream', price: '$4.50' },
    { name: 'Cheesecake Slice', desc: 'New York style with berry compote', price: '$6.00' },
    { name: 'Fairy Bread', desc: 'Rustic sourdough with butter and sprinkles', price: '$3.50' },
  ]
};

export default function Menu() {
  return (
    <section id="menu" className="py-24 bg-muted/30">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-4">Garden Menu</h2>
          <p className="font-sans text-muted-foreground text-lg max-w-2xl mx-auto">
            Organic, locally sourced, and made with love. Enjoy our selection while you relax.
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto bg-card rounded-xl shadow-sm border border-border p-6 md:p-10">
          <Tabs defaultValue="coffee" className="w-full">
            <div className="flex justify-center mb-8">
              <TabsList className="grid w-full md:w-[400px] grid-cols-3 bg-muted p-1 rounded-full">
                <TabsTrigger value="coffee" className="rounded-full font-serif data-[state=active]:bg-white data-[state=active]:shadow-sm">Coffee</TabsTrigger>
                <TabsTrigger value="tea" className="rounded-full font-serif data-[state=active]:bg-white data-[state=active]:shadow-sm">Tea</TabsTrigger>
                <TabsTrigger value="treats" className="rounded-full font-serif data-[state=active]:bg-white data-[state=active]:shadow-sm">Treats</TabsTrigger>
              </TabsList>
            </div>

            {Object.entries(menuItems).map(([category, items]) => (
              <TabsContent key={category} value={category} className="mt-0">
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4 }}
                  className="grid gap-6"
                >
                  {items.map((item, idx) => (
                    <div key={idx} className="group">
                      <div className="flex justify-between items-baseline mb-1">
                        <h3 className="font-serif text-xl font-bold text-foreground group-hover:text-primary transition-colors">{item.name}</h3>
                        <span className="font-bold text-lg text-primary">{item.price}</span>
                      </div>
                      <div className="w-full border-b border-dashed border-muted-foreground/20 mb-2" />
                      <p className="font-sans text-muted-foreground text-sm italic">{item.desc}</p>
                    </div>
                  ))}
                </motion.div>
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </div>
    </section>
  );
}
