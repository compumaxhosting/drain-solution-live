import AboutSection from "@/components/home-page/AboutSection"
import CoverageSection from "@/components/home-page/CoverageSection"
import HeroSection from "@/components/home-page/HeroSection"
import RecentWorkSection from "@/components/home-page/RecentWorkSection"
import ServicesMarquee from "@/components/home-page/ServicesMarquee"
import ServicesSection from "@/components/home-page/ServicesSection"
import WhyChooseUsSection from "@/components/home-page/WhyChooseUsSection"
import WhatToExpectSection from "@/components/home-page/WhatToExpectSection"
import dynamic from "next/dynamic"

const DynamicReviewsSection = dynamic(
  () => import("@/components/home-page/ReviewsSection"),
  {
    loading: () => (
      <section className="h-96 animate-pulse bg-stone-100" aria-label="Loading reviews" />
    ),
  },
)

const page = () => {
  return (
    <>
    <HeroSection />
    <ServicesMarquee />
    <WhatToExpectSection />
    <AboutSection />
    <CoverageSection />
    <ServicesSection />
    <WhyChooseUsSection />
    <RecentWorkSection />
    <DynamicReviewsSection />
    </>
  )
}

export default page