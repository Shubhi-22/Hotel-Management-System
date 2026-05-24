import { useState } from "react";

export default function BookingForm({ onBook, loading, dark }) {
  const [count, setCount] = useState(1);

  return (
    <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
      <label
        style={{
          fontSize: 13,
          fontWeight: 500,
          color: dark ? "#e8c97e" : "#633806",
          letterSpacing: "0.01em",
        }}
      >
        Rooms to Book:
      </label>

      <input
        type="number"
        min={1}
        max={5}
        value={count}
        onChange={(e) => setCount(Number(e.target.value))}
        style={{
          width: 70,
          padding: "9px 14px",
          borderRadius: 8,
          border: `1.5px solid ${dark ? "#3d2a0e" : "#e8d5b0"}`,
          background: dark ? "#2a1f0e" : "#fdf8f0",
          color: dark ? "#fdf6ec" : "#412402",
          fontSize: 14,
          fontWeight: 500,
          outline: "none",
          transition: "all 0.2s ease",
          textAlign: "center",
        }}
        onFocus={(e) => {
          e.target.style.borderColor = "#BA7517";
          e.target.style.background = dark ? "#1e1a12" : "#ffffff";
        }}
        onBlur={(e) => {
          e.target.style.borderColor = dark ? "#3d2a0e" : "#e8d5b0";
          e.target.style.background = dark ? "#2a1f0e" : "#fdf8f0";
        }}
      />

      <button
        onClick={() => count >= 1 && count <= 5 && onBook(count)}
        disabled={loading}
        style={{
          padding: "9px 24px",
          borderRadius: 8,
          border: "none",
          background: loading
            ? dark
              ? "#5a4020"
              : "#e8c97e"
            : "linear-gradient(135deg, #BA7517 0%, #9a6012 100%)",
          color: "#fdf6ec",
          fontWeight: 600,
          fontSize: 13,
          cursor: loading ? "not-allowed" : "pointer",
          opacity: loading ? 0.6 : 1,
          transition: "all 0.2s ease",
          boxShadow: loading ? "none" : "0 2px 8px rgba(186, 117, 23, 0.25)",
          display: "inline-flex",
          alignItems: "center",
          gap: 8,
        }}
        onMouseEnter={(e) => {
          if (!loading) {
            e.target.style.transform = "translateY(-1px)";
            e.target.style.boxShadow = "0 4px 12px rgba(186, 117, 23, 0.35)";
          }
        }}
        onMouseLeave={(e) => {
          if (!loading) {
            e.target.style.transform = "translateY(0)";
            e.target.style.boxShadow = "0 2px 8px rgba(186, 117, 23, 0.25)";
          }
        }}
      >
        {loading && (
          <i
            className="ti ti-loader-2"
            style={{
              fontSize: 14,
              animation: "spin 1s linear infinite",
            }}
            aria-hidden="true"
          />
        )}
        <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
        {loading ? "Booking..." : "Book Rooms"}
      </button>
    </div>
  );
}
