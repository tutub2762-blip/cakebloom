import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Sparkles, Coffee } from 'lucide-react';

export function About() {
  return (
    <section id="about" className="py-24 bg-background overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          
          {/* Image Side */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="w-full lg:w-1/2 relative"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl aspect-[4/5] max-w-md mx-auto">
              <img 
                src="/images/about.jpg" 
                alt="Cozy bakery interior" 
                className="w-full h-full object-cover"
              />
            </div>
            
            {/* Decorative Elements */}
            <div className="absolute -top-6 -right-6 w-32 h-32 bg-primary/20 rounded-full blur-2xl -z-10"></div>
            <div className="absolute -bottom-10 -left-10 w-48 h-48 bg-secondary rounded-full -z-10 border border-primary/10"></div>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="absolute -bottom-6 -right-6 bg-white p-6 rounded-2xl shadow-xl border border-primary/10"
            >
              <div className="flex items-center gap-4">
                <div className="bg-primary/10 p-3 rounded-full text-primary">
                  <Heart size={24} />
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground">Baked with Love</p>
                  <p className="text-xs text-muted-foreground">Every single day</p>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Text Side */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="w-full lg:w-1/2 flex flex-col justify-center"
          >
            <div className="flex items-center gap-2 text-primary font-medium mb-4">
              <Sparkles size={18} />
              <span className="tracking-widest uppercase text-sm">Our Story</span>
            </div>
            
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-6 leading-tight">
              A Taste of Paris in <span className="text-primary italic">Dubai</span>
            </h2>
            
            <p className="text-muted-foreground text-lg mb-6 leading-relaxed">
              At Cake Bloom, we believe that every celebration deserves a masterpiece. Born from a passion for authentic French patisserie and premium ingredients, our bakery brings you handcrafted delights that look as beautiful as they taste.
            </p>
            
            <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
              From our signature blush pink velvet cakes to delicate, flaky croissants, everything is baked fresh daily in our Jumeirah kitchen. We don't just bake desserts; we craft memories.
            </p>
            
            <div className="grid grid-cols-2 gap-6 mb-8">
              <div className="flex flex-col gap-2">
                <div className="text-primary">
                  <Heart size={28} />
                </div>
                <h4 className="font-semibold text-foreground text-lg">Premium Quality</h4>
                <p className="text-sm text-muted-foreground">Only the finest ingredients sourced globally.</p>
              </div>
              <div className="flex flex-col gap-2">
                <div className="text-primary">
                  <Coffee size={28} />
                </div>
                <h4 className="font-semibold text-foreground text-lg">Artisan Craft</h4>
                <p className="text-sm text-muted-foreground">Handcrafted by expert pastry chefs daily.</p>
              </div>
            </div>
            
            <div className="pt-4 border-t border-border">
              <p className="font-serif italic text-xl text-foreground mb-2">"The best cakes in Jumeirah, hands down."</p>
              <p className="text-sm text-muted-foreground">— Local Food Critic</p>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
