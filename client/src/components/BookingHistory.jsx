export default function BookingHistory({ bookings, dark }) {
  if (!bookings.length)
    return (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "48px 20px",
          gap: 12,
        }}
      >
        <div
          style={{
            width: 56,
            height: 56,
            borderRadius: "50%",
            background: dark ? "#2a1f0e" : "#fdf8f0",
            border: `1px solid ${dark ? "#3d2a0e" : "#e8d5b0"}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            marginBottom: 4,
          }}
        >
          <i
            className="ti ti-calendar-off"
            style={{ fontSize: 24, color: dark ? "#9c7a4a" : "#a07840" }}
            aria-hidden="true"
          />
        </div>
        <p
          style={{
            fontSize: 14,
            fontWeight: 500,
            color: dark ? "#e8c97e" : "#633806",
            margin: 0,
          }}
        >
          No bookings yet
        </p>
        <p
          style={{
            fontSize: 12,
            color: dark ? "#9c7a4a" : "#a07840",
            margin: 0,
            textAlign: "center",
            lineHeight: 1.5,
          }}
        >
          Book some rooms to see
          <br />
          activity here
        </p>
      </div>
    );

  const travelColor = (t) =>
    t === 0 ? "#1D9E75" : t <= 3 ? "#3b82f6" : "#f59e0b";

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: 10,
        maxHeight: 480,
        overflowY: "auto",
        paddingRight: 4,
      }}
    >
      {bookings.map((b, i) => (
        <div
          key={b.id}
          style={{
            background:
              i === 0
                ? dark
                  ? "#2a2010"
                  : "#fefce8"
                : dark
                ? "#1e1a12"
                : "#fdf8f0",
            border: `1px solid ${
              i === 0
                ? dark
                  ? "#3d2e18"
                  : "#fde68a"
                : dark
                ? "#3d2a0e"
                : "#e8d5b0"
            }`,
            borderRadius: 10,
            padding: "14px 16px",
            transition: "all 0.2s ease",
            cursor: "default",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.borderColor = "#BA7517";
            e.currentTarget.style.transform = "translateX(2px)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.borderColor =
              i === 0
                ? dark
                  ? "#3d2e18"
                  : "#fde68a"
                : dark
                ? "#3d2a0e"
                : "#e8d5b0";
            e.currentTarget.style.transform = "translateX(0)";
          }}
        >
          {/* Header */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: 10,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <i
                className="ti ti-door"
                style={{
                  fontSize: 14,
                  color: dark ? "#BA7517" : "#854F0B",
                }}
                aria-hidden="true"
              />
              <span
                style={{
                  fontSize: 13,
                  fontWeight: 600,
                  color: dark ? "#fdf6ec" : "#412402",
                }}
              >
                {b.rooms.length} room{b.rooms.length > 1 ? "s" : ""}
              </span>
            </div>

            {i === 0 ? (
              <span
                style={{
                  fontSize: 10,
                  padding: "3px 10px",
                  background: dark ? "#3d2e18" : "#fef08a",
                  color: dark ? "#FAC775" : "#713f12",
                  borderRadius: 99,
                  fontWeight: 600,
                  letterSpacing: "0.03em",
                  textTransform: "uppercase",
                }}
              >
                Latest
              </span>
            ) : (
              <span
                style={{
                  fontSize: 11,
                  color: dark ? "#9c7a4a" : "#a07840",
                  fontWeight: 500,
                }}
              >
                {new Date(b.bookedAt).toLocaleTimeString([], {
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </span>
            )}
          </div>

          {/* Room numbers */}
          <div
            style={{
              display: "flex",
              gap: 5,
              flexWrap: "wrap",
              marginBottom: 10,
            }}
          >
            {b.rooms.map((r) => (
              <span
                key={r}
                style={{
                  padding: "4px 10px",
                  borderRadius: 6,
                  fontSize: 11,
                  fontWeight: 600,
                  background: dark ? "#3d2a0e" : "#ffffff",
                  color: dark ? "#e8c97e" : "#854F0B",
                  border: `0.5px solid ${dark ? "#5a4020" : "#e8d5b0"}`,
                }}
              >
                {r}
              </span>
            ))}
          </div>

          {/* Travel time */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 6,
              fontSize: 11,
              color: dark ? "#9c7a4a" : "#a07840",
            }}
          >
            <i
              className="ti ti-route"
              style={{ fontSize: 13, color: travelColor(b.travelTime) }}
              aria-hidden="true"
            />
            <span>
              Travel time:{" "}
              <span
                style={{
                  color: travelColor(b.travelTime),
                  fontWeight: 600,
                }}
              >
                {b.travelTime === 0 ? "same cluster" : `${b.travelTime} min`}
              </span>
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}
