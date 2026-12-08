import { useState, useEffect } from "react";

function DoctorsPage() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch("http://localhost:5000/api/v1/doctors")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch doctors");
        return res.json();
      })
      .then((json) => {
        setData(json);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  if (loading) return <p>Loading doctors...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <div>
      <h1>Our Doctors</h1>
      {data.map((doc) => (
        <div key={doc.id} className="appointment-card">
          <p><strong>Name:</strong> {doc.name}</p>
          <p><strong>Specialisation:</strong> {doc.specialisation}</p>
          <p><strong>Available:</strong> {doc.available ? "Yes" : "No"}</p>
        </div>
      ))}
    </div>
  );
}

export default DoctorsPage;