"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import FeatureHoverPattern from '@/components/sections/feature/featureHoverPattern/FeatureHoverPattern';
import FooterSimple from '@/components/sections/footer/FooterSimple';
import HeroBillboardGallery from '@/components/sections/hero/HeroBillboardGallery';
import MetricCardFourteen from '@/components/sections/metrics/MetricCardFourteen';
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import ProductCardThree from '@/components/sections/product/ProductCardThree';
import TestimonialCardTen from '@/components/sections/testimonial/TestimonialCardTen';
import { CheckCircle, Globe, Shield, Star, Zap } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="expand-hover"
        defaultTextAnimation="background-highlight"
        borderRadius="pill"
        contentWidth="small"
        sizing="mediumSizeLargeTitles"
        background="floatingGradient"
        cardStyle="gradient-mesh"
        primaryButtonStyle="gradient"
        secondaryButtonStyle="layered"
        headingFontWeight="normal"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingOverlay
      navItems={[
        {
          name: "Discover",
          id: "discover",
        },
        {
          name: "Properties",
          id: "properties",
        },
        {
          name: "Help",
          id: "help",
        },
      ]}
      brandName="StayFinder Pro"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroBillboardGallery
      background={{
        variant: "sparkles-gradient",
      }}
      title="Discover Your Next Sanctuary"
      description="Experience global luxury with real-time availability and premium booking services."
      mediaItems={[
        {
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BZ9MGmxeX2G24feu1sXwZeei0Z/ultra-luxury-high-end-modern-villa-with--1774685715344-f544ae01.png?_wi=1",
          imageAlt: "Luxury Villa Pool",
        },
        {
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BZ9MGmxeX2G24feu1sXwZeei0Z/interior-of-a-luxury-hotel-suite-with-fl-1774685714526-cf1562f8.png?_wi=1",
          imageAlt: "Hotel Suite",
        },
        {
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BZ9MGmxeX2G24feu1sXwZeei0Z/stunning-private-villa-on-a-tropical-bea-1774685715566-546d8501.png?_wi=1",
          imageAlt: "Beach Resort",
        },
        {
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BZ9MGmxeX2G24feu1sXwZeei0Z/cozy-mountain-lodge-interior-with-firepl-1774685714413-95b9f1f2.png?_wi=1",
          imageAlt: "Mountain Lodge",
        },
        {
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BZ9MGmxeX2G24feu1sXwZeei0Z/ultra-luxury-high-end-modern-villa-with--1774685715344-f544ae01.png?_wi=2",
          imageAlt: "Villa 2",
        },
        {
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BZ9MGmxeX2G24feu1sXwZeei0Z/interior-of-a-luxury-hotel-suite-with-fl-1774685714526-cf1562f8.png?_wi=2",
          imageAlt: "Suite 2",
        },
      ]}
      mediaAnimation="blur-reveal"
    />
  </div>

  <div id="features" data-section="features">
      <FeatureHoverPattern
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={false}
      features={[
        {
          icon: CheckCircle,
          title: "Verified Properties",
          description: "Every listing is manually vetted for quality.",
        },
        {
          icon: Shield,
          title: "Secure Booking",
          description: "Direct integration with global providers.",
        },
        {
          icon: Zap,
          title: "Real-time Availability",
          description: "Instant updates on prices and dates.",
        },
        {
          icon: Globe,
          title: "Global Reach",
          description: "Access elite properties in over 120 countries.",
        },
        {
          icon: Star,
          title: "Curated Experiences",
          description: "Bespoke itineraries tailored to your preference.",
        },
      ]}
      title="Why Book With StayFinder?"
      description="We bring global luxury to your fingertips with authenticated properties and seamless booking."
    />
  </div>

  <div id="properties" data-section="properties">
      <ProductCardThree
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={true}
      products={[
        {
          id: "p1",
          name: "Azure Villa, Bali",
          price: "$850/night",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BZ9MGmxeX2G24feu1sXwZeei0Z/stunning-private-villa-on-a-tropical-bea-1774685715566-546d8501.png?_wi=2",
        },
        {
          id: "p2",
          name: "Grand Skyline Suite, Dubai",
          price: "$1200/night",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BZ9MGmxeX2G24feu1sXwZeei0Z/interior-of-a-luxury-hotel-suite-with-fl-1774685714526-cf1562f8.png?_wi=3",
        },
        {
          id: "p3",
          name: "Peak Cabin, Aspen",
          price: "$950/night",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BZ9MGmxeX2G24feu1sXwZeei0Z/cozy-mountain-lodge-interior-with-firepl-1774685714413-95b9f1f2.png?_wi=2",
        },
      ]}
      title="Featured Luxury Stays"
      description="Hand-picked residences from the world's finest collections."
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardFourteen
      useInvertedBackground={false}
      title="Global Impact"
      tag="Trusted By Thousands"
      metrics={[
        {
          id: "m1",
          value: "15k+",
          description: "Active Properties",
        },
        {
          id: "m2",
          value: "120+",
          description: "Countries Covered",
        },
        {
          id: "m3",
          value: "4.9/5",
          description: "Average Rating",
        },
      ]}
      metricsAnimation="blur-reveal"
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardTen
      textboxLayout="split"
      useInvertedBackground={true}
      testimonials={[
        {
          id: "t1",
          title: "Amazing Stay",
          quote: "Seamless booking and the property was exactly as shown!",
          name: "Alice M.",
          role: "World Traveler",
        },
        {
          id: "t2",
          title: "Top Luxury",
          quote: "Incredible experience in Dubai, will book again.",
          name: "Bob D.",
          role: "Business Executive",
        },
        {
          id: "t3",
          title: "Perfect Trip",
          quote: "StayFinder provided the safest and most reliable platform.",
          name: "Charlie G.",
          role: "Adventure Seeker",
        },
        {
          id: "t4",
          title: "Reliable",
          quote: "The map directions saved us so much time in Bali.",
          name: "Diana K.",
          role: "Digital Nomad",
        },
        {
          id: "t5",
          title: "Excellent Service",
          quote: "The concierge service was a life saver during our stay.",
          name: "Ethan P.",
          role: "Frequent Flyer",
        },
      ]}
      title="Global Traveler Stories"
      description="Hear from our guests who experienced the StayFinder difference."
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterSimple
      columns={[
        {
          title: "Company",
          items: [
            {
              label: "About Us",
              href: "#",
            },
            {
              label: "Careers",
              href: "#",
            },
          ],
        },
        {
          title: "Legal",
          items: [
            {
              label: "Privacy Policy",
              href: "#",
            },
            {
              label: "Terms of Service",
              href: "#",
            },
          ],
        },
      ]}
      bottomLeftText="© 2024 StayFinder Pro"
      bottomRightText="Built for Global Travel"
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
