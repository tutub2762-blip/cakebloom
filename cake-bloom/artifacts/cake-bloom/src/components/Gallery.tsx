import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ZoomIn } from 'lucide-react';

const galleryImages = [
  { id: 1, src: '/images/gallery-1.jpg', alt: 'Strawberry shortcake slice', size: 'large' },
  { id: 2, src: '/images/gallery-2.jpg', alt: 'Artisan macarons', size: 'small' },
  { id: 3, src: '/images/gallery-3.jpg', alt: 'Elegant tiered wedding cake', size: 'tall' },
  { id: 4, src: '/images/gallery-4.jpg', alt: 'Flaky fruit tart', size: 'small' },
  { id: 5, src: '/images/gallery-5.jpg', alt: 'Latte art and pastries', size: 'medium' },
  { id: 6, src: '/images/gallery-6.jpg', alt: 'Display case with tarts', size: 'medium' },
  { id: 7, src: '/images/gallery-7.jpg', alt: 'Pink gift box with chocolates', size: 'small' },
  { id: 8, src: '/images/gallery-8.jpg', alt: 'Glazed cinnamon roll', size: 'large' },
];

export function Gallery() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <section id="gallery" className="py-24 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-4">
              Sweet <span className="text-primary italic">Moments</span>
            </h2>
            <p className="text-muted-foreground text-lg">
              A glimpse into our bakery, our craft, and the sweet treats waiting for you.
            </p>
          </motion.div>
        </div>

        {/* CSS Grid Masonry approximation */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 auto-rows-[200px]">
          {galleryImages.map((img, index) => {
            // Determine span based on assigned size
            let spanClass = "col-span-1 row-span-1";
            if (img.size === 'large') spanClass = "col-span-2 row-span-2";
            else if (img.size === 'tall') spanClass = "col-span-1 row-span-2";
            else if (img.size === 'medium') spanClass = "col-span-2 row-span-1";

            return (
              <motion.div
                key={img.id}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`relative group rounded-2xl overflow-hidden cursor-pointer shadow-sm hover:shadow-xl transition-all duration-300 ${spanClass}`}
                onClick={() => setSelectedImage(img.src)}
              >
                <img 
                  src={img.src} 
                  alt={img.alt} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300 flex items-center justify-center">
                  <div className="bg-white/90 p-3 rounded-full opacity-0 group-hover:opacity-100 transform scale-50 group-hover:scale-100 transition-all duration-300 shadow-lg">
                    <ZoomIn className="text-primary" size={24} />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 md:p-10"
          >
            <button 
              className="absolute top-6 right-6 text-white/70 hover:text-white bg-black/40 p-2 rounded-full transition-colors z-50"
              onClick={(e) => {
                e.stopPropagation();
                setSelectedImage(null);
              }}
            >
              <X size={32} />
            </button>
            <motion.img
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              src={selectedImage}
              alt="Full size gallery view"
              className="max-w-full max-h-full object-contain rounded-lg shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>

    </section>
  );
}
