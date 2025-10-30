"use client"

import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import FloatingContactButton from '@/components/FloatingContactButton'
import ServicePageTemplate from '@/components/ServicePageTemplate'
import { Network, Shield, Wifi, Server } from 'lucide-react'

export default function NetworkingPage() {
  return (
    <>
      <Navbar />
      <ServicePageTemplate
        title="Networking"
        subtitle="Enterprise Network Solutions"
        description="Design, implement, and manage robust network infrastructure for seamless connectivity. Our networking experts ensure your infrastructure is secure, reliable, and scalable."
        heroImage="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/project-uploads/f8397c51-66bb-428d-934c-7b18fb5754bf/generated_images/network-infrastructure-diagram-with-inte-ebeed7ac-20251030093325.jpg"
        icon={<Network size={40} />}
        color="#FBBF24"
        features={[
          "Network Design & Architecture",
          "Routing & Switching Configuration",
          "VPN & Remote Access Solutions",
          "Wireless Network Implementation",
          "Network Security & Firewalls",
          "Load Balancing & Traffic Management",
          "SD-WAN Implementation",
          "Linux Server Administration",
          "24/7 Network Monitoring & Support"
        ]}
        benefits={[
          {
            title: "High Performance",
            description: "Optimized network infrastructure for maximum speed and reliability",
            icon: <Wifi size={32} />
          },
          {
            title: "Secure Connectivity",
            description: "Enterprise-grade security with advanced firewall and VPN solutions",
            icon: <Shield size={32} />
          },
          {
            title: "Always Available",
            description: "99.9% uptime with redundant systems and proactive monitoring",
            icon: <Server size={32} />
          }
        ]}
        technologies={[
          "Cisco",
          "Juniper",
          "Palo Alto",
          "Fortinet",
          "Aruba",
          "Meraki",
          "pfSense",
          "Linux",
          "Ubuntu",
          "RHEL",
          "VMware",
          "Wireshark"
        ]}
        caseStudy={{
          title: "Campus Network Upgrade",
          company: "University System",
          result: "Redesigned network infrastructure serving 50,000+ users across 15 buildings, achieving 10Gbps speeds and reducing downtime by 90%.",
          metrics: [
            { value: "10Gbps", label: "Network Speed" },
            { value: "90%", label: "Less Downtime" },
            { value: "50K+", label: "Users Supported" }
          ]
        }}
      />
      <Footer />
      <FloatingContactButton />
    </>
  )
}