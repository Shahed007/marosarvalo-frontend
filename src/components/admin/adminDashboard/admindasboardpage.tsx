"use client";

// import { RevenueChartCard } from "./ReveniewCard";
import { ClinicTableCard } from "./ClinicTable";
import { MetricCardsRow } from "./MetricCard";
import AdminOverview from "./adminOverview";

// Shared mini chart data

export default function AdminDashboard() {
  return (
    <div>
      <div>
        <h1 className="py-4 md:py-6 lg:py-8  text-[#0B121B] text-xl sm:text-2xl md:text-3xl lg:text-4xl font-semibold">Dashboard</h1>
      </div>
      {/* Metric Cards */}
      <MetricCardsRow />
      {/* Revenue Chart */}
      <AdminOverview />
      {/* Clinic List */}
      <ClinicTableCard />
    </div>
  );
}
