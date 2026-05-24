export default function StatsBar({ rooms, dark }) {
  const total = rooms.length;
  const occupied = rooms.filter((r) => r.isOccupied).length;
  const available = total - occupied;
  const pct = total ? Math.round((occupied / total) * 100) : 0;

  const stats = [
    {
      label: "Total rooms",
      value: total,
      color: "#BA7517",
      barW: 100,
      textColor: dark ? "#FAC775" : "#633806",
      icon: "ti-building",
      bgGradient: dark
        ? "linear-gradient(135deg, rgba(186, 117, 23, 0.15) 0%, rgba(186, 117, 23, 0.05) 100%)"
        : "linear-gradient(135deg, rgba(186, 117, 23, 0.08) 0%, rgba(186, 117, 23, 0.02) 100%)",
    },
    {
      label: "Available",
      value: available,
      color: "#1D9E75",
      barW: Math.round((available / total) * 100),
      textColor: dark ? "#5DCAA5" : "#085041",
      icon: "ti-door-enter",
      bgGradient: dark
        ? "linear-gradient(135deg, rgba(29, 158, 117, 0.15) 0%, rgba(29, 158, 117, 0.05) 100%)"
        : "linear-gradient(135deg, rgba(29, 158, 117, 0.08) 0%, rgba(29, 158, 117, 0.02) 100%)",
    },
    {
      label: "Occupied",
      value: occupied,
      color: "#E24B4A",
      barW: pct,
      textColor: dark ? "#F09595" : "#791F1F",
      icon: "ti-user-check",
      bgGradient: dark
        ? "linear-gradient(135deg, rgba(226, 75, 74, 0.15) 0%, rgba(226, 75, 74, 0.05) 100%)"
        : "linear-gradient(135deg, rgba(226, 75, 74, 0.08) 0%, rgba(226, 75, 74, 0.02) 100%)",
    },
    {
      label: "Occupancy",
      value: `${pct}%`,
      color: "#7F77DD",
      barW: pct,
      textColor: dark ? "#AFA9EC" : "#3C3489",
      icon: "ti-chart-line",
      bgGradient: dark
        ? "linear-gradient(135deg, rgba(127, 119, 221, 0.15) 0%, rgba(127, 119, 221, 0.05) 100%)"
        : "linear-gradient(135deg, rgba(127, 119, 221, 0.08) 0%, rgba(127, 119, 221, 0.02) 100%)",
    },
  ];

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(4, 1fr)",
        gap: 14,
      }}
    >
      {stats.map(
        ({ label, value, color, barW, textColor, icon, bgGradient }) => (
          <div
            key={label}
            style={{
              background: dark ? "#1a1208" : "#ffffff",
              border: `1px solid ${dark ? "#3d2a0e" : "#e8d5b0"}`,
              borderLeft: `3px solid ${color}`,
              borderRadius: 12,
              padding: "20px 24px",
              position: "relative",
              overflow: "hidden",
              transition: "all 0.3s ease",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-2px)";
              e.currentTarget.style.boxShadow = dark
                ? "0 8px 24px rgba(0, 0, 0, 0.3)"
                : "0 8px 24px rgba(0, 0, 0, 0.08)";
              e.currentTarget.style.borderColor = color;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "none";
              e.currentTarget.style.borderColor = dark ? "#3d2a0e" : "#e8d5b0";
            }}
          >
            <div
              style={{
                position: "absolute",
                top: 0,
                right: 0,
                width: "100%",
                height: "100%",
                background: bgGradient,
                pointerEvents: "none",
              }}
            />

            {/* Icon */}
            <div
              style={{
                position: "absolute",
                top: 16,
                right: 20,
                opacity: 0.15,
              }}
            >
              <i
                className={`ti ${icon}`}
                style={{ fontSize: 40, color }}
                aria-hidden="true"
              />
            </div>

            {/* Content */}
            <div style={{ position: "relative", zIndex: 1 }}>
              <p
                style={{
                  fontSize: 11,
                  fontWeight: 600,
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  color: dark ? "#9c7a4a" : "#a07840",
                  margin: "0 0 8px",
                }}
              >
                {label}
              </p>
              <p
                style={{
                  fontSize: 32,
                  fontWeight: 600,
                  color: textColor,
                  margin: 0,
                  lineHeight: 1,
                  letterSpacing: "-0.02em",
                }}
              >
                {value}
              </p>

              {/* Progress bar */}
              <div
                style={{
                  height: 4,
                  borderRadius: 99,
                  background: dark ? "#2a1f0e" : "#f5e8cc",
                  marginTop: 14,
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    height: "100%",
                    width: `${barW}%`,
                    borderRadius: 99,
                    background: `linear-gradient(90deg, ${color} 0%, ${color}dd 100%)`,
                    transition: "width 0.6s cubic-bezier(0.4, 0, 0.2, 1)",
                    boxShadow: `0 0 8px ${color}40`,
                  }}
                />
              </div>
            </div>
          </div>
        ),
      )}
    </div>
  );
}
