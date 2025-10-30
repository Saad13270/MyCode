"use client"

import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import FloatingContactButton from '@/components/FloatingContactButton'
import ServicePageTemplate from '@/components/ServicePageTemplate'
import { Code, Smartphone, Globe, Layers } from 'lucide-react'

export default function SoftwareDevelopmentPage() {
  return (
    <>
      <Navbar />
      <ServicePageTemplate
        title="Software Development"
        subtitle="Custom Software Solutions"
        description="Build scalable, high-performance applications tailored to your business needs. From web to mobile, we deliver software that drives innovation and growth."
        heroImage="https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=1920&h=1080&fit=crop"
        icon={<Code size={40} />}
        color="#FBBF24"
        features={[
          "Full-Stack Web Development",
          "Mobile App Development (iOS & Android)",
          "Progressive Web Apps (PWA)",
          "SaaS Platform Development",
          "API Development & Integration",
          "Microservices Architecture",
          "Legacy System Modernization",
          "Quality Assurance & Testing",
          "Ongoing Maintenance & Support"
        ]}
        benefits={[
          {
            title: "Modern Stack",
            description: "Built with cutting-edge technologies for optimal performance and scalability",
            icon: <Layers size={32} />
          },
          {
            title: "Cross-Platform",
            description: "Seamless experience across web, mobile, and desktop platforms",
            icon: <Smartphone size={32} />
          },
          {
            title: "Global Reach",
            description: "Applications designed to scale globally with multi-language support",
            icon: <Globe size={32} />
          }
        ]}
        technologies={[
          "React",
          "Next.js",
          "Node.js",
          "TypeScript",
          "Python",
          "Go",
          "React Native",
          "Flutter",
          "PostgreSQL",
          "MongoDB",
          "GraphQL",
          "REST API"
        ]}
        caseStudy={{
          title: "SaaS Platform Launch",
          company: "Fintech Startup",
          result: "Developed complete SaaS platform from concept to launch in 6 months, now serving 10,000+ users and processing $50M in transactions monthly.",
          metrics: [
            { value: "10K+", label: "Active Users" },
            { value: "$50M", label: "Monthly Transactions" },
            { value: "6 Months", label: "Time to Market" }
          ]
        }}
      />
      <Footer />
      <FloatingContactButton />
    </>
  )
}