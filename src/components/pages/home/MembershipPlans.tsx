"use client";

import { useState } from "react";
import { Card, Switch, Button } from "antd";
import { CheckOutlined } from "@ant-design/icons";
import Title from "antd/es/typography/Title";
const MembershipPlans = () => {
  const [isYearlyBilling, setIsYearlyBilling] = useState(true);
  const [selectedPlan,] = useState<number | null>(null);

  const plans = [
    {
      id: 1,
      title: "Quarterly",
      price: isYearlyBilling ? "$1205 / yearly" : "$1205 / quarterly",
      originalPrice: isYearlyBilling ? "$1440" : undefined,
      description: "Perfect for getting started",
      features: [
        "Create clinic profile (extra, address, phone, description)",
        "Pint up to 5 services",
        "Access to online booking system limited data",
        "Email notifications for booking",
        "Back analytics (low-plane, total appointments)",
      ],
      isPopular: false,
    },
    {
      id: 2,
      title: "Semi-Annual",
      price: isYearlyBilling ? "$2005 / yearly" : "$2005 / semi-annual",
      originalPrice: isYearlyBilling ? "$2400" : undefined,
      description: "Most popular choice",
      features: [
        "Post unlimited services",
        "Retired booking page",
        "Retired on weekly",
        "Cohabular upgrades",
        "Group in October period",
        "Automated SMS & email members to patients",
        "Back patient requests",
        "Shareholder request",
      ],
      isPopular: true,
    },
    {
      id: 3,
      title: "Annual",
      price: isYearlyBilling ? "$3605 / yearly" : "$3605 / annual",
      originalPrice: isYearlyBilling ? "$4320" : undefined,
      description: "Best value for growing clinics",
      features: [
        "Multiple branches under one account",
        "Unlimited doctors & staff accounts",
        "Advanced booking system (requiring appointments, group briefing)",
        "Digital availability, however reports, difficult demographics",
        "API / EIR integration (if needed)",
        "Premium customer support",
        "Financial placement on homepage / SAR",
      ],
      isPopular: false,
    },
  ];

  return (
    <section className="custom-container mt-[116px]" id="subscription">
      <div className="">
        <div className="text-center mb-12">
          <Title className="!text-[44px] font-bold mb-4">Subscription</Title>
          <p className="text-xl font-semibold text-gray-900 mb-2">
            Flexible Plans for Every Need
          </p>
          <p className="text-base text-gray-600 max-w-3xl mx-auto">
            Every plan includes 30 day free trial
          </p>
        </div>

        {/* Billing Toggle */}
        <div className="flex items-center justify-center gap-[59px] mb-10">
          <div className="flex justify-center items-center">
            <span className={`mr-4 font-medium ${!isYearlyBilling ? "text-gray-900" : "text-gray-500"}`}>
              Basic
            </span>
            <Switch
              checked={isYearlyBilling}
              onChange={setIsYearlyBilling}
              className="bg-gray-300"
              style={{ backgroundColor: isYearlyBilling ? "#1e5a8e" : "#d1d5db" }}
            />
            <span className={`ml-4 font-medium ${isYearlyBilling ? "text-gray-900" : "text-gray-500"}`}>
              Pro
            </span>
          </div>
          {isYearlyBilling && (
            <div className="flex gap-2">
              <span className="text-base text-[#222]">Billed Yearly</span>
              <span
                style={{ padding: "2.25px 9.945px 2.75px 10.305px" }}
                className="inline-block text-white rounded-full bg-[#0B121B] font-dmsans font-medium"
              >
                Save 20%
              </span>
            </div>
          )}
        </div>

        {/* Plan Selection System */}
        <div className="grid grid-cols-1 max-w-6xl mx-auto md:grid-cols-3 gap-6">
          {plans?.map((plan, index) => (
            <Card
              key={index}
              className={`relative hover:!bg-[#225A7F] hover:!text-white transition-colors  border rounded-lg shadow-sm overflow-hidden transition-all duration-300 hover:shadow-md cursor-pointer ${
                plan.isPopular ? "!border-[#1e5a8e] border-2 !bg-[#225A7F] !text-white" : "border-gray-200"
              } ${
                selectedPlan === plan.id ? "ring-2 ring-[#1e5a8e] border-[#1e5a8e] " : ""
              }`}
            >
        

          

              <div className="p-6">
                <h3 className="text-2xl font-bold  mb-2 ">
                  {plan.title}
                </h3>

                <div className="flex items-baseline mb-4">
                  <span className="text-3xl font-extrabold  hover:!text-white">
                    ${plan.price.split(" ")[0].replace('$', '')}
                  </span>
                  <span className="ml-1 text-lg font-medium ">
                    /{plan.price.split("/ ")[1]}
                  </span>

                  {plan.originalPrice && (
                    <span className="ml-2 text-sm  line-through">
                      {plan.originalPrice}
                    </span>
                  )}
                </div>

                <p className=" mb-6 !text-[#225A7F]">{plan.description}</p>

                <ul className="mb-8 space-y-3 ">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-start">
                      <CheckOutlined className="h-5 w-5  mt-0.5 mr-2 flex-shrink-0" />
                      <span className="">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Button
                  className={`!border-0 !rounded-lg w-full ${
                    selectedPlan === plan.id || plan.isPopular
                      ? "!bg-[#fff] !text-[#1e5a8e] hover:!bg-[#fff] hover:!text-[#1e5a8e]"
                      : "!bg-gray-100 !text-gray-700 hover:!bg-gray-200"
                  }`}
                  type="primary"
                  size="large"
                  onClick={(e) => {
                    e.stopPropagation();
                    // Handle buy now logic here
                  }}
                >
                  Buy Plan
                </Button>

               
              </div>
            </Card>
          ))}
        </div>

   
      </div>
    </section>
  );
};

export default MembershipPlans;