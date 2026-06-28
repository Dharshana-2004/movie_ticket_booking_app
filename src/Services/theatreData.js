// Mock theatre data — replace with API later if needed
export const theatres = [
  {
    id: "t1",
    name: "PVR Cinemas - Forum Mall",
    location: "Koramangala, Bengaluru",
    rating: 4.5,
    amenities: ["Parking", "Food Court", "Wheelchair Access"],
    shows: [
      { id: "s1", time: "10:00 AM", type: "2D", price: 180 },
      { id: "s2", time: "1:30 PM", type: "3D", price: 250 },
      { id: "s3", time: "5:00 PM", type: "2D", price: 200 },
      { id: "s4", time: "9:15 PM", type: "IMAX", price: 350 },
    ],
  },
  {
    id: "t2",
    name: "INOX - Garuda Mall",
    location: "Magrath Road, Bengaluru",
    rating: 4.2,
    amenities: ["Parking", "Food Court"],
    shows: [
      { id: "s5", time: "11:00 AM", type: "2D", price: 170 },
      { id: "s6", time: "3:00 PM", type: "2D", price: 190 },
      { id: "s7", time: "7:30 PM", type: "3D", price: 260 },
    ],
  },
  {
    id: "t3",
    name: "Cinepolis - Royal Meenakshi Mall",
    location: "Bannerghatta Road, Bengaluru",
    rating: 4.0,
    amenities: ["Parking", "Recliner Seats"],
    shows: [
      { id: "s8", time: "12:00 PM", type: "2D", price: 160 },
      { id: "s9", time: "4:30 PM", type: "4DX", price: 400 },
      { id: "s10", time: "8:00 PM", type: "2D", price: 210 },
    ],
  },
];

export const getTheatresByMovie = () => theatres; // hook API filtering here later
export const getTheatreById = (id) => theatres.find((t) => t.id === id);