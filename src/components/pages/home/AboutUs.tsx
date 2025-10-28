"use client"

import { Button, Row, Col, Card } from "antd"
import Image from "next/image"
import img from "@/assets/about/1.png"
export default function AboutUs() {
  const stats = [
    {
      title: "15 million+",
      subtitle: "Patients already trust and use our platform",
      image: img,
    },
    {
      title: "Improved Clinic Growth",
      subtitle: "Patients already trust and use our platform",
      image: img,
    },
    {
      title: "Patient Rating",
      subtitle: "Patients report being very satisfied with their experience",
      image: img,
    },
    {
      title: "100K+",
      subtitle: "Doctors, therapists, and healthcare professionals actively using it",
      image: img,
    },
  ]

  return (
    <div className="custom-container" id="about">
      {/* Hero Section */}
      <div style={{ padding: "100px 40px", backgroundColor: "#fff" }}>
        <Row gutter={[64, 64]} align="middle">
          {/* Left Content */}
          <Col xs={24} md={12}>
            <div>
              <h1
                style={{
                  fontSize: "48px",
                  fontWeight: "800",
                  lineHeight: "1.2",
                  marginBottom: "24px",
                  color: "#000",
                  letterSpacing: "-0.5px",
                }}
              >
                The Leading Platform for Patient Management
              </h1>
              <Button
                type="primary"
                size="large"
                style={{
                  fontFamily: "urbanist",
                  backgroundColor: "#1e5a8e",
                  borderColor: "#1e5a8e",
                  fontSize: "16px",
                  height: "40px",
                  paddingLeft: "32px",
                  paddingRight: "32px",
                  fontWeight: "600",
                }}
              >
                Learn more
              </Button>
            </div>
          </Col>

          {/* Right Stats Grid */}
          <Col xs={24} md={12}>
            <Row gutter={[24, 24]}>
              {stats.map((stat, index) => (
                <Col xs={24} sm={12} key={index}>
                  <Card
                    style={{
                      borderRadius: "12px",
                      boxShadow: "0 2px 12px rgba(0, 0, 0, 0.06)",
                      border: "1px solid #f0f0f0",
                      textAlign: "center",
                      padding: "32px 24px",
                      transition: "all 0.3s ease",
                      cursor: "pointer",
                    }}
                    bodyStyle={{ padding: "0" }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.boxShadow = "0 8px 24px rgba(0, 0, 0, 0.12)"
                      e.currentTarget.style.transform = "translateY(-4px)"
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.boxShadow = "0 2px 12px rgba(0, 0, 0, 0.06)"
                      e.currentTarget.style.transform = "translateY(0)"
                    }}
                  >
                    <div style={{ marginBottom: "16px", display: "flex", justifyContent: "center" }}>
                      <Image
                        src={stat.image || "/placeholder.svg"}
                        alt={stat.title}
                        width={64}
                        height={64}
                        style={{ borderRadius: "8px" }}
                      />
                    </div>
                    <h3
                      style={{
                        fontSize: "18px",
                        fontWeight: "700",
                        marginBottom: "8px",
                        color: "#1e5a8e",
                      }}
                    >
                      {stat.title}
                    </h3>
                    <p
                      style={{
                        fontSize: "14px",
                        color: "#666",
                        lineHeight: "1.6",
                        margin: "0",
                      }}
                    >
                      {stat.subtitle}
                    </p>
                  </Card>
                </Col>
              ))}
            </Row>
          </Col>
        </Row>
      </div>
    </div>
  )
}
