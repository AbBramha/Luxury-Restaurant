import SmoothScroll from "@/components/SmoothScroll";
import Hero from "@/components/sections/Hero";
import SignatureDish from "@/components/sections/SignatureDish";
import CulinaryPhilosophy from "@/components/sections/CulinaryPhilosophy";
import ChefShowcase from "@/components/sections/ChefShowcase";
import Experiences from "@/components/sections/Experiences";
import Menu from "@/components/sections/Menu";
import Testimonials from "@/components/sections/Testimonials";
import Reservation from "@/components/sections/Reservation";
import Footer from "@/components/sections/Footer";

export default function Home() {
  return (
    <SmoothScroll>
      <main className="w-full bg-background min-h-screen">
        <Hero />
        
        {/* Signature Dish 01 Section */}
        <SignatureDish
          title="Imperial Gold Duck Confit"
          description="Slow-rendered duck confit finished with edible gold leaf, served atop silky root vegetable purée with heirloom vegetables, wild mushrooms, and seasonal floral garnishes. Balanced with deep reduction sauces and delicate earthy notes for an unforgettable fine dining experience."
          videoSrc="/Videos/Black_stone_plate_rotates_clockwise.mp4"
          align="left"
          subtitle="Signature Selection 01"
          bgImageSrc="/Images/restaurant floorings 1.jpeg"
        />
        
        {/* Signature Dish 02 Section */}
        <SignatureDish
          title="Saffron Truffle Linguine Royale"
          description="Handcrafted linguine folded through a saffron cream emulsion, crowned with butter-poached lobster, shaved black truffle, and aged parmesan crisp. A luxurious expression of coastal indulgence and refined European technique."
          videoSrc="/Videos/Saffron_truffle_linguine_lobster.mp4"
          align="right"
          subtitle="Signature Selection 02"
          videoClassName="scale-[1.4] object-[63%_48%]"
          bgImageSrc="/Images/restaurant floorings 2.jpeg"
        />

        {/* Signature Dish 03 Section */}
        <SignatureDish
          title="A5 Wagyu Noir Experience"
          description="Premium A5 Wagyu seared to perfection and paired with roasted asparagus, truffle potato purée, and rich black garlic reduction. Finished with edible gold accents and seasonal herbs for an intensely decadent tasting experience."
          videoSrc="/Videos/Wagyu_plate_rotating_clockwise.mp4"
          align="left"
          subtitle="Signature Selection 03"
          videoClassName="scale-[1.35] object-[38%_68%]"
          bgImageSrc="/Images/restaurant floorings 3.jpeg"
        />

        <CulinaryPhilosophy />
        <ChefShowcase />
        <Experiences />
        <Menu />
        <Testimonials />
        <Reservation />
        <Footer />
      </main>
    </SmoothScroll>
  );
}
