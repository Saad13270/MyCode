"use client"

import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import FloatingContactButton from '@/components/FloatingContactButton'
import ServicePageTemplate from '@/components/ServicePageTemplate'
import { Database, BarChart, Zap, TrendingUp } from 'lucide-react'

export default function DataEngineeringPage() {
  return (
    <>
      <Navbar />
      <ServicePageTemplate
        title="Data Engineering"
        subtitle="Transform Data into Insights"
        description="Build scalable data pipelines and unlock the power of your data. From ETL processes to real-time analytics, we help you make data-driven decisions with confidence."
        heroImage="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/project-uploads/f8397c51-66bb-428d-934c-7b18fb5754bf/generated_images/data-engineering-pipeline-with-flowing-d-69c41bbd-20251030093328.jpg"
        icon={<Database size={40} />}
        color="#10B981"
        features={[
          "Big Data Architecture & Design",
          "ETL/ELT Pipeline Development",
          "Data Warehouse Solutions",
          "Real-time Data Streaming",
          "Data Lake Implementation",
          "Power BI & Tableau Dashboards",
          "Data Quality & Governance",
          "Data Migration & Integration",
          "Advanced Analytics & BI"
        ]}
        benefits={[
          {
            title: "Fast Insights",
            description: "Access real-time data insights with optimized pipelines and processing",
            icon: <Zap size={32} />
          },
          {
            title: "Smart Analytics",
            description: "Turn raw data into actionable insights with advanced visualization",
            icon: <BarChart size={32} />
          },
          {
            title: "Scalable Growth",
            description: "Handle petabytes of data with cloud-native, scalable architectures",
            icon: <TrendingUp size={32} />
          }
        ]}
        technologies={[
          "Apache Spark",
          "Apache Kafka",
          "Snowflake",
          "Databricks",
          "Airflow",
          "dbt",
          "Power BI",
          "Tableau",
          "BigQuery",
          "Redshift",
          "PostgreSQL",
          "MongoDB"
        ]}
        caseStudy={{
          title: "Data Platform Modernization",
          company: "Retail Analytics Company",
          result: "Built modern data platform processing 10TB+ daily, reducing query times from hours to seconds and enabling real-time business intelligence.",
          metrics: [
            { value: "10TB+", label: "Data Processed Daily" },
            { value: "100x", label: "Faster Queries" },
            { value: "Real-time", label: "Analytics" }
          ]
        }}
      />
      <Footer />
      <FloatingContactButton />
    </>
  )
}