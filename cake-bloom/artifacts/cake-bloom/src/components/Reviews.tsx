import React from 'react';
import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

const reviews = [
  {
    name: "Sarah Ahmed",
    rating: 5,
    text: "Absolutely stunning cakes! The blush velvet cake I ordered for my sister's bridal shower was not only gorgeous but tasted incredibly fresh. Will definitely return.",
    date: "2 weeks ago"
  },
  {
    name: "Mohammed R.",
    rating: 5,
    text: "The croissants here are the closest I've found to Paris in Dubai. Perfectly flaky and buttery. The ambiance of the shop is also beautifully designed.",
    date: "1 month ago"
  },
  {
    name: "Elena V.",
    rating: 4,
    text: "Beautiful patisserie! The macarons are to die for, especially the rose flavor. A bit pricey, but the quality justifies it entirely. A hidden gem in Jumeirah.",
    date: "3 weeks ago"
  },
  {
    name: "Tariq Mansour",
    rating: 5,
    text: "Ordered a custom birthday cake. The team was super helpful in designing it, and the final result exceeded my expectations. Tasted as good as it looked.",
    date: "2 months ago"
  }
];

export function Reviews() {
  return (
    <section id="reviews" className="py-24 bg-primary/5 relative overflow-hidden">
      {/* Decorative blobs */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-secondary rounded-full blur-3xl translate-x-1/3 translate-y-1/3"></div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="flex flex-col items-center mb-16 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 bg-white px-6 py-2 rounded-full shadow-sm mb-6 border border-border"
          >
            <div className="flex text-amber-400">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star key={star} size={18} fill="currentColor" className={star === 5 ? "opacity-50" : ""} />
              ))}
            </div>
            <span className="font-bold text-foreground text-lg ml-2">4.7</span>
            <span className="text-muted-foreground text-sm ml-1">(735 reviews)</span>
          </motion.div>
          
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-4"
          >
            Loved by <span className="text-primary italic">Dubai</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {reviews.map((review, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white p-8 rounded-3xl shadow-sm border border-border/50 hover:shadow-md transition-shadow relative"
            >
              <Quote className="absolute top-6 right-6 text-primary/10 w-12 h-12" />
              
              <div className="flex text-amber-400 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} fill={i < review.rating ? "currentColor" : "none"} className={i >= review.rating ? "text-gray-300" : ""} />
                ))}
              </div>
              
              <p className="text-muted-foreground text-sm leading-relaxed mb-6 flex-grow">
                "{review.text}"
              </p>
              
              <div className="mt-auto pt-4 border-t border-border/50 flex justify-between items-center">
                <span className="font-semibold text-foreground text-sm">{review.name}</span>
                <span className="text-xs text-muted-foreground">{review.date}</span>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <motion.a
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            href="https://google.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center border-2 border-primary text-primary hover:bg-primary hover:text-white px-8 py-3 rounded-full font-medium transition-all"
          >
            Read more on Google
          </motion.a>
        </div>
      </div>
    </section>
  );
}
