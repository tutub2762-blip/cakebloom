import React from 'react';
import { motion } from 'framer-motion';

const menuItems = [
  {
    category: "Signature Cakes",
    title: "Artisanal Whole Cakes",
    description: "Elegant, multi-layered creations perfect for celebrations or a decadent weekend treat. Crafted with premium Belgian chocolate, fresh berries, and light Swiss meringue buttercream.",
    image: "/images/menu-cakes.jpg",
    items: ["Blush Velvet Dream", "Classic Vanilla Bean", "Dark Chocolate Raspberry", "Pistachio Rose"]
  },
  {
    category: "Fresh Pastries",
    title: "Flaky & Buttery",
    description: "Authentic French viennoiserie baked fresh every morning. Layer upon layer of butter and dough creating the perfect crisp outside and tender inside.",
    image: "/images/menu-pastries.jpg",
    items: ["Butter Croissant", "Pain au Chocolat", "Almond Croissant", "Seasonal Fruit Danish"]
  },
  {
    category: "Gourmet Cupcakes",
    title: "Bite-Sized Delight",
    description: "Delicate vanilla and chocolate sponges crowned with perfectly piped, not-too-sweet frosting. Finished with edible pearls and fresh fruit.",
    image: "/images/menu-cupcakes.jpg",
    items: ["Signature Pink Vanilla", "Salted Caramel", "Double Chocolate", "Lemon Meringue"]
  }
];

export function Menu() {
  return (
    <section id="menu" className="py-24 bg-secondary/30 relative">
      <div className="container mx-auto px-4 md:px-6">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <span className="text-primary font-medium tracking-widest uppercase text-sm mb-4 block">Our Offerings</span>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-6">
              The <span className="text-primary italic">Menu</span>
            </h2>
            <p className="text-muted-foreground text-lg">
              Discover our carefully curated selection of baked goods, made fresh daily with love and the finest ingredients.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 xl:gap-12">
          {menuItems.map((menu, index) => (
            <motion.div
              key={menu.category}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="group bg-card rounded-3xl overflow-hidden shadow-lg border border-border hover:shadow-xl transition-all duration-300 flex flex-col"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <img 
                  src={menu.image} 
                  alt={menu.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-4 py-1.5 rounded-full shadow-sm text-sm font-medium text-primary">
                  {menu.category}
                </div>
              </div>
              
              <div className="p-8 flex flex-col flex-grow">
                <h3 className="font-serif text-2xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
                  {menu.title}
                </h3>
                <p className="text-muted-foreground mb-6 text-sm leading-relaxed flex-grow">
                  {menu.description}
                </p>
                
                <div className="space-y-3 pt-6 border-t border-border">
                  {menu.items.map((item, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary/60"></div>
                      <span className="text-foreground text-sm font-medium">{item}</span>
                    </div>
                  ))}
                </div>
                
                <button className="mt-8 w-full bg-primary/10 text-primary hover:bg-primary hover:text-white py-3 rounded-xl font-medium transition-colors">
                  View Full Menu
                </button>
              </div>
            </motion.div>
          ))}
        </div>
        
      </div>
    </section>
  );
}
