import { useState, useRef, useEffect } from "react";

function TravelPath({ lastBookedRooms, roomRefs, gridRef }) {
  const [lines, setLines] = useState([]);

  useEffect(() => {
    if (!lastBookedRooms.length || !gridRef.current) {
      setLines([]);
      return;
    }

    const gridRect = gridRef.current.getBoundingClientRect();
    const sorted = [...lastBookedRooms].sort((a, b) => {
      if (a.floor !== b.floor) return a.floor - b.floor;
      return a.position - b.position;
    });

    const points = sorted
      .map((room) => {
        const el = roomRefs.current[room.roomNumber];
        if (!el) return null;
        const rect = el.getBoundingClientRect();
        return {
          x: rect.left - gridRect.left + rect.width / 2,
          y: rect.top - gridRect.top + rect.height / 2,
          room: room.roomNumber,
        };
      })
      .filter(Boolean);

    const newLines = [];
    for (let i = 0; i < points.length - 1; i++) {
      newLines.push({ from: points[i], to: points[i + 1] });
    }
    setLines(newLines);
  }, [lastBookedRooms]);

  if (!lines.length) return null;

  return (
    <svg
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none",
        zIndex: 10,
      }}
    >
      <defs>
        <marker
          id="pathArrow"
          markerWidth="7"
          markerHeight="7"
          refX="6"
          refY="3.5"
          orient="auto"
        >
          <path d="M0,0 L0,7 L7,3.5 z" fill="#BA7517" />
        </marker>
      </defs>
      {lines.map((line, i) => (
        <line
          key={i}
          x1={line.from.x}
          y1={line.from.y}
          x2={line.to.x}
          y2={line.to.y}
          stroke="#BA7517"
          strokeWidth="2.5"
          strokeDasharray="6 4"
          markerEnd="url(#pathArrow)"
          opacity="0.9"
        />
      ))}
      {lines.map((line, i) => (
        <circle
          key={`dot-${i}`}
          cx={line.from.x}
          cy={line.from.y}
          r="5"
          fill="#FAC775"
          stroke="#BA7517"
          strokeWidth="1.5"
          opacity="0.95"
        />
      ))}
    </svg>
  );
}

function RoomTooltip({ room, pos, dark }) {
  if (!room) return null;
  return (
    <div
      style={{
        position: "absolute",
        zIndex: 20,
        background: dark ? "#1a1208" : "#ffffff",
        color: dark ? "#fdf6ec" : "#412402",
        fontSize: 12,
        borderRadius: 10,
        padding: "10px 14px",
        pointerEvents: "none",
        left: pos.x + 16,
        top: pos.y - 50,
        minWidth: 160,
        boxShadow: dark
          ? "0 8px 24px rgba(0, 0, 0, 0.5), 0 0 0 1px rgba(250, 199, 117, 0.2)"
          : "0 8px 24px rgba(0, 0, 0, 0.15), 0 0 0 1px rgba(232, 217, 176, 0.5)",
        border: `1px solid ${dark ? "#3d2a0e" : "#e8d5b0"}`,
      }}
    >
      <div style={{ fontWeight: 600, marginBottom: 4, fontSize: 13 }}>
        Room {room.roomNumber}
      </div>
      <div
        style={{
          color: dark ? "#9c7a4a" : "#a07840",
          marginBottom: 5,
          fontSize: 11,
        }}
      >
        Floor {room.floor} · Position {room.position}
      </div>
      <div
        style={{
          display: "inline-block",
          padding: "3px 8px",
          borderRadius: 5,
          fontSize: 10,
          fontWeight: 600,
          background: room.isOccupied
            ? dark
              ? "#3d1a1a"
              : "#fef2f2"
            : dark
            ? "#1e2a1a"
            : "#f0fdf4",
          color: room.isOccupied
            ? dark
              ? "#F09595"
              : "#991b1b"
            : dark
            ? "#5DCAA5"
            : "#166534",
        }}
      >
        {room.isOccupied ? "● Occupied" : "● Available"}
      </div>
    </div>
  );
}

export default function HotelGrid({ rooms, lastBooked, dark }) {
  const [tooltip, setTooltip] = useState({ room: null, pos: { x: 0, y: 0 } });
  const roomRefs = useRef({});
  const gridRef = useRef(null);

  const lastBookedRooms = rooms.filter((r) =>
    lastBooked.includes(r.roomNumber),
  );

  const floors = [];
  for (let f = 10; f >= 1; f--) {
    const floorRooms = rooms
      .filter((r) => r.floor === f)
      .sort((a, b) => a.position - b.position);
    floors.push({ floor: f, rooms: floorRooms });
  }

  const getStyle = (room) => {
    const isBooked = lastBooked.includes(room.roomNumber);
    const isOccupied = room.isOccupied;

    if (isBooked) {
      return {
        background: dark
          ? "linear-gradient(135deg, #BA7517 0%, #9a6012 100%)"
          : "linear-gradient(135deg, #d4915d 0%, #b5764a 100%)",
        border: "2px solid #FAC775",
        color: "#ffffff",
        boxShadow:
          "0 0 0 3px rgba(250, 199, 117, 0.25), 0 4px 12px rgba(186, 117, 23, 0.3)",
        transform: "scale(1.05)",
      };
    }

    if (isOccupied) {
      return {
        background: dark ? "#7c3f1e" : "#d4915d",
        border: `1.5px solid ${dark ? "#9a6012" : "#b5764a"}`,
        color: "#ffffff",
        boxShadow: "none",
      };
    }

    return {
      background: dark ? "#1e1a12" : "#fef9f2",
      border: `1.5px solid ${dark ? "#3d2a0e" : "#e8d5b0"}`,
      color: dark ? "#9c7a4a" : "#7a5c3d",
      boxShadow: "none",
    };
  };

  return (
    <div style={{ position: "relative" }} ref={gridRef}>
      <TravelPath
        lastBookedRooms={lastBookedRooms}
        roomRefs={roomRefs}
        gridRef={gridRef}
      />

      <div style={{ overflowX: "auto" }}>
        {floors.map(({ floor, rooms: floorRooms }) => (
          <div
            key={floor}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              marginBottom: 7,
            }}
          >
            {/* Floor label */}
            <div
              style={{
                width: 42,
                height: 34,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                background: dark ? "#2a1f0e" : "#f5ead5",
                border: `1px solid ${dark ? "#3d2a0e" : "#e8d5b0"}`,
                borderRadius: 8,
                fontSize: 12,
                fontWeight: 700,
                color: dark ? "#e8c97e" : "#633806",
                flexShrink: 0,
              }}
            >
              {floor}
            </div>

            {/* Lift icon */}
            <div
              style={{
                width: 26,
                height: 34,
                background: dark ? "#2a1f0e" : "#fdf8f0",
                border: `1px solid ${dark ? "#3d2a0e" : "#e8d5b0"}`,
                borderRadius: 6,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}
            >
              <i
                className="ti ti-elevator"
                style={{ fontSize: 14, color: "#BA7517" }}
                aria-hidden="true"
              />
            </div>

            {/* Room boxes */}
            <div style={{ display: "flex", gap: 5, flexWrap: "wrap" }}>
              {floorRooms.map((room) => (
                <div
                  key={room.roomNumber}
                  ref={(el) => (roomRefs.current[room.roomNumber] = el)}
                  style={{
                    width: 50,
                    height: 34,
                    borderRadius: 7,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 11,
                    fontWeight: 600,
                    cursor: "pointer",
                    transition: "all 0.2s cubic-bezier(0.4, 0, 0.2, 1)",
                    userSelect: "none",
                    ...getStyle(room),
                  }}
                  onMouseEnter={(e) => {
                    const rect = e.currentTarget.getBoundingClientRect();
                    const gridRect = gridRef.current.getBoundingClientRect();
                    setTooltip({
                      room,
                      pos: {
                        x: rect.left - gridRect.left,
                        y: rect.top - gridRect.top,
                      },
                    });
                    if (!lastBooked.includes(room.roomNumber)) {
                      e.currentTarget.style.transform = "translateY(-2px)";
                      if (room.isOccupied) {
                        e.currentTarget.style.boxShadow =
                          "0 4px 12px rgba(186, 117, 23, 0.2)";
                      } else {
                        e.currentTarget.style.boxShadow =
                          "0 4px 12px rgba(0, 0, 0, 0.08)";
                      }
                    }
                  }}
                  onMouseLeave={(e) => {
                    setTooltip({ room: null, pos: { x: 0, y: 0 } });
                    if (!lastBooked.includes(room.roomNumber)) {
                      e.currentTarget.style.transform = "translateY(0)";
                      e.currentTarget.style.boxShadow = "none";
                    }
                  }}
                >
                  {room.roomNumber}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <RoomTooltip room={tooltip.room} pos={tooltip.pos} dark={dark} />

      <div
        style={{
          display: "flex",
          gap: 20,
          marginTop: 18,
          paddingTop: 16,
          borderTop: `1px solid ${dark ? "#3d2a0e" : "#e8d5b0"}`,
          alignItems: "center",
        }}
      >
        {[
          {
            label: "Available",
            bg: dark ? "#1e1a12" : "#fef9f2",
            border: dark ? "#3d2a0e" : "#e8d5b0",
            textColor: dark ? "#9c7a4a" : "#7a5c3d",
          },
          {
            label: "Occupied",
            bg: dark ? "#7c3f1e" : "#d4915d",
            border: dark ? "#9a6012" : "#b5764a",
            textColor: "#ffffff",
          },
          {
            label: "Just booked",
            bg: dark
              ? "linear-gradient(135deg, #BA7517 0%, #9a6012 100%)"
              : "linear-gradient(135deg, #d4915d 0%, #b5764a 100%)",
            border: "#FAC775",
            textColor: "#ffffff",
            highlight: true,
          },
          {
            label: "Travel path",
            isDashed: true,
          },
        ].map(({ label, bg, border, textColor, highlight, isDashed }) => (
          <div
            key={label}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
            }}
          >
            {isDashed ? (
              <div
                style={{
                  width: 32,
                  height: 3,
                  borderTop: "2.5px dashed #BA7517",
                  position: "relative",
                }}
              >
                <div
                  style={{
                    position: "absolute",
                    top: -4,
                    right: -2,
                    width: 0,
                    height: 0,
                    borderLeft: "4px solid #BA7517",
                    borderTop: "3px solid transparent",
                    borderBottom: "3px solid transparent",
                  }}
                />
              </div>
            ) : (
              <div
                style={{
                  width: 38,
                  height: 22,
                  borderRadius: 5,
                  background: bg,
                  border: `2px solid ${border}`,
                  boxShadow: highlight
                    ? "0 0 0 3px rgba(250, 199, 117, 0.25)"
                    : "none",
                }}
              />
            )}
            <span
              style={{
                fontSize: 12,
                fontWeight: 600,
                color: dark ? "#e8c97e" : "#633806",
              }}
            >
              {label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
