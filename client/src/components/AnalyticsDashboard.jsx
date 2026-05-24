import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  Legend,
} from "recharts";

export default function AnalyticsDashboard({ rooms, bookings }) {
  const total = rooms.length;
  const occupied = rooms.filter((r) => r.isOccupied).length;
  const available = total - occupied;
  const occupancyPct = total ? Math.round((occupied / total) * 100) : 0;

  const avgTravelTime = bookings.length
    ? (
        bookings.reduce((sum, booking) => sum + booking.travelTime, 0) /
        bookings.length
      ).toFixed(1)
    : 0;

  const totalRoomsBooked = bookings.reduce(
    (sum, booking) => sum + booking.rooms.length,
    0,
  );

  const floorData = Array.from({ length: 10 }, (_, i) => {
    const floor = i + 1;
    const floorRooms = rooms.filter((room) => room.floor === floor);
    const floorOccupied = floorRooms.filter((room) => room.isOccupied).length;

    return {
      name: `F${floor}`,
      occupied: floorOccupied,
      available: floorRooms.length - floorOccupied,
    };
  });

  const trendData = [...bookings]
    .reverse()
    .slice(-10)
    .map((booking, i) => ({
      name: `#${i + 1}`,
      time: booking.travelTime,
    }));

  const StatCard = ({ label, value, sub }) => (
    <div className="rounded-2xl border border-[#4a2d0a] bg-[#1d180f] p-6 shadow-[0_10px_30px_rgba(0,0,0,0.25)]">
      <p className="text-xs text-[#b88b45] font-semibold uppercase tracking-wider">
        {label}
      </p>

      <p className="text-3xl font-bold mt-2 text-[#ffc35a]">{value}</p>

      {sub && <p className="text-sm text-[#bfa981] mt-2">{sub}</p>}
    </div>
  );
  const ChartCard = ({ title, subtitle, children }) => (
    <div className="rounded-2xl border border-[#4a2d0a] bg-[#140f08] overflow-hidden shadow-[0_10px_30px_rgba(0,0,0,0.28)]">
      <div className="px-8 pt-8 pb-5 border-b border-[#2d1b08]">
        <h3 className="m-0 text-xl font-bold text-[#f6d9a6] leading-7">
          {title}
        </h3>

        {subtitle && (
          <p className="m-0 mt-2 text-sm text-[#bfa981] leading-5">
            {subtitle}
          </p>
        )}
      </div>

      <div className="px-6 pt-8 pb-6">{children}</div>
    </div>
  );

  const tooltipStyle = {
    background: "#2a1b0b",
    border: "1px solid #7a4a12",
    borderRadius: 12,
    fontSize: 12,
    color: "#f6d9a6",
    boxShadow: "0 10px 30px rgba(0,0,0,0.45)",
  };

  const axisTick = {
    fontSize: 12,
    fill: "#bfa981",
  };

  return (
    <div className="space-y-7">
      {/* <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
        <StatCard
          label="Occupancy"
          value={`${occupancyPct}%`}
          sub={`${occupied} of ${total} rooms`}
        />

        <StatCard label="Available" value={available} sub="rooms free" />

        <StatCard
          label="Avg travel time"
          value={`${avgTravelTime} min`}
          sub={`across ${bookings.length} bookings`}
        />

        <StatCard
          label="Rooms booked"
          value={totalRoomsBooked}
          sub="this session"
        />
      </div> */}

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <ChartCard
          title="Occupancy by floor"
          subtitle="Distribution of occupied and available rooms"
        >
          <ResponsiveContainer width="100%" height={300}>
            <BarChart
              data={floorData}
              barSize={26}
              margin={{ top: 10, right: 20, left: 0, bottom: 10 }}
            >
              <CartesianGrid
                stroke="#3b2811"
                strokeDasharray="4 4"
                vertical={false}
              />

              <XAxis
                dataKey="name"
                tick={axisTick}
                axisLine={{ stroke: "#8a6532" }}
                tickLine={{ stroke: "#8a6532" }}
              />

              <YAxis
                tick={axisTick}
                axisLine={{ stroke: "#8a6532" }}
                tickLine={{ stroke: "#8a6532" }}
              />

              <Tooltip
                contentStyle={tooltipStyle}
                cursor={{ fill: "rgba(255, 180, 70, 0.08)" }}
              />

              <Legend
                wrapperStyle={{
                  color: "#f6d9a6",
                  fontSize: 13,
                  paddingTop: 12,
                }}
              />

              <Bar
                dataKey="occupied"
                name="Occupied"
                fill="#c47a32"
                radius={[6, 6, 0, 0]}
              />

              <Bar
                dataKey="available"
                name="Available"
                fill="#8f6a35"
                radius={[6, 6, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard
          title="Travel time trend"
          subtitle="Last 10 bookings travel duration"
        >
          {trendData.length < 2 ? (
            <div className="h-[300px] flex items-center justify-center text-sm text-[#bfa981]">
              Make at least 2 bookings to see the trend
            </div>
          ) : (
            <ResponsiveContainer width="100%" height={300}>
              <LineChart
                data={trendData}
                margin={{ top: 10, right: 20, left: 0, bottom: 10 }}
              >
                <defs>
                  <linearGradient
                    id="travelGradient"
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                  >
                    <stop offset="0%" stopColor="#f59e0b" stopOpacity={0.35} />
                    <stop
                      offset="100%"
                      stopColor="#f59e0b"
                      stopOpacity={0.02}
                    />
                  </linearGradient>
                </defs>

                <CartesianGrid
                  stroke="#3b2811"
                  strokeDasharray="4 4"
                  vertical={false}
                />

                <XAxis
                  dataKey="name"
                  tick={axisTick}
                  axisLine={{ stroke: "#8a6532" }}
                  tickLine={{ stroke: "#8a6532" }}
                />

                <YAxis
                  tick={axisTick}
                  axisLine={{ stroke: "#8a6532" }}
                  tickLine={{ stroke: "#8a6532" }}
                />

                <Tooltip
                  contentStyle={tooltipStyle}
                  cursor={{ stroke: "#d98b22", strokeWidth: 1 }}
                  formatter={(value) => [`${value} min`, "Travel time"]}
                />

                <Line
                  type="monotone"
                  dataKey="time"
                  stroke="#f59e0b"
                  strokeWidth={3}
                  dot={{
                    r: 5,
                    fill: "#140f08",
                    stroke: "#fbbf24",
                    strokeWidth: 3,
                  }}
                  activeDot={{
                    r: 8,
                    fill: "#f59e0b",
                    stroke: "#ffe0a3",
                    strokeWidth: 3,
                  }}
                />
              </LineChart>
            </ResponsiveContainer>
          )}
        </ChartCard>
      </div>
    </div>
  );
}
