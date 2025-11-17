import { useParams, Link } from "react-router-dom";
import { useState, useEffect } from "react";

function EventDetail() {
  const { id } = useParams();
  const [event, setEvent] = useState(null);

  useEffect(() => {
    const storedEvents = JSON.parse(localStorage.getItem("eventsData")) || [];
    const found = storedEvents.find((e) => e.id === Number(id));
    setEvent(found);
  }, [id]);

  if (!event) {
    return (
      <div style={{ textAlign: "center", marginTop: "80px" }}>
        <p>Event tidak ditemukan.</p>
        <Link to="/events">⬅ Kembali</Link>
      </div>
    );
  }

  return (
    <div
      style={{
        maxWidth: "700px",
        margin: "60px auto",
        backgroundColor: "white",
        borderRadius: "16px",
        boxShadow: "0 8px 20px rgba(0,0,0,0.1)",
        padding: "30px",
      }}
    >
      <h2 style={{ color: "#1e3a8a" }}>{event.name}</h2>
      <p>📅 {event.date}</p>
      <p>📍 {event.location}</p>
      <p>{event.description}</p>
      <p>
        <strong>Penanggung Jawab:</strong> {event.organizer}
      </p>
      <p>
        <strong>Kontak:</strong> {event.contact}
      </p>
      <Link
        to="/events"
        style={{
          display: "inline-block",
          marginTop: "20px",
          backgroundColor: "#4f46e5",
          color: "white",
          padding: "10px 16px",
          borderRadius: "8px",
          textDecoration: "none",
        }}
      >
        ⬅ Kembali ke daftar
      </Link>
    </div>
  );
}

export default EventDetail;
