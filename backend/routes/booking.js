const express = require("express");
const router = express.Router();
const state = require("../data/hotelState");
const { allocateRooms } = require("../utils/allocator");
const { v4: uuidv4 } = require("uuid");

router.get("/rooms", (req, res) => {
  res.json(Object.values(state.rooms));
});

router.get("/bookings", (req, res) => {
  res.json(state.bookings);
});

router.post("/book", (req, res) => {
  const { count } = req.body;
  const result = allocateRooms(Number(count));

  if (result.error) {
    return res.status(400).json({ error: result.error });
  }

  const bookingId = uuidv4();
  result.rooms.forEach((room) => {
    state.rooms[room.roomNumber].isOccupied = true;
    state.rooms[room.roomNumber].bookingId = bookingId;
    state.rooms[room.roomNumber].occupancyType = "manual";
  });

  const booking = {
    id: bookingId,
    rooms: result.rooms.map((r) => r.roomNumber),
    travelTime: result.travelTime,
    bookedAt: new Date().toISOString(),
    type: "manual",
  };
  state.bookings.unshift(booking);
  res.json({
    booking,
    rooms: Object.values(state.rooms),
  });
});

router.post("/random", (req, res) => {
  const allRooms = Object.values(state.rooms);

  allRooms.forEach((room) => {
    if (room.occupancyType === "random") {
      room.isOccupied = false;
      room.bookingId = null;
      room.occupancyType = null;
    }
  });

  const availableRooms = allRooms.filter((room) => !room.isOccupied);

  const shuffled = [...availableRooms].sort(() => Math.random() - 0.5);

  const randomCount = Math.min(
    Math.floor(allRooms.length * 0.4),
    availableRooms.length,
  );

  const randomRooms = shuffled.slice(0, randomCount);

  const randomBookingId = uuidv4();

  randomRooms.forEach((room) => {
    room.isOccupied = true;
    room.bookingId = randomBookingId;
    room.occupancyType = "random";
  });

  const sortedRooms = [...randomRooms].sort((a, b) => {
    if (a.floor !== b.floor) return a.floor - b.floor;
    return a.position - b.position;
  });

  const firstRoom = sortedRooms[0];
  const lastRoom = sortedRooms[sortedRooms.length - 1];

  const travelTime =
    Math.abs(lastRoom.floor - firstRoom.floor) * 2 +
    Math.abs(lastRoom.position - firstRoom.position);

  const randomBooking = {
    id: randomBookingId,
    rooms: randomRooms.map((room) => room.roomNumber),
    travelTime,
    bookedAt: new Date().toISOString(),
    type: "random",
  };

  state.bookings = state.bookings.filter(
    (booking) => booking.type !== "random",
  );

  state.bookings.unshift(randomBooking);

  res.json({
    booking: randomBooking,
    bookings: state.bookings,
    rooms: Object.values(state.rooms),
  });
});
router.delete("/reset", (req, res) => {
  Object.values(state.rooms).forEach((r) => {
    r.isOccupied = false;
    r.bookingId = null;
    r.occupancyType = null;
  });

  state.bookings = [];

  res.json({
    message: "Reset successful",
    rooms: Object.values(state.rooms),
  });
});

router.delete("/undo", (req, res) => {
  if (!state.bookings.length) {
    return res.status(400).json({ error: "No bookings to undo" });
  }

  const lastBooking = state.bookings.shift();

  lastBooking.rooms.forEach((roomNum) => {
    state.rooms[roomNum].isOccupied = false;
    state.rooms[roomNum].bookingId = null;
    state.rooms[roomNum].occupancyType = null;
  });

  res.json({
    undone: lastBooking,
    rooms: Object.values(state.rooms),
    bookings: state.bookings,
  });
});

module.exports = router;
