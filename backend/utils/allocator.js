const state = require("../data/hotelState");

function calcTravelTime(roomList) {
  if (roomList.length <= 1) return 0;
  const sorted = [...roomList].sort((a, b) =>
    a.floor !== b.floor ? a.floor - b.floor : a.position - b.position,
  );
  const first = sorted[0];
  const last = sorted[sorted.length - 1];
  const horizontal = Math.abs(first.position - last.position);
  const vertical = Math.abs(first.floor - last.floor) * 2;
  return horizontal + vertical;
}

function bestOnFloor(floorRooms, count) {
  const sorted = floorRooms.sort((a, b) => a.position - b.position);
  let best = null;
  let bestTime = Infinity;
  for (let i = 0; i <= sorted.length - count; i++) {
    const group = sorted.slice(i, i + count);
    const time = calcTravelTime(group);
    if (time < bestTime) {
      bestTime = time;
      best = group;
    }
  }
  return { rooms: best, travelTime: bestTime };
}

function allocateRooms(count) {
  if (count < 1 || count > 5) {
    return { error: "You can only book between 1 and 5 rooms." };
  }
  const avaliable = Object.values(state.rooms).filter((r) => !r.isOccupied);

  if (avaliable.length < count) {
    return { error: `Only ${avaliable.length} rooms available.` };
  }

  // try allocating rooms on same floor first
  for (let floor = 1; floor <= 10; floor++) {
    const floorAvail = avaliable.filter((r) => r.floor === floor);
    if (floorAvail.length >= count) {
      const result = bestOnFloor(floorAvail, count);
      return { rooms: result.rooms, travelTime: result.travelTime };
    }
  }

  let bestRooms = null;
  let bestTime = Infinity;

  for (i = 0; i < avaliable.length; i++) {
    const anchor = avaliable[i];
    const candidates = avaliable
      .filter((_, idx) => idx !== i)
      .map((r) => ({
        ...r,
        distFromAnchor:
          Math.abs(r.position - anchor.position) +
          Math.abs(r.floor - anchor.floor) * 2,
      }))
      .sort((a, b) => a.distFromAnchor - b.distFromAnchor);

    const group = [anchor, ...candidates.slice(0, count - 1)];
    const time = calcTravelTime(group);
    if (time < bestTime) {
      bestTime = time;
      bestRooms = group;
    }
  }
  return { rooms: bestRooms, travelTime: bestTime };
}

module.exports = { allocateRooms, calcTravelTime };
