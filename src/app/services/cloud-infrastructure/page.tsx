"use client"

import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import FloatingContactButton from '@/components/FloatingContactButton'
import ServicePageTemplate from '@/components/ServicePageTemplate'
import { Cloud, Shield, Zap, TrendingUp } from 'lucide-react'

export default function CloudInfrastructurePage() {
  return (
    <>
      <Navbar />
      <ServicePageTemplate
        title="Cloud Infrastructure"
        subtitle="Enterprise Cloud Solutions"
        description="Build, migrate, and optimize your cloud infrastructure with industry-leading practices. We help businesses leverage the full potential of cloud computing."
        heroImage="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/project-uploads/f8397c51-66bb-428d-934c-7b18fb5754bf/generated_images/modern-cloud-infrastructure-technology-i-4a17f6d8-20251030093327.jpg"
        icon={<Cloud size={40} />}
        color="#FBBF24"
        features={[
          "Multi-Cloud Architecture Design",
          "Cloud Migration & Modernization",
          "Infrastructure as Code (IaC)",
          "Kubernetes & Container Orchestration",
          "Auto-scaling & Load Balancing",
          "Cloud Cost Optimization",
          "Disaster Recovery & Backup Solutions",
          "Cloud Security & Compliance",
          "24/7 Cloud Monitoring & Support"
        ]}
        benefits={[
          {
            title: "High Availability",
            description: "99.99% uptime with redundant systems and automatic failover mechanisms",
            icon: <Shield size={32} />
          },
          {
            title: "Performance",
            description: "Lightning-fast response times with globally distributed infrastructure",
            icon: <Zap size={32} />
          },
          {
            title: "Scalability",
            description: "Seamlessly scale resources up or down based on demand",
            icon: <TrendingUp size={32} />
          }
        ]}
        technologies={[
          "AWS",
          "Azure",
          "Google Cloud",
          "Terraform",
          "Kubernetes",
          "Docker",
          "Ansible",
          "CloudFormation",
          "Helm",
          "Prometheus",
          "Grafana",
          "EKS",
          "AKS",
          "GKE"
        ]}
        caseStudy={{
          title: "Enterprise Cloud Migration",
          company: "Fortune 500 Financial Services",
          result: "Successfully migrated 200+ applications to AWS, achieving significant cost savings and improved performance with zero downtime.",
          metrics: [
            { value: "40%", label: "Cost Reduction" },
            { value: "99.99%", label: "Uptime SLA" },
            { value: "3x", label: "Faster Deployment" }
          ]
        }}
      />
      <Footer />
      <FloatingContactButton />
    </>
  )
}