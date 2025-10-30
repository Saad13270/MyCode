"use client"

import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import FloatingContactButton from '@/components/FloatingContactButton'
import ServicePageTemplate from '@/components/ServicePageTemplate'
import { GitBranch, Rocket, Gauge, RefreshCw } from 'lucide-react'

export default function DevOpsPage() {
  return (
    <>
      <Navbar />
      <ServicePageTemplate
        title="DevOps Solutions"
        subtitle="Modern DevOps Practices"
        description="Accelerate your software delivery with modern DevOps practices. We help teams build, test, and deploy faster with automation, CI/CD, and infrastructure as code."
        heroImage="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/project-uploads/f8397c51-66bb-428d-934c-7b18fb5754bf/generated_images/devops-ci-cd-pipeline-visualization-with-074b5273-20251030093324.jpg"
        icon={<GitBranch size={40} />}
        color="#10B981"
        features={[
          "CI/CD Pipeline Setup & Optimization",
          "Container Orchestration (Kubernetes, Docker)",
          "Infrastructure as Code (Terraform, Ansible)",
          "GitOps & Version Control Strategies",
          "Automated Testing & Quality Gates",
          "Monitoring & Observability (Prometheus, Grafana)",
          "Release Management & Blue-Green Deployments",
          "DevSecOps Integration",
          "Performance Optimization"
        ]}
        benefits={[
          {
            title: "Faster Delivery",
            description: "Deploy features and updates 10x faster with automated CI/CD pipelines",
            icon: <Rocket size={32} />
          },
          {
            title: "Higher Quality",
            description: "Catch bugs early with automated testing and continuous feedback",
            icon: <Gauge size={32} />
          },
          {
            title: "Continuous Improvement",
            description: "Iterate rapidly with metrics-driven insights and automation",
            icon: <RefreshCw size={32} />
          }
        ]}
        technologies={[
          "Jenkins",
          "GitHub Actions",
          "GitLab CI",
          "CircleCI",
          "Docker",
          "Kubernetes",
          "Terraform",
          "Ansible",
          "Prometheus",
          "Grafana",
          "ArgoCD",
          "Helm"
        ]}
        caseStudy={{
          title: "DevOps Transformation",
          company: "SaaS Startup",
          result: "Reduced deployment time from days to minutes, increased deployment frequency by 20x, and achieved 99.9% uptime with automated rollbacks.",
          metrics: [
            { value: "20x", label: "More Deployments" },
            { value: "95%", label: "Faster Time to Market" },
            { value: "99.9%", label: "System Uptime" }
          ]
        }}
      />
      <Footer />
      <FloatingContactButton />
    </>
  )
}