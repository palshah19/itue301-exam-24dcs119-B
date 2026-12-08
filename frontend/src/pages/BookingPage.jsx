import { useState } from "react";

function BookingPage() {
  const [formData, setFormData] = useState({
    patientName: "",
    doctorName: "",
    date: "",
    timeSlot: "",
  });

  const [selectedDoctor, setSelectedDoctor] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleDoctorSelect = (e) => {
    setSelectedDoctor(e.target.value);
    setFormData((prev) => ({ ...prev, doctorName: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Booking submitted:", formData);
    alert(`Appointment requested for ${formData.patientName} with ${formData.doctorName}`);
  };

  return (
    <div>
      <h1>Book an Appointment</h1>

      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "10px", maxWidth: "300px" }}>
        <label>
          Patient Name
          <input
            type="text"
            name="patientName"
            value={formData.patientName}
            onChange={handleChange}
            required
          />
        </label>

        <label>
          Doctor Name
          <select name="doctorName" value={selectedDoctor} onChange={handleDoctorSelect} required>
            <option value="">-- Select Doctor --</option>
            <option value="Dr. Mehta">Dr. Mehta</option>
            <option value="Dr. Shah">Dr. Shah</option>
          </select>
        </label>

        <label>
          Date
          <input
            type="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            required
          />
        </label>

        <label>
          Time Slot
          <input
            type="text"
            name="timeSlot"
            placeholder="e.g. 10:00 AM"
            value={formData.timeSlot}
            onChange={handleChange}
            required
          />
        </label>

        <button type="submit">Book Appointment</button>
      </form>

      <hr />
      <h3>Live Preview (state as you type)</h3>
      <p><strong>Patient Name:</strong> {formData.patientName}</p>
      <p><strong>Selected Doctor:</strong> {selectedDoctor}</p>
      <p><strong>Date:</strong> {formData.date}</p>
      <p><strong>Time Slot:</strong> {formData.timeSlot}</p>
    </div>
  );
}

export default BookingPage;