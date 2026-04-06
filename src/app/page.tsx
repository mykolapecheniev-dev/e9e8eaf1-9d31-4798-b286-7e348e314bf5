"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCenter from '@/components/sections/contact/ContactCenter';
import FeatureCardTwentySix from '@/components/sections/feature/FeatureCardTwentySix';
import FooterCard from '@/components/sections/footer/FooterCard';
import HeroBillboardTestimonial from '@/components/sections/hero/HeroBillboardTestimonial';
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import ProductCardFour from '@/components/sections/product/ProductCardFour';
import SplitAbout from '@/components/sections/about/SplitAbout';
import TestimonialCardFive from '@/components/sections/testimonial/TestimonialCardFive';
import { Leaf, Palette, Scissors, Star, Truck } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="bounce-effect"
        defaultTextAnimation="background-highlight"
        borderRadius="pill"
        contentWidth="mediumLarge"
        sizing="largeSmall"
        background="grid"
        cardStyle="glass-depth"
        primaryButtonStyle="flat"
        secondaryButtonStyle="glass"
        headingFontWeight="light"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleApple
      navItems={[
        {
          name: "Home",
          id: "hero",
        },
        {
          name: "About",
          id: "about",
        },
        {
          name: "Products",
          id: "products",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="Easy Flowers"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroBillboardTestimonial
      useInvertedBackground={false}
      background={{
        variant: "sparkles-gradient",
      }}
      title="Bring Life Into Your Space"
      description="Easy Flowers provides fresh, hand-picked arrangements designed to brighten your home and your heart. Crafted by artisans, delivered to your door."
      testimonials={[
        {
          name: "Anna S.",
          handle: "@anna_flow",
          testimonial: "The most beautiful arrangements I've ever received. Always fresh and on time!",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/man-winter-outfits-with-bouquet-mixed-flowers_114579-2706.jpg?_wi=1",
          imageAlt: "luxurious flower bouquet bright lighting",
        },
        {
          name: "Mark D.",
          handle: "@mark_events",
          testimonial: "Easy Flowers makes every occasion special with their stunning designs.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/charming-florist-making-notes-phone-conversation_23-2147760942.jpg?_wi=1",
          imageAlt: "florist arranging flowers in studio",
        },
        {
          name: "Sarah P.",
          handle: "@sarah_life",
          testimonial: "Impeccable quality and service. My go-to florist for every celebration.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/still-life-with-bouquet-blue-pink-wildflowers-vase_169016-58261.jpg?_wi=1",
          imageAlt: "elegant rose arrangement close up",
        },
        {
          name: "Julia K.",
          handle: "@julia_flora",
          testimonial: "Beautifully crafted, vibrant colors, and long-lasting freshness.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/vase-flower_74190-1525.jpg?_wi=1",
          imageAlt: "tulip bunch fresh flowers",
        },
        {
          name: "Liam T.",
          handle: "@liam_art",
          testimonial: "Simply the best floral studio in town. Truly effortless beauty.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/minimal-floral-arrangement-red-surface_58702-17411.jpg?_wi=1",
          imageAlt: "sunflower arrangement for gift",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/man-winter-outfits-with-bouquet-mixed-flowers_114579-2706.jpg?_wi=2"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/middle-age-brunette-woman-wearing-apron-working-florist-shop-holding-bouquet-looking-camera-blowing-kiss-air-being-lovely-sexy-love-expression_839833-19593.jpg",
          alt: "Happy Customer 1",
        },
        {
          src: "http://img.b2bpic.net/free-photo/medium-shot-people-celebrating-mother-s-day_23-2151207271.jpg",
          alt: "Happy Customer 2",
        },
        {
          src: "http://img.b2bpic.net/free-photo/happy-birthday-card-with-flowers-assortment_23-2149077347.jpg",
          alt: "Happy Customer 3",
        },
        {
          src: "http://img.b2bpic.net/free-photo/man-giving-small-gift-box-happy-woman_23-2148013128.jpg",
          alt: "Happy Customer 4",
        },
        {
          src: "http://img.b2bpic.net/free-photo/woman-holding-red-roses-bouquet-with-hearts-decoration-laughing-room-filled-with-luxury-presents-valentines-day-romantic-date-excited-blonde-girl-with-expensive-flowers-sitting_482257-51716.jpg",
          alt: "Happy Customer 5",
        },
      ]}
      marqueeItems={[
        {
          type: "text-icon",
          text: "Fresh Daily",
          icon: Star,
        },
        {
          type: "text-icon",
          text: "Artisanal Designs",
          icon: Palette,
        },
        {
          type: "text-icon",
          text: "Eco-Friendly",
          icon: Leaf,
        },
        {
          type: "text-icon",
          text: "Same-Day Delivery",
          icon: Truck,
        },
        {
          type: "text-icon",
          text: "Hand-Tied",
          icon: Scissors,
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <SplitAbout
      textboxLayout="split"
      useInvertedBackground={false}
      title="Crafted with Love, Delivered with Ease"
      description="At Easy Flowers, we believe in the language of flowers. Every bouquet we design tells a story, ensuring that your message is conveyed with elegance and warmth. We source directly from sustainable local farms to ensure freshness."
      bulletPoints={[
        {
          title: "Sustainable Sourcing",
          description: "We work with local farmers who prioritize earth-friendly practices.",
        },
        {
          title: "Artisanal Craft",
          description: "Each arrangement is handmade by professional floral designers.",
        },
        {
          title: "Same-Day Delivery",
          description: "Enjoy the beauty of fresh blooms as soon as the same day.",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/charming-florist-making-notes-phone-conversation_23-2147760942.jpg?_wi=2"
      mediaAnimation="blur-reveal"
    />
  </div>

  <div id="products" data-section="products">
      <ProductCardFour
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="four-items-2x2-equal-grid"
      useInvertedBackground={false}
      products={[
        {
          id: "p1",
          name: "Morning Rose Delight",
          price: "$45",
          variant: "Classic",
          imageSrc: "http://img.b2bpic.net/free-photo/still-life-with-bouquet-blue-pink-wildflowers-vase_169016-58261.jpg?_wi=2",
        },
        {
          id: "p2",
          name: "Tulip Spring Fever",
          price: "$38",
          variant: "Seasonal",
          imageSrc: "http://img.b2bpic.net/free-photo/vase-flower_74190-1525.jpg?_wi=2",
        },
        {
          id: "p3",
          name: "Sun-Kissed Joy",
          price: "$42",
          variant: "Classic",
          imageSrc: "http://img.b2bpic.net/free-photo/minimal-floral-arrangement-red-surface_58702-17411.jpg?_wi=2",
        },
        {
          id: "p4",
          name: "Bridal White Elegance",
          price: "$85",
          variant: "Premium",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-beautiful-blooming-flowers_23-2149316651.jpg?_wi=1",
        },
        {
          id: "p5",
          name: "Wild Field Medley",
          price: "$50",
          variant: "Seasonal",
          imageSrc: "http://img.b2bpic.net/free-photo/fruit-bouquet-with-various-fruits_140725-6215.jpg?_wi=1",
        },
        {
          id: "p6",
          name: "Exotic Dream Orchid",
          price: "$65",
          variant: "Premium",
          imageSrc: "http://img.b2bpic.net/free-photo/abstract-floral-design-studio_23-2151910682.jpg?_wi=1",
        },
      ]}
      title="Fresh Seasonal Arrangements"
      description="Browse our hand-crafted collections curated for every season."
    />
  </div>

  <div id="services" data-section="services">
      <FeatureCardTwentySix
      textboxLayout="default"
      useInvertedBackground={false}
      features={[
        {
          title: "Subscription Services",
          description: "Regular weekly or monthly flower deliveries.",
          buttonIcon: "Calendar",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-beautiful-blooming-flowers_23-2149316651.jpg?_wi=2",
          imageAlt: "wedding flower bouquet white roses",
        },
        {
          title: "Wedding Design",
          description: "Tailor-made floral styling for your big day.",
          buttonIcon: "Heart",
          imageSrc: "http://img.b2bpic.net/free-photo/fruit-bouquet-with-various-fruits_140725-6215.jpg?_wi=2",
          imageAlt: "wildflower bouquet colorful rustic",
        },
        {
          title: "Event Florals",
          description: "Arrangements for corporate and private events.",
          buttonIcon: "PartyPopper",
          imageSrc: "http://img.b2bpic.net/free-photo/abstract-floral-design-studio_23-2151910682.jpg?_wi=2",
          imageAlt: "exotic flower orchid centerpiece",
        },
        {
          title: "Corporate Gifts",
          description: "Impress your clients with sophisticated flowers.",
          buttonIcon: "Briefcase",
          imageSrc: "http://img.b2bpic.net/free-photo/middle-age-brunette-woman-wearing-apron-working-florist-shop-holding-bouquet-looking-camera-blowing-kiss-air-being-lovely-sexy-love-expression_839833-19593.jpg",
          imageAlt: "smiling customer holding flowers",
        },
      ]}
      title="Our Floral Services"
      description="From personal gifts to large scale events, we have you covered."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardFive
      textboxLayout="default"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "t1",
          name: "Emily R.",
          date: "Jan 2025",
          title: "Great Experience",
          quote: "The flowers are always fresh and arrived exactly as pictured!",
          tag: "Gift",
          avatarSrc: "http://img.b2bpic.net/free-photo/middle-age-brunette-woman-wearing-apron-working-florist-shop-holding-bouquet-looking-camera-blowing-kiss-air-being-lovely-sexy-love-expression_839833-19593.jpg",
          imageSrc: "http://img.b2bpic.net/free-photo/medium-shot-people-celebrating-mother-s-day_23-2151207271.jpg",
          imageAlt: "customer at florist counter",
        },
        {
          id: "t2",
          name: "John D.",
          date: "Feb 2025",
          title: "Wonderful Service",
          quote: "The arrangement for our anniversary was absolutely spectacular.",
          tag: "Anniversary",
          avatarSrc: "http://img.b2bpic.net/free-photo/medium-shot-people-celebrating-mother-s-day_23-2151207271.jpg",
          imageSrc: "http://img.b2bpic.net/free-photo/happy-birthday-card-with-flowers-assortment_23-2149077347.jpg",
          imageAlt: "customer picking flowers",
        },
        {
          id: "t3",
          name: "Sophia L.",
          date: "Mar 2025",
          title: "Lovely Studio",
          quote: "Amazing customer service and high-quality floral design.",
          tag: "General",
          avatarSrc: "http://img.b2bpic.net/free-photo/happy-birthday-card-with-flowers-assortment_23-2149077347.jpg",
          imageSrc: "http://img.b2bpic.net/free-photo/man-giving-small-gift-box-happy-woman_23-2148013128.jpg",
          imageAlt: "customer receiving flower gift",
        },
        {
          id: "t4",
          name: "David W.",
          date: "Mar 2025",
          title: "Perfect Bouquet",
          quote: "Highly recommended for any special occasion or celebration.",
          tag: "Gift",
          avatarSrc: "http://img.b2bpic.net/free-photo/man-giving-small-gift-box-happy-woman_23-2148013128.jpg",
          imageSrc: "http://img.b2bpic.net/free-photo/woman-holding-red-roses-bouquet-with-hearts-decoration-laughing-room-filled-with-luxury-presents-valentines-day-romantic-date-excited-blonde-girl-with-expensive-flowers-sitting_482257-51716.jpg",
          imageAlt: "woman in flower shop",
        },
        {
          id: "t5",
          name: "Olivia M.",
          date: "Apr 2025",
          title: "Unique Styles",
          quote: "I love the artistic designs they create. So elegant and fresh!",
          tag: "Home Decor",
          avatarSrc: "http://img.b2bpic.net/free-photo/woman-holding-red-roses-bouquet-with-hearts-decoration-laughing-room-filled-with-luxury-presents-valentines-day-romantic-date-excited-blonde-girl-with-expensive-flowers-sitting_482257-51716.jpg",
          imageSrc: "http://img.b2bpic.net/free-photo/man-winter-outfits-with-bouquet-mixed-flowers_114579-2706.jpg?_wi=3",
          imageAlt: "luxurious flower bouquet bright lighting",
        },
      ]}
      title="What Our Clients Say"
      description="Heartfelt feedback from those who have experienced Easy Flowers."
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCenter
      useInvertedBackground={false}
      background={{
        variant: "plain",
      }}
      tag="Get In Touch"
      title="Join Our Floral Community"
      description="Stay updated on seasonal arrangements and special floral workshops."
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterCard
      logoText="Easy Flowers"
      copyrightText="© 2025 Easy Flowers. All rights reserved."
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
