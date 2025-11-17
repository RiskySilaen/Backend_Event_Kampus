import React from "react";

function EventCard({ event, deleteEvent }) {
  return (
    <div
      style={{
        background: "rgba(255,255,255,0.12)",
        border: "1px solid rgba(255,255,255,0.2)",
        borderRadius: "14px",
        padding: "18px 20px",
        color: "white",
        boxShadow: "0 8px 24px rgba(0,0,0,0.15)",
        transition: "transform 0.25s ease, box-shadow 0.3s ease",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "translateY(-5px)";
        e.currentTarget.style.boxShadow = "0 10px 28px rgba(59,130,246,0.4)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "translateY(0)";
        e.currentTarget.style.boxShadow = "0 8px 24px rgba(0,0,0,0.15)";
      }}
    >
      <h4
        style={{
          color: "#93c5fd",
          fontWeight: "700",
          fontSize: "1.2rem",
          marginBottom: "8px",
        }}
      >
        {event.name}
      </h4>
      <p style={{ color: "#cbd5e1", margin: "3px 0" }}>📅 {event.date}</p>
      <p style={{ color: "#cbd5e1", marginBottom: "12px" }}>📍 {event.location}</p>
      <button
        onClick={() => deleteEvent(event.id)}
        style={{
          background: "linear-gradient(90deg, #ef4444, #b91c1c)",
          color: "white",
          border: "none",
          padding: "8px 14px",
          borderRadius: "8px",
          cursor: "pointer",
          fontWeight: "600",
          transition: "0.3s",
        }}
        onMouseOver={(e) =>
          (e.target.style.background = "linear-gradient(90deg, #dc2626, #991b1b)")
        }
        onMouseOut={(e) =>
          (e.target.style.background = "linear-gradient(90deg, #ef4444, #b91c1c)")
        }
      >
        Hapus
      </button>
    </div>
  );
}

export default EventCard;
