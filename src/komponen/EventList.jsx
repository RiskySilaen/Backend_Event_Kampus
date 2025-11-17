import React, { useState, useEffect } from "react";
import EventCard from "./EventCard";

function EventList() {
  const [events, setEvents] = useState([
    { 
      id: 1, 
      name: "Workshop Web", 
      date: "23 Maret 2025", 
      location: "Pendopo",
      description: "Pelatihan pembuatan website untuk pemula.",
      organizer: "Himpunan Mahasiswa Informatika",
      contact: "0812-3456-7890"
    },
  ]);

  const [newEvent, setNewEvent] = useState({
    name: "",
    date: "",
    location: "",
    description: "",
    organizer: "",
    contact: ""
  });

  // ✅ simpan data ke localStorage
  useEffect(() => {
    localStorage.setItem("eventsData", JSON.stringify(events));
  }, [events]);

  const addEvent = () => {
    if (
      !newEvent.name ||
      !newEvent.date ||
      !newEvent.location ||
      !newEvent.description ||
      !newEvent.organizer ||
      !newEvent.contact
    ) return;

    setEvents([...events, { id: events.length + 1, ...newEvent }]);
    setNewEvent({
      name: "",
      date: "",
      location: "",
      description: "",
      organizer: "",
      contact: ""
    });
  };

  const deleteEvent = (id) => setEvents(events.filter((event) => event.id !== id));

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "flex-start",
        minHeight: "100vh",
        background: "linear-gradient(to right, #eef2ff, #e0e7ff)",
        padding: "40px",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "800px",
          backgroundColor: "white",
          borderRadius: "16px",
          boxShadow: "0 8px 20px rgba(0,0,0,0.1)",
          padding: "30px",
        }}
      >
        <h1
          style={{ textAlign: "center", color: "#1e3a8a", marginBottom: "20px" }}
        >
          🎓 Daftar Event Kampus
        </h1>

        {/* Form tambah event */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "10px",
            marginBottom: "20px",
          }}
        >
          <input
            type="text"
            placeholder="Nama Event"
            value={newEvent.name}
            onChange={(e) => setNewEvent({ ...newEvent, name: e.target.value })}
            style={inputStyle}
          />
          <input
            type="text"
            placeholder="Tanggal (misal: 5 Juni 2025)"
            value={newEvent.date}
            onChange={(e) => setNewEvent({ ...newEvent, date: e.target.value })}
            style={inputStyle}
          />
          <input
            type="text"
            placeholder="Lokasi"
            value={newEvent.location}
            onChange={(e) =>
              setNewEvent({ ...newEvent, location: e.target.value })
            }
            style={inputStyle}
          />
          <textarea
            placeholder="Deskripsi Event"
            value={newEvent.description}
            onChange={(e) =>
              setNewEvent({ ...newEvent, description: e.target.value })
            }
            style={{ ...inputStyle, height: "80px" }}
          />
          <input
            type="text"
            placeholder="Penanggung Jawab"
            value={newEvent.organizer}
            onChange={(e) =>
              setNewEvent({ ...newEvent, organizer: e.target.value })
            }
            style={inputStyle}
          />
          <input
            type="text"
            placeholder="Kontak (WhatsApp/Email)"
            value={newEvent.contact}
            onChange={(e) =>
              setNewEvent({ ...newEvent, contact: e.target.value })
            }
            style={inputStyle}
          />

          <button onClick={addEvent} style={buttonStyle}>
            Tambah Event
          </button>
        </div>

        {/* List event */}
        <div>
          {events.map((event) => (
            <EventCard key={event.id} event={event} deleteEvent={deleteEvent} />
          ))}
        </div>
      </div>
    </div>
  );
}

const inputStyle = {
  padding: "12px",
  borderRadius: "8px",
  border: "1px solid #c7d2fe",
  fontSize: "14px",
};

const buttonStyle = {
  padding: "12px",
  backgroundColor: "#4f46e5",
  color: "white",
  fontWeight: "bold",
  border: "none",
  borderRadius: "8px",
  cursor: "pointer",
};

export default EventList;
