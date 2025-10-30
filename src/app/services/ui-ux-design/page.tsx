"use client"

import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import FloatingContactButton from '@/components/FloatingContactButton'
import ServicePageTemplate from '@/components/ServicePageTemplate'
import { Palette, Users, Sparkles, MousePointer } from 'lucide-react'

export default function UIUXDesignPage() {
  return (
    <>
      <Navbar />
      <ServicePageTemplate
        title="UI/UX Design"
        subtitle="Beautiful & Functional Design"
        description="Create stunning, user-centric designs that drive engagement and conversions. Our designers combine aesthetics with usability to deliver exceptional digital experiences."
        heroImage="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/project-uploads/f8397c51-66bb-428d-934c-7b18fb5754bf/generated_images/ui-ux-design-workspace-with-modern-inter-d1bd06f1-20251030093329.jpg"
        icon={<Palette size={40} />}
        color="#FBBF24"
        features={[
          "User Research & Persona Development",
          "Wireframing & Prototyping",
          "UI Design & Visual Identity",
          "Responsive Web Design",
          "Mobile App Design",
          "Design System Creation",
          "Usability Testing & A/B Testing",
          "Accessibility (WCAG) Compliance",
          "3D Design & Animation"
        ]}
        benefits={[
          {
            title: "User-Centered",
            description: "Designs based on real user research and behavior insights",
            icon: <Users size={32} />
          },
          {
            title: "Conversion Focused",
            description: "Optimize every interaction to drive business goals and ROI",
            icon: <MousePointer size={32} />
          },
          {
            title: "Modern Aesthetics",
            description: "Beautiful designs that reflect your brand and delight users",
            icon: <Sparkles size={32} />
          }
        ]}
        technologies={[
          "Figma",
          "Adobe XD",
          "Sketch",
          "Framer",
          "Principle",
          "After Effects",
          "Blender",
          "Spline",
          "Webflow",
          "Tailwind CSS",
          "Material UI",
          "Chakra UI"
        ]}
        caseStudy={{
          title: "E-commerce Redesign",
          company: "Fashion Retail Brand",
          result: "Complete UX overhaul resulting in 60% increase in conversion rate, 40% decrease in cart abandonment, and 75% improvement in mobile user engagement.",
          metrics: [
            { value: "60%", label: "Higher Conversion" },
            { value: "40%", label: "Less Abandonment" },
            { value: "75%", label: "Better Engagement" }
          ]
        }}
      />
      <Footer />
      <FloatingContactButton />
    </>
  )
}