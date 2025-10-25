"use client";

import React, { useState } from "react";
import { Card, Table, Tag, Typography, Button } from "antd";
import type { ColumnsType } from "antd/es/table";
import upcomingAppointIcon from "@/assets/icons/upcomming.png";
import Image from "next/image";
import CustomPagination from "../shared/CustomPagination";

const { Title } = Typography;

export type AppointmentStatus = "Scheduled" | "Cancelled";

export interface Appointment {
  id: string;
  patientName: string;
  discipline: string;
  serviceType: string;
  dateTime: string;
  specialist: string;
  status: AppointmentStatus;
}

interface UpcomingAppointmentsProps {
  data: Appointment[];
  onViewAll?: boolean;
}

const UpcomingAppointments: React.FC<UpcomingAppointmentsProps> = ({
  data,
  onViewAll,
}) => {
  const columns: ColumnsType<Appointment> = [
    { title: "ID", dataIndex: "id", key: "id" },
    { title: "Patient Name", dataIndex: "patientName", key: "patientName" },
    { title: "Discipline", dataIndex: "discipline", key: "discipline" },
    { title: "Service Type", dataIndex: "serviceType", key: "serviceType" },
    { title: "Date & Time", dataIndex: "dateTime", key: "dateTime" },
    { title: "Specialist", dataIndex: "specialist", key: "specialist" },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      render: (status: AppointmentStatus) => {
        const isScheduled = status === "Scheduled";
        return (
          <Tag
            className={`!px-3 !py-1 rounded-full text-sm font-medium ${
              isScheduled
                ? "!bg-[#E6F7FE] !text-[#007A9C] !border-0"
                : "!bg-[#FEF7F7] !text-[#F45B69] !border-0"
            }`}
          >
            {status}
          </Tag>
        );
      },
    },
  ];

  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  const handlePageChange = (page: number, size?: number) => {
    setCurrentPage(page);
    if (size) setPageSize(size);
  };

  // Slice the data based on currentPage and pageSize
  const paginatedData = data.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  return (
    <Card
      className=" !mt-6"
      bodyStyle={{ padding: 0 }}
      style={{ border: "none" }}
      title={
        <div className="flex mt-1 flex-col sm:flex-row sm:justify-between sm:items-center gap-2 sm:gap-0 w-full">
          {/* Title + icon */}
          <div className="flex items-center mb-[20px] gap-[12px] justify-center sm:justify-start text-center sm:text-left">
            <Title
              level={4}
              className="!mb-0 !text-[#0B121B] !font-semibold flex items-center gap-3 text-base sm:text-lg md:text-xl"
            >
              <Image
                src={upcomingAppointIcon}
                alt="upcoming icon"
                className="w-5 h-5 sm:w-[32px] sm:h-[32px]"
              />
              Upcoming Appointments
            </Title>
          </div>

          {/* View All button */}
          {onViewAll && (
            <div className="flex justify-center sm:justify-end mt-1 sm:mt-0">
              <Button
                type="link"
                className="!text-[#0B121B] !text-sm sm:!text-base"
              >
                View All
              </Button>
            </div>
          )}
        </div>
      }
    >
      <Table
        className="[&_.ant-table-thead>tr>th]:bg-gray-50 [&_.ant-table-thead>tr>th]:text-gray-500 [&_.ant-table-thead>tr>th]:font-medium [&_.ant-table-thead>tr>th]:text-sm [&_.ant-table-thead>tr>th]:py-3"
        columns={columns}
        dataSource={paginatedData}
        scroll={{ x: true }}
        rowKey="id"
        pagination={false}
      style={{
          borderRadius: "12px",
          overflow: "hidden",
          backgroundColor: "#F1F4F6",
          border: "1px solid #e5e7eb",
          fontFamily: "'Inter', sans-serif",
          
        }}
        components={{
          header: {
            cell: (props) => (
              <th
                {...props}
                style={{
                  backgroundColor: "#6B91A31A",
                  padding: "16px",
                  fontWeight: "600",
                  color: "#4180AB",
                  borderBottom: "2px solid #e2e8f0",
                }}
              />
            ),
          },
        }}
      />

      {/* Custom pagination */}
      <CustomPagination
        currentPage={currentPage}
        total={data.length}
        pageSize={pageSize}
        onPageChange={handlePageChange}
      />


          <style jsx>{`
   :global(.ant-card .ant-card-head) {
        padding: 0;
        }



      `}</style>
    </Card>




  );
};

export default UpcomingAppointments;
