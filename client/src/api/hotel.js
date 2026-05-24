import axios from "axios";

const BASE = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

export const getRooms = () => axios.get(`${BASE}/rooms`);
export const getBookings = () => axios.get(`${BASE}/bookings`);
export const bookRooms = (count) => axios.post(`${BASE}/book`, { count });
export const randomize = () => axios.post(`${BASE}/random`);
export const reset = () => axios.delete(`${BASE}/reset`);
export const undoBooking = () => axios.delete(`${BASE}/undo`);
