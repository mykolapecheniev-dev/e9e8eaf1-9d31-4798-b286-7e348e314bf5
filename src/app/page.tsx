"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCenter from '@/components/sections/contact/ContactCenter';
import FeatureCardTwentySix from '@/components/sections/feature/FeatureCardTwentySix';
import FooterCard from '@/components/sections/footer/FooterCard';
import HeroBillboardGallery from '@/components/sections/hero/HeroBillboardGallery';
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import ProductCardFour from '@/components/sections/product/ProductCardFour';
import SplitAbout from '@/components/sections/about/SplitAbout';
import TestimonialCardFive from '@/components/sections/testimonial/TestimonialCardFive';
import { Calendar, Heart, PartyPopper, Briefcase } from "lucide-react";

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
        { name: "Home", id: "hero" },
        { name: "About", id: "about" },
        { name: "Products", id: "products" },
        { name: "Contact", id: "contact" },
      ]}
      brandName="Easy Flowers"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroBillboardGallery
      background={{ variant: "sparkles-gradient" }}
      title="Bring Life Into Your Space"
      description="Easy Flowers provides fresh, hand-picked arrangements designed to brighten your home and your heart. Crafted by artisans, delivered to your door."
      mediaItems={[
        { imageSrc: "http://img.b2bpic.net/free-photo/man-winter-outfits-with-bouquet-mixed-flowers_114579-2706.jpg?_wi=2", imageAlt: "luxurious flower bouquet bright lighting" },
        { imageSrc: "http://img.b2bpic.net/free-photo/charming-florist-making-notes-phone-conversation_23-2147760942.jpg?_wi=2", imageAlt: "florist making arrangements" },
        { imageSrc: "http://img.b2bpic.net/free-photo/close-up-beautiful-blooming-flowers_23-2149316651.jpg?_wi=1", imageAlt: "beautiful blooming flowers" }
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
        { title: "Sustainable Sourcing", description: "We work with local farmers who prioritize earth-friendly practices." },
        { title: "Artisanal Craft", description: "Each arrangement is handmade by professional floral designers." },
        { title: "Same-Day Delivery", description: "Enjoy the beauty of fresh blooms as soon as the same day." },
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
        { id: "p1", name: "Morning Rose Delight", price: "$45", variant: "Classic", imageSrc: "http://img.b2bpic.net/free-photo/still-life-with-bouquet-blue-pink-wildflowers-vase_169016-58261.jpg?_wi=2" },
        { id: "p2", name: "Tulip Spring Fever", price: "$38", variant: "Seasonal", imageSrc: "http://img.b2bpic.net/free-photo/vase-flower_74190-1525.jpg?_wi=2" },
        { id: "p3", name: "Sun-Kissed Joy", price: "$42", variant: "Classic", imageSrc: "http://img.b2bpic.net/free-photo/minimal-floral-arrangement-red-surface_58702-17411.jpg?_wi=2" },
        { id: "p4", name: "Bridal White Elegance", price: "$85", variant: "Premium", imageSrc: "http://img.b2bpic.net/free-photo/close-up-beautiful-blooming-flowers_23-2149316651.jpg?_wi=1" },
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
        { title: "Subscription Services", description: "Regular weekly or monthly flower deliveries.", buttonIcon: Calendar, imageSrc: "http://img.b2bpic.net/free-photo/close-up-beautiful-blooming-flowers_23-2149316651.jpg?_wi=2", imageAlt: "wedding flower bouquet white roses" },
        { title: "Wedding Design", description: "Tailor-made floral styling for your big day.", buttonIcon: Heart, imageSrc: "http://img.b2bpic.net/free-photo/fruit-bouquet-with-various-fruits_140725-6215.jpg?_wi=2", imageAlt: "wildflower bouquet colorful rustic" },
        { title: "Event Florals", description: "Arrangements for corporate and private events.", buttonIcon: PartyPopper, imageSrc: "http://img.b2bpic.net/free-photo/abstract-floral-design-studio_23-2151910682.jpg?_wi=2", imageAlt: "exotic flower orchid centerpiece" },
        { title: "Corporate Gifts", description: "Impress your clients with sophisticated flowers.", buttonIcon: Briefcase, imageSrc: "http://img.b2bpic.net/free-photo/middle-age-brunette-woman-wearing-apron-working-florist-shop-holding-bouquet-looking-camera-blowing-kiss-air-being-lovely-sexy-love-expression_839833-19593.jpg", imageAlt: "smiling customer holding flowers" },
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
        { id: "t1", name: "Emily R.", date: "Jan 2025", title: "Great Experience", quote: "The flowers are always fresh and arrived exactly as pictured!", tag: "Gift", avatarSrc: "http://img.b2bpic.net/free-photo/middle-age-brunette-woman-wearing-apron-working-florist-shop-holding-bouquet-looking-camera-blowing-kiss-air-being-lovely-sexy-love-expression_839833-19593.jpg", imageSrc: "http://img.b2bpic.net/free-photo/medium-shot-people-celebrating-mother-s-day_23-2151207271.jpg", imageAlt: "customer at florist counter" },
        { id: "t2", name: "John D.", date: "Feb 2025", title: "Wonderful Service", quote: "The arrangement for our anniversary was absolutely spectacular.", tag: "Anniversary", avatarSrc: "http://img.b2bpic.net/free-photo/medium-shot-people-celebrating-mother-s-day_23-2151207271.jpg", imageSrc: "http://img.b2bpic.net/free-photo/happy-birthday-card-with-flowers-assortment_23-2149077347.jpg", imageAlt: "customer picking flowers" },
      ]}
      title="What Our Clients Say"
      description="Heartfelt feedback from those who have experienced Easy Flowers."
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCenter
      useInvertedBackground={false}
      background={{ variant: "plain" }}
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