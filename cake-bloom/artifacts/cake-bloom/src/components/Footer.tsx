import React from 'react';
import { Instagram, Facebook } from 'lucide-react';
import { SiTiktok, SiWhatsapp } from 'react-icons/si';

export function Footer() {
  return (
    <footer className="bg-foreground text-primary-foreground pt-16 pb-8">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12 border-b border-primary-foreground/10 pb-12">
          
          <div className="col-span-1 lg:col-span-1">
            <h2 className="font-serif text-3xl font-bold mb-4 italic text-primary">Cake Bloom</h2>
            <p className="text-primary-foreground/70 text-sm leading-relaxed mb-6">
              Dubai's premium patisserie bringing you handcrafted cakes, artisanal pastries, and a taste of Paris to Jumeirah.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-primary-foreground/10 flex items-center justify-center hover:bg-primary hover:text-white transition-colors">
                <Instagram size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-primary-foreground/10 flex items-center justify-center hover:bg-primary hover:text-white transition-colors">
                <Facebook size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-primary-foreground/10 flex items-center justify-center hover:bg-primary hover:text-white transition-colors">
                <SiTiktok size={18} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-4">Quick Links</h4>
            <ul className="space-y-3">
              <li><a href="#home" className="text-primary-foreground/70 hover:text-primary transition-colors text-sm">Home</a></li>
              <li><a href="#about" className="text-primary-foreground/70 hover:text-primary transition-colors text-sm">About Us</a></li>
              <li><a href="#menu" className="text-primary-foreground/70 hover:text-primary transition-colors text-sm">Our Menu</a></li>
              <li><a href="#gallery" className="text-primary-foreground/70 hover:text-primary transition-colors text-sm">Gallery</a></li>
              <li><a href="#contact" className="text-primary-foreground/70 hover:text-primary transition-colors text-sm">Contact</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-4">Categories</h4>
            <ul className="space-y-3">
              <li><a href="#menu" className="text-primary-foreground/70 hover:text-primary transition-colors text-sm">Signature Cakes</a></li>
              <li><a href="#menu" className="text-primary-foreground/70 hover:text-primary transition-colors text-sm">Custom Orders</a></li>
              <li><a href="#menu" className="text-primary-foreground/70 hover:text-primary transition-colors text-sm">Viennoiserie</a></li>
              <li><a href="#menu" className="text-primary-foreground/70 hover:text-primary transition-colors text-sm">Gourmet Cupcakes</a></li>
              <li><a href="#menu" className="text-primary-foreground/70 hover:text-primary transition-colors text-sm">Corporate Events</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-4">Contact Info</h4>
            <ul className="space-y-4">
              <li className="text-primary-foreground/70 text-sm flex flex-col gap-1">
                <span className="font-semibold text-primary-foreground">Location</span>
                Umm Suqeim 1, Jumeirah Road, Dubai, UAE
              </li>
              <li className="text-primary-foreground/70 text-sm flex flex-col gap-1">
                <span className="font-semibold text-primary-foreground">Phone</span>
                <a href="tel:+97143446786" className="hover:text-primary transition-colors">+971 4 344 6786</a>
              </li>
              <li className="text-primary-foreground/70 text-sm flex flex-col gap-1">
                <span className="font-semibold text-primary-foreground">Email</span>
                <a href="mailto:hello@cakebloom.ae" className="hover:text-primary transition-colors">hello@cakebloom.ae</a>
              </li>
            </ul>
          </div>

        </div>

        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-primary-foreground/50 text-xs">
          <p>&copy; {new Date().getFullYear()} Cake Bloom Dubai. All rights reserved.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/97143446786"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 bg-[#25D366] text-white w-14 h-14 rounded-full flex items-center justify-center shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
      aria-label="Chat on WhatsApp"
    >
      <SiWhatsapp size={28} />
      <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full border-2 border-background animate-pulse"></span>
    </a>
  );
}
