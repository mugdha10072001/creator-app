export const inr = (n) => "₹" + n.toLocaleString("en-IN");

export const STATS = [
  ["Total live streams", "1,000"],
  ["Total video calls", "1,000"],
  ["Total audio calls", "1,000"],
  ["Total bookings", "1,000"],
];

export const REQUESTS = [
  {
    id: 1, name: "Priya Sharma", handle: "@priyasharmaa", kind: "Fan's booking",
    type: "Video", mins: 30, when: "Thu, Oct 8 · 4:00 – 4:30 PM", price: 1500,
    respond: "Respond in 47h", first: true, since: "Fan since Aug 2025",
    message: "Excited to chat about my wellness routine, I'd love to hear how you plan your mornings!",
  },
  {
    id: 2, name: "Rohan Mehta", handle: "@rohanmehta", kind: "Booked 2 hrs before",
    type: "Voice", mins: 15, when: "Fri, Oct 9 · 11:00 – 11:15 AM", price: 800,
    respond: "Respond in 22h", first: false, since: "Fan since Jan 2026",
    message: "Quick chat about a collab idea.",
  },
];

// offset = days from today
export const UPCOMING = [
  { id: 11, name: "Kabir Singh", type: "Video", mins: 30, price: 1500, offset: 0, soon: true,
    line: "4:00 – 4:30 PM · Video · 30 min · ₹1,500" },
  { id: 12, name: "Ananya Rao", type: "Video", mins: 30, price: 800, offset: 2,
    line: "10:00 – 10:30 AM · Video · 30 min · ₹800" },
  { id: 13, name: "Meera Iyer", type: "Video", mins: 30, price: 1500, offset: 5,
    line: "12:00 – 12:30 PM · Video · 30 min · ₹1,500" },
];