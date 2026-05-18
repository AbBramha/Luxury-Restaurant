"use client";

import Link from "next/link";

export default function Footer() {
  return (
    <footer className="relative pt-24 pb-12 overflow-hidden w-full min-h-[60vh] flex items-center bg-background">
      
      {/* Background Video (Luxury desserts with champagne) - fully bright and visible */}
      <div className="absolute inset-0 z-0 w-full h-full pointer-events-none select-none">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover scale-[1.05]"
        >
          <source src="/Videos/Luxury_desserts_with_champagne.mp4" type="video/mp4" />
        </video>
        {/* Soft, minimal dark tint to ground the footer */}
        <div className="absolute inset-0 bg-black/35 z-10" />
      </div>

      <div className="container relative z-20 mx-auto px-6 lg:px-12 w-full">
        {/* Giant Floating Glassmorphic Footer Card for high contrast, theme alignment, and absolute readability */}
        <div className="max-w-6xl mx-auto p-8 sm:p-12 md:p-16 rounded-3xl bg-black/25 border border-primary/[0.02] backdrop-blur-[2px] shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
            {/* Brand */}
            <div className="col-span-1 md:col-span-1">
              <h3 className="text-3xl font-light tracking-widest uppercase mb-6 text-white group hover:text-primary transition-colors duration-300">
                AURA
              </h3>
              <p className="text-foreground/75 font-light text-sm max-w-xs leading-relaxed">
                Dubai's pinnacle of culinary artistry, suspended between the city lights and the stars.
              </p>
            </div>

            {/* Address */}
            <div>
              <h4 className="text-primary text-xs uppercase tracking-[0.2em] mb-6 font-medium">Location</h4>
              <address className="text-foreground/80 font-light text-sm not-italic leading-relaxed">
                Level 75, The Crown Tower<br />
                Sheikh Zayed Road<br />
                Dubai, United Arab Emirates
              </address>
            </div>

            {/* Hours */}
            <div>
              <h4 className="text-primary text-xs uppercase tracking-[0.2em] mb-6 font-medium">Hours</h4>
              <ul className="text-foreground/80 font-light text-sm space-y-2">
                <li>Dinner: Tue - Sun</li>
                <li>18:00 - 23:30</li>
                <li className="mt-4 pt-4 border-t border-white/[0.02]">Lounge: Tue - Sun</li>
                <li>17:00 - 02:00</li>
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="text-primary text-xs uppercase tracking-[0.2em] mb-6 font-medium">Contact</h4>
              <ul className="text-foreground/80 font-light text-sm space-y-2">
                <li>+971 4 123 4567</li>
                <li>reservations@auradubai.com</li>
              </ul>
              <div className="flex space-x-6 mt-8">
                <Link href="#" className="text-foreground/60 hover:text-primary transition-colors text-xs uppercase tracking-widest font-medium">
                  Instagram
                </Link>
                <Link href="#" className="text-foreground/60 hover:text-primary transition-colors text-xs uppercase tracking-widest font-medium">
                  Facebook
                </Link>
              </div>
            </div>
          </div>

          <div className="pt-8 border-t border-white/[0.02] flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-foreground/50 text-xs font-light">
              © {new Date().getFullYear()} AURA Restaurant. All rights reserved.
            </p>
            <div className="flex space-x-6 text-foreground/50 text-xs font-light">
              <Link href="#" className="hover:text-primary transition-colors">Privacy Policy</Link>
              <Link href="#" className="hover:text-primary transition-colors">Terms of Service</Link>
            </div>
          </div>

        </div>
      </div>
      
      {/* Laser gold hairline top divider for the footer */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-primary/[0.05] to-transparent z-20" />
    </footer>
  );
}
