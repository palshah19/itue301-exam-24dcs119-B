import AppointmentCard from "../components/AppointmentCard";

function HomePage() {
  // sample data just to demonstrate props flowing parent -> child
  const sampleAppointments = [
    { patientName: "Riya Patel", doctorName: "Dr. Mehta", date: "2026-08-22", timeSlot: "10:00 AM", status: "confirmed" },
    { patientName: "Aman Joshi", doctorName: "Dr. Shah", date: "2026-08-23", timeSlot: "2:00 PM", status: "pending" },
    { patientName: "Neha Verma", doctorName: "Dr. Mehta", date: "2026-08-20", timeSlot: "4:00 PM", status: "cancelled" },
  ];

  return (
    <div>
      <h1>MedCare Plus — Hospital Appointment System</h1>
      <h2>Recent Appointments</h2>
      {sampleAppointments.map((appt, index) => (
        <AppointmentCard
          key={index}
          patientName={appt.patientName}
          doctorName={appt.doctorName}
          date={appt.date}
          timeSlot={appt.timeSlot}
          status={appt.status}
        />
      ))}
    </div>
  );
}

export default HomePage;