import { useState, useEffect } from "react";
import { useTheme } from "./context/ThemeContext";
import {
  getRooms,
  getBookings,
  bookRooms,
  randomize,
  reset,
  undoBooking,
} from "./api/hotel";
import HotelGrid from "./components/HotelGrid";
import BookingForm from "./components/BookingForm";
import BookingHistory from "./components/BookingHistory";
import StatsBar from "./components/StatsBar";
import AnalyticsDashboard from "./components/AnalyticsDashboard";

function App() {
  const { dark, toggle } = useTheme();
  const [rooms, setRooms] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [lastBooked, setLastBooked] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [successMsg, setSuccessMsg] = useState("");
  const [activeTab, setActiveTab] = useState("grid");
  const [gridKey, setGridKey] = useState(0);

  useEffect(() => {
    getRooms().then((r) => setRooms(r.data));
    getBookings().then((r) => setBookings(r.data));
  }, []);

  const flash = (msg, isError = false) => {
    isError ? setError(msg) : setSuccessMsg(msg);
    setTimeout(() => (isError ? setError("") : setSuccessMsg("")), 3000);
  };

  const handleBook = async (count) => {
    setLoading(true);
    setError("");
    try {
      const res = await bookRooms(count);
      setRooms([...res.data.rooms]);
      setBookings((prev) => [res.data.booking, ...prev]);
      setLastBooked([...res.data.booking.rooms]);
      flash(
        `Booked rooms ${res.data.booking.rooms.join(", ")} — travel time: ${
          res.data.booking.travelTime
        } min`,
      );
      setTimeout(() => setLastBooked([]), 2500);
    } catch (e) {
      flash(e.response?.data?.error || "Booking failed", true);
    } finally {
      setLoading(false);
    }
  };

  const handleUndo = async () => {
    try {
      const res = await undoBooking();

      setRooms([...res.data.rooms]);
      setBookings([...res.data.bookings]);

      if (res.data.bookings.length > 0) {
        setLastBooked([...res.data.bookings[0].rooms]);
      } else {
        setLastBooked([]);
      }

      flash(`Undid booking for rooms: ${res.data.undone.rooms.join(", ")}`);
    } catch (e) {
      flash(e.response?.data?.error || "Nothing to undo", true);
    }
  };
  const handleRandom = async () => {
    try {
      const res = await randomize();

      setRooms([...res.data.rooms]);
      setBookings([...res.data.bookings]);
      setLastBooked([...res.data.booking.rooms]);

      flash(
        `Random occupancy generated — travel time: ${res.data.booking.travelTime} min`,
      );
    } catch (e) {
      flash("Random failed", true);
    }
  };

  const handleReset = async () => {
    try {
      const res = await reset();

      setRooms([...res.data.rooms]);
      setBookings([]);
      setLastBooked([]);
      setGridKey((prev) => prev + 1);

      flash("All bookings cleared");
    } catch (e) {
      flash("Reset failed", true);
    }
  };

  const card = {
    background: dark ? "#1a1208" : "#ffffff",
    border: `0.5px solid ${dark ? "#3d2a0e" : "#e8d5b0"}`,
    borderRadius: 14,
    padding: "20px 24px",
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: dark ? "#120d07" : "#fdf6ec",
        fontFamily: "system-ui, sans-serif",
      }}
    >
      {/* Header */}
      <header
        style={{
          background: "#7c3f1e",
          padding: "16px 32px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          position: "sticky",
          top: 0,
          zIndex: 50,
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: 3 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <i
              className="ti ti-building"
              style={{ fontSize: 20, color: "#FAC775" }}
              aria-hidden="true"
            />
            <h1
              style={{
                fontSize: 20,
                fontWeight: 500,
                color: "#fdf6ec",
                margin: 0,
                letterSpacing: -0.3,
              }}
            >
              Grand Hotel · Reservation System
            </h1>
          </div>
          <span
            style={{ fontSize: 12, color: "#e8c97e", letterSpacing: "0.04em" }}
          >
            97 rooms · 10 floors · optimal allocation engine
          </span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div
            style={{
              background: "rgba(255,255,255,0.12)",
              border: "0.5px solid rgba(255,255,255,0.2)",
              borderRadius: 8,
              padding: "6px 12px",
              fontSize: 12,
              color: "#fdf6ec",
              display: "flex",
              alignItems: "center",
              gap: 6,
            }}
          >
            <i
              className="ti ti-clock"
              style={{ fontSize: 14 }}
              aria-hidden="true"
            />
            {new Date().toLocaleDateString("en-US", {
              weekday: "short",
              day: "numeric",
              month: "short",
              year: "numeric",
            })}
          </div>
          <button
            onClick={toggle}
            style={{
              background: "rgba(255,255,255,0.12)",
              border: "0.5px solid rgba(255,255,255,0.2)",
              borderRadius: 8,
              padding: "7px 10px",
              color: "#fdf6ec",
              cursor: "pointer",
              fontSize: 18,
            }}
          >
            {dark ? "☀️" : "🌙"}
          </button>
        </div>
      </header>

      <main
        style={{
          maxWidth: 1400,
          margin: "0 auto",
          padding: "24px 32px",
          display: "flex",
          flexDirection: "column",
          gap: 16,
        }}
      >
        <StatsBar rooms={rooms} dark={dark} />

        {successMsg && (
          <div
            style={{
              background: dark ? "#1e1408" : "#fefce8",
              border: "0.5px solid #e8c97e",
              borderRadius: 10,
              padding: "12px 16px",
              color: dark ? "#FAC775" : "#633806",
              fontSize: 13,
              display: "flex",
              alignItems: "center",
              gap: 8,
            }}
          >
            <i
              className="ti ti-circle-check"
              style={{ fontSize: 16 }}
              aria-hidden="true"
            />
            {successMsg}
          </div>
        )}
        {error && (
          <div
            style={{
              background: dark ? "#1a0808" : "#fef2f2",
              border: "0.5px solid #f09595",
              borderRadius: 10,
              padding: "12px 16px",
              color: dark ? "#F09595" : "#791F1F",
              fontSize: 13,
              display: "flex",
              alignItems: "center",
              gap: 8,
            }}
          >
            <i
              className="ti ti-alert-circle"
              style={{ fontSize: 16 }}
              aria-hidden="true"
            />
            {error}
          </div>
        )}

        <div
          style={{
            ...card,
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 16,
            padding: "14px 20px",
          }}
        >
          <BookingForm onBook={handleBook} loading={loading} dark={dark} />
          <div style={{ display: "flex", gap: 8 }}>
            {[
              {
                label: "Undo",
                icon: "ti-arrow-back-up",
                onClick: handleUndo,
                disabled: !bookings.length,
                bg: dark ? "#2a1f0e" : "#fdf8f0",
                color: dark ? "#e8c97e" : "#854F0B",
                border: dark ? "#3d2a0e" : "#e8c97e",
              },
              {
                label: "Random",
                icon: "ti-dice",
                onClick: handleRandom,
                disabled: false,
                bg: "#BA7517",
                color: "#fdf6ec",
                border: "#9a6012",
              },
              {
                label: "Reset",
                icon: "ti-refresh",
                onClick: handleReset,
                disabled: false,
                bg: dark ? "#2a1f0e" : "#fdf8f0",
                color: dark ? "#e8c97e" : "#854F0B",
                border: dark ? "#3d2a0e" : "#e8c97e",
              },
            ].map(({ label, icon, onClick, disabled, bg, color, border }) => (
              <button
                key={label}
                onClick={onClick}
                disabled={disabled}
                style={{
                  padding: "8px 16px",
                  borderRadius: 8,
                  border: `0.5px solid ${border}`,
                  background: bg,
                  color,
                  fontWeight: 500,
                  fontSize: 13,
                  cursor: disabled ? "not-allowed" : "pointer",
                  opacity: disabled ? 0.4 : 1,
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 6,
                }}
              >
                <i
                  className={`ti ${icon}`}
                  style={{ fontSize: 14 }}
                  aria-hidden="true"
                />
                {label}
              </button>
            ))}
          </div>
        </div>

        <div style={{ display: "flex", gap: 8 }}>
          {[
            { id: "grid", label: "Hotel map", icon: "ti-building" },
            { id: "analytics", label: "Analytics", icon: "ti-chart-bar" },
          ].map(({ id, label, icon }) => (
            <button
              key={id}
              onClick={() => setActiveTab(id)}
              style={{
                padding: "8px 18px",
                borderRadius: 8,
                border: `0.5px solid ${
                  activeTab === id ? "#9a6012" : dark ? "#3d2a0e" : "#e8c97e"
                }`,
                background:
                  activeTab === id ? "#7c3f1e" : dark ? "#1a1208" : "#fdf8f0",
                color:
                  activeTab === id ? "#fdf6ec" : dark ? "#e8c97e" : "#854F0B",
                fontWeight: 500,
                fontSize: 13,
                cursor: "pointer",
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
              }}
            >
              <i
                className={`ti ${icon}`}
                style={{ fontSize: 14 }}
                aria-hidden="true"
              />
              {label}
            </button>
          ))}
        </div>

        {/* Hotel map tab */}
        {activeTab === "grid" && (
          <div
            style={{ display: "grid", gridTemplateColumns: "3fr 1fr", gap: 16 }}
          >
            <div style={{ ...card }}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  marginBottom: 16,
                  paddingBottom: 12,
                  borderBottom: `0.5px solid ${dark ? "#3d2a0e" : "#e8d5b0"}`,
                }}
              >
                <i
                  className="ti ti-layout-grid"
                  style={{ fontSize: 16, color: "#BA7517" }}
                  aria-hidden="true"
                />
                <span
                  style={{
                    fontSize: 14,
                    fontWeight: 500,
                    color: dark ? "#fdf6ec" : "#412402",
                  }}
                >
                  Floor map
                </span>
                <span
                  style={{
                    marginLeft: "auto",
                    fontSize: 11,
                    color: dark ? "#9c7a4a" : "#a07840",
                  }}
                >
                  Hover rooms for details
                </span>
              </div>
              <HotelGrid
                key={gridKey}
                rooms={rooms}
                lastBooked={lastBooked}
                dark={dark}
              />
            </div>

            <div style={{ ...card }}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  marginBottom: 16,
                  paddingBottom: 12,
                  borderBottom: `0.5px solid ${dark ? "#3d2a0e" : "#e8d5b0"}`,
                }}
              >
                <i
                  className="ti ti-activity"
                  style={{ fontSize: 16, color: "#BA7517" }}
                  aria-hidden="true"
                />
                <span
                  style={{
                    fontSize: 14,
                    fontWeight: 500,
                    color: dark ? "#fdf6ec" : "#412402",
                  }}
                >
                  Activity feed
                </span>
              </div>
              <BookingHistory bookings={bookings} dark={dark} />
            </div>
          </div>
        )}

        {/* Analytics tab */}
        {activeTab === "analytics" && (
          <AnalyticsDashboard rooms={rooms} bookings={bookings} dark={dark} />
        )}
      </main>
    </div>
  );
}

export default App;
