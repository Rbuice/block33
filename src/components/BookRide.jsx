import React, { useState } from "react";

const BookRide = () => {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};

    if (!name.trim()) {
      newErrors.name = "Name is required";
    } else if (/\d/.test(name)) {
      newErrors.name = "Name cannot contain numbers";
    }

    if (!phone.trim()) {
      newErrors.phone = "Phone number is required";
    } else if (!/^\d+$/.test(phone)) {
      newErrors.phone = "Phone number must contain digits only";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      alert(`Booking submitted for ${name}, Phone: ${phone}`);
      setName("");
      setPhone("");
      setErrors({});
    }
  };

  return (
    <div>
      <h2>Book a Ride</h2>
      <form onSubmit={handleSubmit} noValidate>
        <div style={{ marginBottom: "1rem" }}>
          <label>
            Name: <br />
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </label>
          {errors.name && <div style={{ color: "red" }}>{errors.name}</div>}
        </div>

        <div style={{ marginBottom: "1rem" }}>
          <label>
            Phone Number: <br />
            <input
              type="text"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />
          </label>
          {errors.phone && <div style={{ color: "red" }}>{errors.phone}</div>}
        </div>

        <button type="submit">Submit Booking</button>
      </form>
    </div>
  );
};

export default BookRide;
