// src/pages/events.tsx
import React from "react";
import { Link } from "react-router-dom";

type EventItem = {
  id: string;
  title: string;
  city: string;
  venue: string;
  date: string; // human-friendly date/time text
  description?: string;
  registrationUrl?: string;
  status: "upcoming" | "past";
  cover?: string; // optional image path under /public/lovable-uploads
};

const EVENTS: EventItem[] = [

   {
    id: "2026-09-12-mitchelton",
    title: "Meet the Author — The Wildflower of Assam",
    city: "Brisbane",
    venue: "Brisbane City Council — Mitchelton Library",
    date: "Sat, Sep 12, 2026",
    status: "past",
  },

   {
    id: "2026-08-14-kuala-lumpur",
    title: "Reader's Festival",
    city: "Kuala Lumpur",
    venue: "Kuala Lumpur, Malaysia",
    date: "Aug 14–15, 2026",
    status: "past",
  },
   {
    id: "2026-07-18-kenmore",
    title: "Meet the Author — The Wildflower of Assam",
    city: "Brisbane",
    venue: "Brisbane City Council — Kenmore Library",
    date: "Sat, Jul 18, 2026",
    status: "past",
  },
 
  {
    id: "2025-10-09-kolkata",
    title: "Author Talk & Signing — The Wildflower of Assam",
    city: "Kolkata",
    venue: "Oxford Bookstore, Park Street",
    date: "Thu, Oct 9, 2025 · 6:00 PM (IST)",
    description:
      "Conversation and reading from the novel, followed by audience Q&A and signing.",
    registrationUrl:
      "https://www.facebook.com/events/1430072651429073",
    status: "past",
    cover: "/lovable-uploads/Kolkata-2.png",
  },
  {
    id: "2025-10-12-bengaluru",
    title: "In Conversation — The Wildflower of Assam",
    city: "Bengaluru",
    venue: "Atta Galatta, Indiranagar",
    date: "Sun, Oct 12, 2025 · 5:00 PM (IST)",
    description:
      "An evening on historical & women's fiction, migration, and resilience.",
    registrationUrl:
      "https://www.facebook.com/events/786696447487878",
    status: "past",
    cover: "/lovable-uploads/Bangalore.png",
  },
  {
    id: "2025-10-18-pune",
    title: "Author Event — The Wildflower of Assam",
    city: "Pune",
    venue: "Read & Brew",
    date: "Sat, Oct 18, 2025 · 5:00 PM (IST)",
    description: "Reading, discussion, audience Q&A, and book signing.",
    registrationUrl:
      "https://www.facebook.com/events/807002092292494",
    status: "past",
    cover: "/lovable-uploads/Pune-3.png",
  },
  {
    id: "2025-09-18-brisbane",
    title: "Book Launch - Book@Stones Brisbane",
    city: "Brisbane",
    venue: "Books@Stones, Stones Corner",
    date: "Thu, Sep 18, 2025 · 6:00 PM (AEST)",
    description:
      "Thanks to everyone who joined! Photos and videos from the evening are below.",
    status: "past",
    cover: "/lovable-uploads/brisbane.jpg",
  },
   
 
];

// Put your uploaded photos (exact filenames) under /public/lovable-uploads
const BRISBANE_PHOTOS: string[] = [
  "/lovable-uploads/B1D08258-B77C-4761-81D0-7DC269260C93_1_102_o.jpeg",
  "/lovable-uploads/84D2F757-E641-4EEE-AA89-10072F649042_1_102_o.jpeg",
  "/lovable-uploads/00090A3D-81D6-4DAD-9DBD-F4E1106649E2_1_105_c.jpeg",
  "/lovable-uploads/iScreen Shoter - Photos - 250923165250.png",
];

const EVENT_PHOTOS: Record<string, string[]> = {
  "2025-09-18-brisbane": BRISBANE_PHOTOS,
  "2025-10-09-kolkata": [
    "/lovable-uploads/kolkata-1.HEIC",
    "/lovable-uploads/kolkata-2.HEIC",
    "/lovable-uploads/kolkata-3.heic",
  ],
  "2025-10-12-bengaluru": [
    "/lovable-uploads/GAG02188.JPG",
    "/lovable-uploads/GAG02265.JPG",
    "/lovable-uploads/GAG02232.JPG",
    "/lovable-uploads/GAG02099.JPG",
      "/lovable-uploads/DSC_6318.jpg",
    "/lovable-uploads/GAG02265.JPG",
    
  ],
  "2025-10-18-pune": [
    "/lovable-uploads/pune-1.jpg",
    "/lovable-uploads/pune-2.jpg",
    "/lovable-uploads/pune-3.jpg",
    "/lovable-uploads/pune-4.JPG",
    "/lovable-uploads/pune-5.jpg",
  ],
    "2026-07-18-kenmore": [
    "/lovable-uploads/kenmore-1.jpeg",
    "/lovable-uploads/kenmore-2.jpeg",
    "/lovable-uploads/kenmore-3.jpeg",
      "/lovable-uploads/kenmore-4.jpg",
  ],
  "2026-08-14-kuala-lumpur": [
    "/lovable-uploads/kuala-lumpur-1.JPG",
    "/lovable-uploads/kuala-lumpur-2.JPG",
  ],
  "2026-09-12-mitchelton": [
    "/lovable-uploads/mitchelton-1.jpg",
    "/lovable-uploads/mitchelton-3.jpeg",
    "/lovable-uploads/mitchelton-4.jpg"
  ],
};

// Optional: YouTube/Vimeo embed for Brisbane highlights
const BRISBANE_VIDEOS: { title: string; embedUrl: string }[] = [
  { title: "Highlights Reel", embedUrl: "https://www.youtube.com/embed/x4QMCMoz6ec" },
];

export default function Events() {
  const upcoming = EVENTS.filter((e) => e.status === "upcoming");
  const past = EVENTS.filter((e) => e.status === "past");

  return (
    <main style={{ maxWidth: 1040, margin: "0 auto", padding: "2rem 1rem" }}>
      <header
  style={{
    textAlign: "center",
    padding: "48px 20px",
    marginBottom: "2rem",
    background: "#f6f1e9",
    borderRadius: 16,
  }}
>
  <p
    style={{
      fontSize: 12,
      letterSpacing: "0.18em",
      textTransform: "uppercase",
      color: "#79654d",
      margin: "0 0 14px",
    }}
  >
    Events & Conversations
  </p>

  <h1
    style={{
      fontFamily: "Georgia, serif",
      fontSize: "clamp(32px, 5vw, 48px)",
      fontWeight: 400,
      lineHeight: 1.15,
      color: "#29251f",
      margin: "0 0 16px",
    }}
  >
    Stories beyond the page
  </h1>

  <p
    style={{
      maxWidth: 520,
      margin: "0 auto",
      fontSize: 16,
      lineHeight: 1.7,
      color: "#665e54",
    }}
  >
       Readings, book launches and conversations with readers across Australia, India and Malaysia.
  </p>
</header>

      {/* Upcoming */}
      <section style={{ marginBottom: "2rem" }}>
        <h2 style={{ fontSize: 22, marginBottom: 12 }}>Upcoming Events</h2>
        <div
          style={{
            display: "grid",
            gap: 16,
            gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
          }}
        >
          {upcoming.map((e) => (
            <article
              key={e.id}
              style={{
                border: "1px solid #e5e5e5",
                borderRadius: 12,
                padding: 16,
                background: "#fff",
              }}
            >
              {e.cover && (
                <img
                  src={e.cover}
                  alt={`${e.city} event`}
                  style={{
                    width: "100%",
                    height: 176,
                    objectFit: "contain",
                    borderRadius: 8,
                    marginBottom: 12,
                  }}
                />
              )}

              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  gap: 8,
                  alignItems: "center",
                  flexWrap: "wrap",
                }}
              >
                <h3 style={{ fontSize: 18, margin: 0 }}>{e.title}</h3>
                <span
                  style={{
                    fontSize: 12,
                    border: "1px solid #ddd",
                    borderRadius: 999,
                    padding: "2px 8px",
                  }}
                >
                  {e.city}
                </span>
              </div>

              <p style={{ margin: "6px 0", color: "#666", fontSize: 14 }}>
                {e.venue}
              </p>
              <p style={{ margin: "2px 0", fontSize: 14 }}>{e.date}</p>
              {e.description && (
                <p style={{ marginTop: 8, fontSize: 14 }}>{e.description}</p>
              )}

              {e.registrationUrl ? (
                <div style={{ marginTop: 12 }}>
                  <a
                    href={e.registrationUrl}
                    target="_blank"
                    rel="noreferrer"
                    style={{
                      display: "inline-block",
                      border: "1px solid #222",
                      borderRadius: 999,
                      padding: "8px 14px",
                      fontSize: 14,
                      textDecoration: "none",
                      color: "inherit",
                    }}
                  >
                    RSVP / Register
                  </a>
                </div>
              ) : (
                <p style={{ marginTop: 12, fontSize: 12, color: "#777" }}>
                  Registration link coming soon.
                </p>
              )}
            </article>
          ))}
        </div>
      </section>

      {/* Past (Brisbane Gallery) */}
      <section>
        <h2 style={{ fontSize: 22, marginBottom: 12 }}>Past Events</h2>
        {past.map((e) => (
          <article
            key={e.id}
            style={{
              border: "1px solid #e5e5e5",
              borderRadius: 12,
              padding: 16,
              background: "#fff",
              marginBottom: 16,
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                gap: 8,
                alignItems: "center",
                flexWrap: "wrap",
              }}
            >
              <h3 style={{ fontSize: 18, margin: 0 }}>{e.title}</h3>
              <span
                style={{
                  fontSize: 12,
                  border: "1px solid #ddd",
                  borderRadius: 999,
                  padding: "2px 8px",
                }}
              >
                {e.city}
              </span>
            </div>

            <p style={{ margin: "6px 0", color: "#666", fontSize: 14 }}>
              {e.venue}
            </p>
            <p style={{ margin: "2px 0", fontSize: 14 }}>{e.date}</p>
            {e.description && (
              <p style={{ marginTop: 8, fontSize: 14 }}>{e.description}</p>
            )}

            {/* All Event photos and Brisbane videos */}
            {/* Event photos and Brisbane video */}
{((EVENT_PHOTOS[e.id]?.length ?? 0) > 0 ||
  e.id === "2025-09-18-brisbane") && (
              <div style={{ marginTop: 16 }}>
{e.id === "2025-09-18-brisbane" && BRISBANE_VIDEOS.length > 0 && (                  <div style={{ marginBottom: 16 }}>
                    <h4 style={{ marginBottom: 8 }}>Videos</h4>
                    <div
                      style={{
                        display: "grid",
                        gap: 16,
                        gridTemplateColumns:
                          "repeat(auto-fill, minmax(320px, 1fr))",
                      }}
                    >
                      {BRISBANE_VIDEOS.map((v, i) => (
                        <div
                          key={i}
                          style={{
                            position: "relative",
                            paddingTop: "56.25%",
                            border: "1px solid #eee",
                            borderRadius: 8,
                            overflow: "hidden",
                          }}
                        >
                          <iframe
                            src={v.embedUrl}
                            title={v.title}
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                            allowFullScreen
                            style={{
                              position: "absolute",
                              top: 0,
                              left: 0,
                              width: "100%",
                              height: "100%",
                              border: 0,
                            }}
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                )}

{(EVENT_PHOTOS[e.id]?.length ?? 0) > 0 && (                  <div>
                    <h4 style={{ marginBottom: 8 }}>Photo Gallery</h4>
                    <div
                      style={{
                        display: "grid",
                        gap: 8,
                        gridTemplateColumns:
                          "repeat(auto-fill, minmax(160px, 1fr))",
                      }}
                    >
{(EVENT_PHOTOS[e.id] ?? []).map((src, i) => (                        <img
                          key={i}
                          src={src}
alt={`${e.city} event photo ${i + 1}`}                          style={{
                            width: "100%",
                            height: 176,
                            objectFit: "contain",
                            borderRadius: 8,
                            border: "1px solid #eee",
                          }}
                        />
                      ))}
                    </div>
                    <p style={{ marginTop: 6, fontSize: 12, color: "#777" }}>
                      
                    </p>
                  </div>
                )}
              </div>
            )}
          </article>
        ))}
      </section>

      <footer style={{ marginTop: 24, textAlign: "center", fontSize: 12, color: "#777" }}>
        For venue-specific questions, please contact the host bookstore.
         {/* Back to Home button */}
         <div style={{ marginTop: 16 }}>
          <Link
            to="/"
            style={{
            display: "inline-block",
            padding: "10px 18px",
            backgroundColor: "#4f46e5", // indigo
            color: "#fff",
            borderRadius: 8,
            textDecoration: "none",
            fontSize: 14,
          }}
          >
            ← Back to Home
          </Link>
        </div>
      </footer>
    </main>
  );
}



