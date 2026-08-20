import { useEffect, useState } from "react";

function DoctorsPage() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("http://localhost:5000/api/v1/doctors")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to fetch doctors");
        }

        return response.json();
      })
      .then((result) => {
        setData(result);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <p>Loading doctors...</p>;
  }

  if (error) {
    return <p>Error: {error}</p>;
  }

  return (
    <div>
      <h1>Doctors</h1>

      {data.map((doctor) => (
        <div key={doctor.id}>
          <h2>{doctor.name}</h2>
          <p>Specialisation: {doctor.specialisation}</p>
          <p>
            Availability: {doctor.available ? "Available" : "Not Available"}
          </p>
        </div>
      ))}
    </div>
  );
}

export default DoctorsPage;