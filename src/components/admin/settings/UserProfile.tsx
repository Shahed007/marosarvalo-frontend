"use client";

import Image from "next/image";
import { FiPhone, FiMail, FiMapPin } from "react-icons/fi";
import { Modal, Button } from "antd";
import { useState } from "react";

export default function UserProfile() {
  // 🔹 User Profile Data
  const userData = {
    name: "Joohn Emily Carter",
    email: "giangbanganh@gmail.com",
    phone: "+84 0373467950",
    address: "Dhaka, Bangladesh",
    avatar: "/images/avatar.png",
    introduction: "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
  };

  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [formValues, setFormValues] = useState({ ...userData });

  // Handle input changes
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormValues((prev) => ({ ...prev, [name]: value }));
  };

  // Handle form submit
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Updated Profile:", formValues);
    // Here you can send data to API
    setIsEditModalOpen(false);
  };

  // Open modal
  const openEditModal = () => {
    setIsEditModalOpen(true);
  };

  // Close modal
  const closeEditModal = () => {
    setIsEditModalOpen(false);
    // Optionally reset form if needed
    // setFormValues({ ...userData });
  };

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-8 md:p-8 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between relative">
      {/* Left Section */}
      <div className="flex items-start gap-4 md:gap-6 w-full md:w-auto">
        <div className="flex-shrink-0">
          <Image
            src={userData.avatar}
            alt={userData.name}
            width={70}
            height={70}
            className="rounded-full object-cover border border-gray-200"
          />
        </div>

        <div>
          <h2 className="text-lg font-semibold text-gray-900">{userData.name}</h2>
          <p className="text-sm text-gray-600 mt-1">
            <span className="font-semibold text-gray-700">Introduction:</span>
          </p>
          <p className="text-sm text-gray-500 mt-1 leading-relaxed max-w-sm line-clamp-2">
            {userData.introduction}
          </p>
        </div>
      </div>

      {/* Right Section - Contact Info */}
      <div className="mt-6 md:mt-0 flex flex-col gap-3 md:gap-4 w-full md:w-72">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <FiPhone className="w-4 h-4 text-gray-800" />
            <span className="text-sm font-medium text-gray-800">Contact</span>
          </div>
          <span className="text-sm text-gray-600">{userData.phone}</span>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <FiMail className="w-4 h-4 text-gray-800" />
            <span className="text-sm font-medium text-gray-800">Email</span>
          </div>
          <span className="text-sm text-gray-600 truncate">{userData.email}</span>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <FiMapPin className="w-4 h-4 text-gray-800" />
            <span className="text-sm font-medium text-gray-800">Address</span>
          </div>
          <span className="text-sm text-gray-600">{userData.address}</span>
        </div>
      </div>

      {/* Edit Icon Button */}
      <button
        className="absolute me-3 cursor-pointer top-1 right-1 text-gray-500 hover:text-gray-700 transition-colors focus:outline-none"
        aria-label="Edit profile"
        onClick={openEditModal}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="17"
          height="20"
          viewBox="0 0 17 20"
          fill="none"
        >
          <path
            d="M9.31548 3.1074L13.2369 7.44086M1.32422 19.2283H15.9249M1.639 14.7796L2.07737 11.4048C2.10096 11.1844 2.19308 10.9799 2.33791 10.8264L10.9321 1.30426C11.0425 1.17944 11.1802 1.08836 11.3318 1.03985C11.4834 0.991337 11.6437 0.987043 11.7972 1.02738C12.5902 1.26063 13.3111 1.72784 13.8833 2.37925C14.4751 3.01189 14.9005 3.81091 15.114 4.69082C15.1469 4.86114 15.1412 5.03785 15.0975 5.20515C15.0537 5.37245 14.9732 5.52513 14.8632 5.64954L6.26996 15.1717C6.1218 15.3234 5.93706 15.424 5.73822 15.4614L2.68203 15.9462C2.53967 15.9675 2.39479 15.9519 2.25879 15.9006C2.1228 15.8494 1.99939 15.7638 1.89829 15.6508C1.79718 15.5377 1.72115 15.4001 1.67615 15.249C1.63116 15.0978 1.61844 14.9371 1.639 14.7796Z"
            stroke="#11111B"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>

      {/* Edit Administrator Modal */}
      <Modal
        title={
          <div className="text-center text-2xl md:text-[30px] text-[#000000] font-semibold">
            Edit Administrator
          </div>
        }
        open={isEditModalOpen}
        onCancel={closeEditModal}
        footer={null}
        width={1200}
        centered
        destroyOnClose
        className="rounded border border-[#225A7F]"
        bodyStyle={{ padding: 0 }}
        closeIcon={
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="28"
            height="28"
            viewBox="0 0 28 28"
            fill="none"
          >
            <rect width="28" height="28" rx="4" fill="#EB3C13" />
            <path
              d="M19.6875 8.3125L8.3125 19.6875M8.3125 8.3125L19.6875 19.6875"
              stroke="white"
              strokeWidth="2.625"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        }
      >
        <form onSubmit={handleSubmit} className="w-full">
          <div className="px-6 py-8 space-y-6">
            <div className="overflow-hidden border border-gray-200 rounded-md bg-white shadow-sm">
              <div className="border-b border-gray-200 px-6 py-8 flex items-start gap-6">
                {/* Profile Image in Modal Header */}
                <div className="flex-shrink-0">
                  <Image
                    src={formValues.avatar}
                    alt={formValues.name}
                    width={80}
                    height={80}
                    className="rounded-full object-cover border border-gray-300"
                  />
                </div>
                <div>
                  <h2 className="text-xl font-semibold text-gray-900">
                    {formValues.name}
                  </h2>
                  <p className="text-sm text-gray-600 mt-1">
                    Editing administrator details
                  </p>
                </div>
              </div>

              <div className="px-6 pt-6 pb-4 space-y-4">
                {/* Name */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="block text-sm font-medium text-gray-700">
                      Full Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formValues.name}
                      onChange={handleChange}
                      className="w-full rounded border border-gray-300 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-[#225A7F] focus:border-[#225A7F]"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="block text-sm font-medium text-gray-700">
                      Email <span className="text-red-500">*</span>
                    </label>
                    <input
                    disabled
                      type="email"
                      name="email"
                      value={formValues.email}
                      onChange={handleChange}
                      className="w-full rounded border border-gray-300 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-[#225A7F] focus:border-[#225A7F]"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="block text-sm font-medium text-gray-700">
                      Phone number
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formValues.phone}
                      onChange={handleChange}
                      placeholder="+0"
                      className="w-full rounded border border-gray-300 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-[#225A7F]"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="block text-sm font-medium text-gray-700">
                      Address <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      name="address"
                      value={formValues.address}
                      onChange={handleChange}
                      className="w-full rounded border border-gray-300 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-[#225A7F] focus:border-[#225A7F]"
                    />
                  </div>
                </div>
              </div>

              <div className="flex justify-end gap-4 pt-4 pb-8 px-6">
                <Button
                  type="default"
                  onClick={closeEditModal}
                  size="large"
                  className="px-6"
                >
                  Cancel
                </Button>
                <Button
                  type="primary"
                  htmlType="submit"
                  size="large"
                  className="min-w-[150px] px-6 bg-[#225A7F] border-[#225A7F] font-semibold hover:bg-[#1a4b6b]"
                >
                  Save Changes
                </Button>
              </div>
            </div>
          </div>
        </form>
      </Modal>
    </div>
  );
}