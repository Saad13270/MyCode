"use client"

import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import FloatingContactButton from '@/components/FloatingContactButton'
import ServicePageTemplate from '@/components/ServicePageTemplate'
import { Shield, Lock, Eye, AlertTriangle } from 'lucide-react'

export default function CybersecurityPage() {
  return (
    <>
      <Navbar />
      <ServicePageTemplate
        title="Cybersecurity"
        subtitle="Advanced Security Solutions"
        description="Protect your business with enterprise-grade cybersecurity solutions. We provide comprehensive security strategies to safeguard your digital assets against evolving threats."
        heroImage="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/project-uploads/f8397c51-66bb-428d-934c-7b18fb5754bf/generated_images/cybersecurity-shield-illustration-with-d-5254d17b-20251030093328.jpg"
        icon={<Shield size={40} />}
        color="#10B981"
        features={[
          "Zero Trust Security Architecture",
          "SOC Setup & Management",
          "Advanced Firewall Configuration",
          "Real-time Threat Detection & Response",
          "Security Compliance (ISO, GDPR, PCI DSS, HIPAA)",
          "Penetration Testing & Vulnerability Assessment",
          "Security Awareness Training",
          "Incident Response & Recovery",
          "24/7 Security Monitoring"
        ]}
        benefits={[
          {
            title: "Proactive Protection",
            description: "Stay ahead of threats with AI-powered threat intelligence and real-time monitoring",
            icon: <Eye size={32} />
          },
          {
            title: "Compliance Ready",
            description: "Meet industry standards and regulatory requirements with confidence",
            icon: <Lock size={32} />
          },
          {
            title: "Rapid Response",
            description: "Minimize impact with 24/7 incident response and automated threat mitigation",
            icon: <AlertTriangle size={32} />
          }
        ]}
        technologies={[
          "Palo Alto",
          "Fortinet",
          "CrowdStrike",
          "Splunk",
          "Cisco",
          "Microsoft Sentinel",
          "Cloudflare",
          "Snyk",
          "Tenable",
          "Qualys",
          "SentinelOne",
          "Okta"
        ]}
        caseStudy={{
          title: "Healthcare Security Transformation",
          company: "Major Healthcare Provider",
          result: "Implemented comprehensive security infrastructure protecting 50M+ patient records while achieving HIPAA compliance and reducing security incidents by 85%.",
          metrics: [
            { value: "85%", label: "Fewer Incidents" },
            { value: "100%", label: "HIPAA Compliant" },
            { value: "24/7", label: "Threat Monitoring" }
          ]
        }}
      />
      <Footer />
      <FloatingContactButton />
    </>
  )
}