"use client"

import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import FloatingContactButton from '@/components/FloatingContactButton'
import ServicePageTemplate from '@/components/ServicePageTemplate'
import { Brain, Cpu, Sparkles, Workflow } from 'lucide-react'

export default function AIAutomationPage() {
  return (
    <>
      <Navbar />
      <ServicePageTemplate
        title="AI & Automation"
        subtitle="Intelligent Automation Solutions"
        description="Transform your business operations with cutting-edge AI and intelligent automation. From machine learning to robotic process automation, we help you work smarter, not harder."
        heroImage="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/project-uploads/f8397c51-66bb-428d-934c-7b18fb5754bf/generated_images/artificial-intelligence-and-automation-c-6f276404-20251030093328.jpg"
        icon={<Brain size={40} />}
        color="#FBBF24"
        features={[
          "Custom AI Model Development",
          "Intelligent Chatbots & Virtual Assistants",
          "Robotic Process Automation (RPA)",
          "Predictive Analytics & Forecasting",
          "Natural Language Processing (NLP)",
          "Computer Vision Solutions",
          "Process Mining & Optimization",
          "AI Integration & Deployment",
          "Machine Learning Operations (MLOps)"
        ]}
        benefits={[
          {
            title: "Increased Efficiency",
            description: "Automate repetitive tasks and boost productivity by up to 10x",
            icon: <Workflow size={32} />
          },
          {
            title: "Smart Insights",
            description: "Make data-driven decisions with AI-powered analytics and predictions",
            icon: <Sparkles size={32} />
          },
          {
            title: "24/7 Operation",
            description: "AI systems that work around the clock without human intervention",
            icon: <Cpu size={32} />
          }
        ]}
        technologies={[
          "OpenAI",
          "TensorFlow",
          "PyTorch",
          "LangChain",
          "UiPath",
          "Automation Anywhere",
          "Hugging Face",
          "Azure AI",
          "Amazon SageMaker",
          "Google Vertex AI",
          "Anthropic Claude",
          "MLflow"
        ]}
        caseStudy={{
          title: "Customer Service AI Transformation",
          company: "E-commerce Platform",
          result: "Deployed AI chatbot handling 70% of customer inquiries, reducing response time from hours to seconds and improving customer satisfaction scores by 45%.",
          metrics: [
            { value: "70%", label: "Automated Queries" },
            { value: "45%", label: "Higher Satisfaction" },
            { value: "10x", label: "Faster Response" }
          ]
        }}
      />
      <Footer />
      <FloatingContactButton />
    </>
  )
}