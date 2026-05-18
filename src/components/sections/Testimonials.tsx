"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Quote, Star } from "lucide-react";

const REVIEWS = [
  {
    text: "A masterclass in culinary storytelling. Every dish is a chapter of a beautiful, delicious book.",
    author: "Michelin Guide",
    role: "Official Review",
  },
  {
    text: "The rooftop views are only surpassed by the sheer perfection of the wagyu. Unforgettable.",
    author: "Vogue",
    role: "Lifestyle Editorial",
  },
  {
    text: "Dubai's most exclusive dining experience. It feels like stepping into a cinematic masterpiece.",
    author: "GQ Magazine",
    role: "Dining Feature",
  },
];

const AWARDS = [
  "Three Michelin Stars 2026",
  "World's 50 Best Restaurants",
  "Forbes Five-Star Award",
  "Wine Spectator Grand Award",
];

export default function Testimonials() {
  const container = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".review-card",
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          stagger: 0.2,
          duration: 1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: container.current,
            start: "top 70%",
          },
        }
      );
    }, container);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={container} className="py-20 lg:py-24 bg-muted/20 border-t border-border">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="text-center mb-12 lg:mb-16">
          <span className="text-primary text-sm uppercase tracking-[0.3em] mb-4 block">
            Acclaim
          </span>
          <h2 className="text-4xl md:text-5xl font-light">Global Recognition.</h2>
        </div>

        {/* Reviews */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16 lg:mb-20">
          {REVIEWS.map((review, idx) => (
            <div
              key={idx}
              className="review-card bg-background p-10 border border-border flex flex-col justify-between"
            >
              <div>
                <Quote className="w-8 h-8 text-primary mb-6 opacity-50" />
                <p className="text-lg font-light leading-relaxed mb-8 italic text-foreground/80">
                  "{review.text}"
                </p>
              </div>
              <div>
                <div className="flex mb-2">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Star key={i} className="w-3 h-3 fill-primary text-primary" />
                  ))}
                </div>
                <h4 className="font-medium tracking-wide uppercase text-sm">
                  {review.author}
                </h4>
                <span className="text-primary text-xs uppercase tracking-widest">
                  {review.role}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Awards */}
        <div className="review-card border-t border-b border-border py-12">
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16">
            {AWARDS.map((award, idx) => (
              <div key={idx} className="text-center">
                <span className="text-primary/70 uppercase tracking-widest text-xs md:text-sm font-medium">
                  {award}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
