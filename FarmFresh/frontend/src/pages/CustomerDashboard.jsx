import React from "react";
import {
  User,
  ShoppingBag,
  Package,
  MapPin,
  Bell,
  LogOut,
  ChevronRight,
} from "lucide-react";

const CustomerDashboard = () => {
  const customer = {
    id: "CUS001",
    name: "Thanaraj",
    village: "Nagercoil",
  };

  return (
    <div className="min-h-screen bg-green-50">

      {/* Header */}
      <div className="bg-green-700 text-white rounded-b-3xl px-5 py-8 shadow-lg">

        <div className="flex justify-between items-center">

          <div>
            <p className="text-sm opacity-90">Welcome Back 👋</p>

            <h1 className="text-2xl font-bold">{customer.name}</h1>

            <p className="flex items-center gap-1 text-sm mt-1">
              <MapPin size={15} />
              {customer.village}
            </p>
          </div>

          <div className="bg-white/20 p-3 rounded-full">
            <Bell size={22} />
          </div>

        </div>

      </div>

      {/* Customer Info */}

      <div className="px-5 mt-6">

        <div className="bg-white rounded-2xl shadow p-5">

          <h2 className="font-bold text-lg text-green-700">
            Customer Information
          </h2>

          <div className="mt-4 space-y-2">

            <p>
              <span className="font-semibold">Customer ID :</span>{" "}
              {customer.id}
            </p>

            <p>
              <span className="font-semibold">Name :</span>{" "}
              {customer.name}
            </p>

            <p>
              <span className="font-semibold">Village :</span>{" "}
              {customer.village}
            </p>

          </div>

        </div>

      </div>

      {/* Quick Menu */}

      <div className="px-5 mt-6">

        <h2 className="font-bold text-lg mb-3">
          Quick Menu
        </h2>

        <div className="space-y-4">

          <div className="bg-white rounded-xl shadow p-4 flex justify-between items-center cursor-pointer hover:bg-green-100 transition">
            <div className="flex items-center gap-3">
              <ShoppingBag className="text-green-700" />
              <span>Browse Products</span>
            </div>

            <ChevronRight />
          </div>

          <div className="bg-white rounded-xl shadow p-4 flex justify-between items-center cursor-pointer hover:bg-green-100 transition">
            <div className="flex items-center gap-3">
              <Package className="text-green-700" />
              <span>My Orders</span>
            </div>

            <ChevronRight />
          </div>

          <div className="bg-white rounded-xl shadow p-4 flex justify-between items-center cursor-pointer hover:bg-green-100 transition">
            <div className="flex items-center gap-3">
              <User className="text-green-700" />
              <span>My Profile</span>
            </div>

            <ChevronRight />
          </div>

        </div>

      </div>

      {/* Logout */}

      <div className="px-5 mt-10">

        <button className="w-full bg-red-500 hover:bg-red-600 text-white rounded-xl py-4 flex justify-center items-center gap-2">
          <LogOut size={20} />
          Logout
        </button>

      </div>

    </div>
  );
};

export default CustomerDashboard;