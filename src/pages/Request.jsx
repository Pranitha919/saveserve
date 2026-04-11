import React from "react";
import "./Form.css";

function Request() {
  return (
    <div className="bg-gray-100 min-h-screen">

      {/* TOP STRIP */}
      <div className="bg-gray-900 text-white text-center py-2 text-sm">
        Food Waste Reduction Platform
      </div>

      {/* TITLE */}
      <div className="text-center py-10">
        <h1 className="text-4xl font-bold mb-3">
          Request Food Assistance
        </h1>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Submit a request to receive food donations. We connect you with donors in your area to help meet your community's needs.
        </p>
      </div>

      {/* FORM CARD */}
      <div className="max-w-4xl mx-auto bg-white shadow-md rounded-lg p-8">

        {/* Requester Info */}
        <h2 className="text-xl font-semibold mb-4">
          Requester Information
        </h2>

        <div className="space-y-4 mb-6">
          <select className="input">
            <option>Select type</option>
            <option>Individual</option>
            <option>NGO</option>
            <option>Community Center</option>
          </select>

          <div className="grid md:grid-cols-2 gap-4">
            <input className="input" placeholder="Contact Person Name *" />
            <input className="input" placeholder="Email Address *" />
            <input className="input" placeholder="Phone Number *" />
          </div>
        </div>

        {/* Location Info */}
        <h2 className="text-xl font-semibold mb-4">
          Location Information
        </h2>

        <div className="grid md:grid-cols-2 gap-4 mb-6">
          <input className="input md:col-span-2" placeholder="Delivery/Pickup Address *" />
          <input className="input" placeholder="City *" />
          <input className="input" placeholder="State *" />
          <input className="input md:col-span-2" placeholder="ZIP Code *" />
        </div>

        {/* Food Requirements */}
        <h2 className="text-xl font-semibold mb-4">
          Food Requirements
        </h2>

        <div className="grid md:grid-cols-2 gap-4 mb-6">
          <input className="input" placeholder="Number of Beneficiaries *" />

          <select className="input">
            <option>Select quantity</option>
            <option>Small (1-20)</option>
            <option>Medium (20-100)</option>
            <option>Large (100+)</option>
          </select>

          <select className="input">
            <option>Select urgency</option>
            <option>Low</option>
            <option>Medium</option>
            <option>High</option>
          </select>

          <select className="input">
            <option>Select preference</option>
            <option>Pickup</option>
            <option>Delivery</option>
          </select>

          <textarea
            className="input md:col-span-2"
            rows="3"
            placeholder="Food Type Preferences *"
          ></textarea>

          <textarea
            className="input md:col-span-2"
            rows="3"
            placeholder="Additional Information (Optional)"
          ></textarea>
        </div>

        {/* Buttons */}
        <div className="flex justify-end gap-4">
          <button className="px-6 py-2 border rounded-md">
            Clear Form
          </button>
          <button className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700">
            Submit Request
          </button>
        </div>
      </div>

      {/* PROCESS SECTION */}
      <div className="max-w-4xl mx-auto mt-10 bg-green-100 p-6 rounded-lg">
        <h3 className="font-semibold mb-3">
          How the Process Works
        </h3>

        <ul className="list-disc list-inside text-gray-700 space-y-2">
          <li>Submit your request with details about your needs</li>
          <li>Our system matches you with available food donations in your area</li>
          <li>You'll receive notifications when food becomes available</li>
          <li>Coordinate pickup or delivery with the donor</li>
          <li>All food donations are verified for quality and safety standards</li>
        </ul>
      </div>

      {/* FOOTER */}
      <div className="bg-gray-900 text-white mt-16 py-6 text-center">
        © 2026 SaveServe. All rights reserved.
      </div>

    </div>
  );
}

export default Request;
