import React from "react";

function Donate() {
  return (
    <div className="bg-gray-100 min-h-screen">

      {/* TOP STRIP */}
      <div className="bg-gray-900 text-white text-center py-2 text-sm">
        Food Waste Reduction Platform
      </div>

      {/* PAGE TITLE */}
      <div className="text-center py-10">
        <h1 className="text-4xl font-bold mb-3">
          Donate Surplus Food
        </h1>
        <p className="text-gray-600">
          Help reduce food waste and support those in need. Fill out the form below to donate your surplus food.
        </p>
      </div>

      {/* FORM CARD */}
      <div className="max-w-4xl mx-auto bg-white shadow-md rounded-lg p-8">

        {/* Donor Info */}
        <h2 className="text-xl font-semibold mb-4">Donor Information</h2>

        <div className="grid md:grid-cols-2 gap-4 mb-6">
          <input className="input" placeholder="Full Name *" />
          <input className="input" placeholder="Organization Name (Optional)" />
          <input className="input" placeholder="Email Address *" />
          <input className="input" placeholder="Phone Number *" />
        </div>

        {/* Food Details */}
        <h2 className="text-xl font-semibold mb-4">Food Details</h2>

        <div className="grid md:grid-cols-2 gap-4 mb-6">
          <input className="input" placeholder="Food Type *" />
          <select className="input">
            <option>Select category</option>
            <option>Cooked Meals</option>
            <option>Vegetables</option>
            <option>Fruits</option>
            <option>Bakery</option>
          </select>
          <input className="input" placeholder="Quantity *" />
          <select className="input">
            <option>Select unit</option>
            <option>Kg</option>
            <option>Liters</option>
            <option>Packets</option>
          </select>
          <input type="date" className="input md:col-span-2" />
        </div>

        {/* Pickup Details */}
        <h2 className="text-xl font-semibold mb-4">Pickup Details</h2>

        <div className="grid md:grid-cols-2 gap-4 mb-6">
          <input className="input md:col-span-2" placeholder="Pickup Address *" />
          <input className="input" placeholder="City *" />
          <input className="input" placeholder="State *" />
          <input className="input" placeholder="ZIP Code *" />
          <input type="date" className="input" />
          <select className="input">
            <option>Select time</option>
            <option>Morning</option>
            <option>Afternoon</option>
            <option>Evening</option>
          </select>
        </div>

        <textarea
          className="input w-full mb-6"
          rows="3"
          placeholder="Special Instructions (Optional)"
        ></textarea>

        {/* Buttons */}
        <div className="flex justify-end gap-4">
          <button className="px-6 py-2 border rounded-md">
            Clear Form
          </button>
          <button className="bg-green-600 text-white px-6 py-2 rounded-md hover:bg-green-700">
            Submit Donation
          </button>
        </div>
      </div>

      {/* What Happens Next */}
      <div className="max-w-4xl mx-auto mt-10 bg-blue-100 p-6 rounded-lg">
        <h3 className="font-semibold mb-3">What Happens Next?</h3>
        <ul className="list-disc list-inside text-gray-700 space-y-2">
          <li>We'll review your donation and match it with nearby organizations</li>
          <li>You'll receive confirmation within 24 hours</li>
          <li>A coordinator will contact you for pickup details</li>
          <li>Track your donation impact through dashboard</li>
        </ul>
      </div>

      {/* Footer */}
      <div className="bg-gray-900 text-white mt-16 py-6 text-center">
        © 2026 SaveServe. All rights reserved.
      </div>

    </div>
  );
}

export default Donate;