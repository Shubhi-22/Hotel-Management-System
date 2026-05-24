// Database
function buildInitialRooms() {
  const rooms = {};
  // Floor 1 to 9 10 rooms each
  for (let floor = 1; floor <= 9; floor++) {
    for (let pos = 1; pos <= 10; pos++) {
      const number = floor * 100 + pos;
      rooms[number] = {
        roomNumber: number,
        floor,
        position: pos,
        isOccupied: false,
        bookingId: null,
      };
    }
  }
  // Floor 10 7 rooms
  for (let pos = 1; pos <= 7; pos++) {
    const number = 1000 + pos;
    rooms[number] = {
      roomNumber: number,
      floor: 10,
      position: pos,
      isOccupied: false,
      bookingId: null,
    };
  }
  return rooms;
}

const state = {
  rooms: buildInitialRooms(),
  bookings: [],
};

module.exports = state;
