"use client";

import { useState } from "react";

type Photo = {
  id: number;
  name: string;
  url: string;
  event: string;
};

export default function Home() {
  const [search, setSearch] = useState("");
  const [eventName, setEventName] = useState("");
  const [events, setEvents] = useState([
    "Wedding",
    "Birthday",
    "College Function",
    "Family Event",
  ]);
  const [selectedEvent, setSelectedEvent] = useState("Wedding");
  const [photos, setPhotos] = useState<Photo[]>([]);

  function uploadPhotos(e: React.ChangeEvent<HTMLInputElement>) {
    const files = Array.from(e.target.files || []);

    const newPhotos = files
      .filter((file) => file.type.startsWith("image/"))
      .map((file) => ({
        id: Math.random(),
        name: file.name,
        url: URL.createObjectURL(file),
        event: selectedEvent,
      }));

    setPhotos((old) => [...old, ...newPhotos]);
    e.target.value = "";
  }

  function addEvent() {
    const name = eventName.trim();
    if (!name || events.includes(name)) return;

    setEvents((old) => [...old, name]);
    setSelectedEvent(name);
    setEventName("");
  }

  const filteredEvents = events.filter((event) =>
    event.toLowerCase().includes(search.toLowerCase())
  );

  const visiblePhotos = photos.filter(
    (photo) => photo.event === selectedEvent
  );

  const card: React.CSSProperties = {
    background: "#151922",
    border: "1px solid #292f3c",
    borderRadius: 16,
    padding: 20,
  };

  const button: React.CSSProperties = {
    background: "#d9ff70",
    color: "#111",
    border: "none",
    borderRadius: 10,
    padding: "13px 20px",
    fontWeight: 700,
    cursor: "pointer",
  };

  return (
    <main style={{
      minHeight: "100vh",
      background: "#090a0d",
      color: "#f4f5f7",
      fontFamily: "Arial, sans-serif",
    }}>
      <div style={{
        maxWidth: 1100,
        margin: "auto",
        padding: "22px 18px",
      }}>

        <header style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          borderBottom: "1px solid #292f3c",
          paddingBottom: 20,
        }}>
          <h2 style={{ margin: 0, fontSize: 25 }}>
            <span style={{ color: "#d9ff70" }}>Photo</span>Khoj.
          </h2>
          <span style={{ color: "#a3a8b3", fontSize: 13 }}>
            YOUR MEMORIES, ONE PLACE
          </span>
        </header>

        <section style={{
          padding: "65px 5px 45px",
          textAlign: "center",
        }}>
          <p style={{
            color: "#d9ff70",
            letterSpacing: 3,
            fontSize: 12,
            fontWeight: 700,
          }}>
            DISCOVER YOUR MEMORIES
          </p>

          <h1 style={{
            fontSize: "clamp(34px, 7vw, 58px)",
            lineHeight: 1.1,
            margin: "15px 0",
          }}>
            Every Moment.<br />
            <span style={{ color: "#d9ff70" }}>
              Every Memory.
            </span>
          </h1>

          <p style={{
            color: "#9ca3af",
            maxWidth: 520,
            margin: "15px auto 25px",
            lineHeight: 1.7,
          }}>
            Find your event photos easily. Explore your
            memories and discover your favourite moments.
          </p>

          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search your event..."
            style={{
              width: "min(100%, 440px)",
              padding: 17,
              borderRadius: 12,
              border: "1px solid #343b49",
              background: "#151922",
              color: "white",
              fontSize: 15,
              outline: "none",
            }}
          />
        </section>

        <section style={card}>
          <h2 style={{ marginTop: 0 }}>Explore Events</h2>

          <div style={{
            display: "flex",
            flexWrap: "wrap",
            gap: 10,
          }}>
            {filteredEvents.map((event) => (
              <button
                key={event}
                onClick={() => setSelectedEvent(event)}
                style={{
                  padding: "12px 17px",
                  borderRadius: 10,
                  border: "1px solid #343b49",
                  background: selectedEvent === event
                    ? "#d9ff70" : "#202531",
                  color: selectedEvent === event
                    ? "#111" : "white",
                  cursor: "pointer",
                }}
              >
                {event}
              </button>
            ))}
          </div>

          {filteredEvents.length === 0 && (
            <p style={{ color: "#9ca3af" }}>
              No events found.
            </p>
          )}
        </section>

        <section style={{ ...card, marginTop: 20 }}>
          <h2 style={{ marginTop: 0 }}>Create New Event</h2>

          <div style={{
            display: "flex",
            flexWrap: "wrap",
            gap: 10,
          }}>
            <input
              value={eventName}
              onChange={(e) => setEventName(e.target.value)}
              placeholder="Enter event name"
              style={{
                flex: 1,
                minWidth: 180,
                padding: 13,
                borderRadius: 9,
                background: "#090a0d",
                border: "1px solid #343b49",
                color: "white",
              }}
            />
            <button style={button} onClick={addEvent}>
              + Create Event
            </button>
          </div>
        </section>

        <section style={{ ...card, marginTop: 20 }}>
          <h2 style={{ marginTop: 0 }}>Upload Event Photos</h2>

          <p style={{ color: "#9ca3af" }}>
            Selected Event: {selectedEvent}
          </p>

          <label style={{
            display: "block",
            padding: 30,
            textAlign: "center",
            border: "2px dashed #424b5a",
            borderRadius: 13,
            cursor: "pointer",
          }}>
            <div style={{ fontSize: 35 }}>📸</div>
            <h3>Select Photos</h3>
            <p style={{ color: "#9ca3af", fontSize: 13 }}>
              Choose images from your device
            </p>
            <input
              type="file"
              accept="image/*"
              multiple
              onChange={uploadPhotos}
              style={{ maxWidth: "100%" }}
            />
          </label>
        </section>

        <section style={{ marginTop: 30 }}>
          <h2>{selectedEvent} Gallery</h2>
          <p style={{ color: "#9ca3af" }}>
            {visiblePhotos.length} photos uploaded in this session
          </p>

          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(145px, 1fr))",
            gap: 12,
          }}>
            {visiblePhotos.map((photo) => (
              <div key={photo.id}>
                <img
                  src={photo.url}
                  alt={photo.name}
                  style={{
                    width: "100%",
                    height: 170,
                    objectFit: "cover",
                    borderRadius: 12,
                  }}
                />
              </div>
            ))}
          </div>

          {visiblePhotos.length === 0 && (
            <div style={{
              ...card,
              textAlign: "center",
              color: "#9ca3af",
              padding: 40,
            }}>
              No photos uploaded yet.
            </div>
          )}
        </section>

        <footer style={{
          borderTop: "1px solid #292f3c",
          marginTop: 60,
          padding: "25px 0",
          textAlign: "center",
          color: "#747c89",
          fontSize: 13,
        }}>
          © 2026 Photokhoj. All Rights Reserved.
        </footer>

      </div>
    </main>
  );
}
