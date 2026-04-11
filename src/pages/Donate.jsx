import React, { useState } from "react";
import axios from "axios";
import "./Form.css";

const Donate = () => {

  const [form, setForm] = useState({
    name: "",
    org: "",
    email: "",
    phone: "",
    foodType: "",
    category: "",
    quantity: "",
    unit: "",
    expiry: "",
    address: "",
    city: "",
    state: "",
    zip: "",
    pickupDate: "",
    time: "",
    notes: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post("http://localhost:8081/food/add", form);
      alert("Donation Saved ✅");
    } catch (err) {
      alert("Error ❌");
    }
  };

  return (
    <div className="page">

      <div className="top-bar">Food Waste Reduction Platform</div>

      <h1 className="heading">Donate Surplus Food</h1>
      <p className="sub">
        Help reduce food waste and support those in need.
      </p>

      <form className="card" onSubmit={handleSubmit}>

        {/* DONOR */}
        <h3>Donor Information</h3>
        <div className="grid">
          <input name="name" onChange={handleChange} placeholder="Full Name *" />
          <input name="org" onChange={handleChange} placeholder="Organization Name (Optional)" />
          <input name="email" onChange={handleChange} placeholder="Email Address *" />
          <input name="phone" onChange={handleChange} placeholder="Phone Number *" />
        </div>

        {/* FOOD */}
        <h3>Food Details</h3>
        <div className="grid">
          <input name="foodType" onChange={handleChange} placeholder="Food Type *" />

          {/* CATEGORY */}
          <select name="category" onChange={handleChange}>
            <option value="">Select category</option>
            <option>Cooked Food</option>
            <option>Raw Food</option>
            <option>Packaged Food</option>
            <option>Fruits & Vegetables</option>
            <option>Bakery Items</option>
          </select>

          <input name="quantity" onChange={handleChange} placeholder="Quantity *" />

          {/* UNIT */}
          <select name="unit" onChange={handleChange}>
            <option value="">Select unit</option>
            <option>kg</option>
            <option>grams</option>
            <option>plates</option>
            <option>packets</option>
            <option>liters</option>
          </select>

          <input type="date" name="expiry" onChange={handleChange} className="full" />
        </div>

        {/* PICKUP */}
        <h3>Pickup Details</h3>
        <div className="grid">
          <input name="address" onChange={handleChange} placeholder="Pickup Address *" className="full"/>
          <input name="city" onChange={handleChange} placeholder="City *" />
          <input name="state" onChange={handleChange} placeholder="State *" />
          <input name="zip" onChange={handleChange} placeholder="ZIP Code *" />

          <input type="date" name="pickupDate" onChange={handleChange} className="full"/>

          {/* TIME */}
          <select name="time" onChange={handleChange} className="full">
            <option value="">Select time</option>
            <option>Morning (8 AM - 12 PM)</option>
            <option>Afternoon (12 PM - 4 PM)</option>
            <option>Evening (4 PM - 8 PM)</option>
            <option>Night (8 PM - 11 PM)</option>
          </select>

          <textarea name="notes" onChange={handleChange} placeholder="Special Instructions (Optional)" />
        </div>

        <div className="btn-row">
          <button type="reset" className="btn-light">Clear Form</button>
          <button type="submit" className="btn-green">Submit Donation</button>
        </div>

      </form>

      <div className="info">
        <h4>What Happens Next?</h4>
        <ul>
          <li>We’ll review your donation</li>
          <li>You’ll receive confirmation</li>
          <li>Pickup will be arranged</li>
          <li>Track via dashboard</li>
        </ul>
      </div>

    </div>
  );
};

export default Donate;