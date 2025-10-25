import React from "react";
import { Card, Typography, Row, Col, Space } from "antd";

interface UserInfoProps {
  number?: string;
  email?: string;
  dateOfBirth?: string;
  contactsWay?: string[];
  address?: string;
  gender?: string;
  lastAppoint?: string;
}

const UserInfoCard: React.FC<UserInfoProps> = ({
  number = "+144 2154 212",
  email = "xyz32@gmail.com",
  dateOfBirth = "12/02/1995",
  contactsWay = ["Whatsapp", "SMS"],
  address = "Dhaka Bangladesh",
  gender = "Male",
  lastAppoint = "12 April, 2025",
}) => {
  const InfoItem: React.FC<{
    label: string;
    value: React.ReactNode;
  }> = ({ label, value }) => (
    <Col
      xs={24}  // full width on mobile
      sm={12}  // 2 per row on small screens
      md={8}   // 3 per row on medium screens
      lg={6}   // 4 per row on large screens
      className="!p-[10px]"
    >
      <Space direction="vertical" size={4}>
        <Typography style={{ fontSize: "13px", fontWeight: 400, color: "#555" }}>
          {label}:
        </Typography>
        <Typography style={{ fontSize: "14px", color: "#262626", fontWeight: 600 }}>
          {value}
        </Typography>
      </Space>
    </Col>
  );

  return (
    <Card
      style={{
        borderRadius: 8,
        border: "1px solid #e8e8e8",
        boxShadow: "none",
        width: "100%",
      }}
      bodyStyle={{ padding: "25px 16px" }}
    >
      <Row gutter={[24, 20]}>
        <InfoItem label="Number" value={number} />
        <InfoItem label="Email" value={email} />
        <InfoItem label="Date of Birth" value={dateOfBirth} />
        <InfoItem
          label="Contacts Way"
          value={
            <Space direction="vertical" size={2}>
              {contactsWay.map((contact, index) => (
                <Typography key={index} style={{ fontSize: 14, fontWeight: 600 }}>
                  {contact}
                </Typography>
              ))}
            </Space>
          }
        />
        <InfoItem label="Address" value={address} />
        <InfoItem label="Gender" value={gender} />
        <InfoItem label="Last Appointment" value={lastAppoint} />
      </Row>
    </Card>
  );
};

export default UserInfoCard;
