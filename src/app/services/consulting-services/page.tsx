"use client"

import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import FloatingContactButton from '@/components/FloatingContactButton'
import ServicePageTemplate from '@/components/ServicePageTemplate'
import { Users, Target, Lightbulb, TrendingUp } from 'lucide-react'

export default function ConsultingServicesPage() {
  return (
    <>
      <Navbar />
      <ServicePageTemplate
        title="Consulting Services"
        subtitle="Strategic IT Advisory"
        description="Navigate your digital transformation journey with expert guidance. Our consultants provide strategic insights and actionable roadmaps to help you achieve your technology goals."
        heroImage="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/project-uploads/f8397c51-66bb-428d-934c-7b18fb5754bf/generated_images/consulting-services-illustration-with-bu-6ea606bb-20251030093328.jpg"
        icon={<Users size={40} />}
        color="#10B981"
        features={[
          "Digital Transformation Strategy",
          "IT Infrastructure Assessment",
          "Technology Roadmap Development",
          "Security Audits & Compliance Reviews",
          "Cloud Migration Planning",
          "AI Transformation Consulting",
          "Process Optimization & Automation",
          "Vendor Selection & Evaluation",
          "24/7 Managed IT Services"
        ]}
        benefits={[
          {
            title: "Expert Guidance",
            description: "Access decades of combined experience from industry-leading consultants",
            icon: <Lightbulb size={32} />
          },
          {
            title: "Strategic Vision",
            description: "Develop clear roadmaps aligned with your business objectives",
            icon: <Target size={32} />
          },
          {
            title: "Measurable Results",
            description: "Track progress with KPIs and achieve tangible business outcomes",
            icon: <TrendingUp size={32} />
          }
        ]}
        technologies={[
          "TOGAF",
          "ITIL",
          "Agile",
          "Scrum",
          "SAFe",
          "Lean",
          "Six Sigma",
          "COBIT",
          "ISO 27001",
          "NIST",
          "PMP",
          "Prince2"
        ]}
        caseStudy={{
          title: "Digital Transformation",
          company: "Manufacturing Corporation",
          result: "Led 3-year digital transformation initiative, modernizing legacy systems and implementing cloud-first strategy, resulting in $5M annual savings.",
          metrics: [
            { value: "$5M", label: "Annual Savings" },
            { value: "70%", label: "Process Efficiency" },
            { value: "3 Years", label: "Transformation" }
          ]
        }}
      />
      <Footer />
      <FloatingContactButton />
    </>
  )
}