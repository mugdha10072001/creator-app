export const inr = (n) => "₹" + n.toLocaleString("en-IN");

export const STATS = [
  ["Total live streams", "1,000"],
  ["Total video calls", "1,000"],
  ["Total audio calls", "1,000"],
  ["Total bookings", "1,000"],
];

export const REQUESTS = [
  {
    id: 1, audience: "fan", name: "Priya Sharma", handle: "@priya.wellness",
    note: "First-time booking", type: "Video", mins: 30,
    date: "Thu, Oct 8", range: "4:00 – 4:30 PM", start: "4:00 PM",
    price: 1500, respond: "Respond in 22h", clash: true,
    since: "Fan since Aug 2026", pron: "her",
    quote: "Excited to chat about my wellness routine — first time booking!",
    message: "Excited to chat about my wellness routine — first time booking! I'd love tips on building a morning habit.",
  },
  {
    id: 2, audience: "fan", name: "Rohan Mehta", handle: "@rohan.lifts",
    note: "Booked 2 calls before", type: "Voice", mins: 15,
    date: "Fri, Oct 9", range: "11:00 – 11:15 AM", start: "11:00 AM",
    price: 800, respond: "Respond in 40h",
    since: "Fan since Jan 2026", pron: "his",
    quote: "Quick fitness Q&A, following up on your last reel.",
    message: "Quick fitness Q&A, following up on your last reel.",
  },
  {
    id: 3, audience: "brand", name: "Nike", handle: "@nike.collabs",
    note: "Collab call", type: "Video", mins: 30,
    date: "Fri, Oct 9", range: "2:00 – 2:30 PM", start: "2:00 PM",
    price: 4000, respond: "Respond in 36h",
    since: "Brand since 2025",
    quote: "We'd love to talk about a spring collab campaign with you.",
    message: "We'd love to talk about a spring collab campaign with you.",
  },
  {
    id: 4, audience: "brand", name: "Lenskart", handle: "@lenskart",
    note: "Collab call", type: "Voice", mins: 15,
    date: "Sat, Oct 10", range: "5:00 – 5:15 PM", start: "5:00 PM",
    price: 2500, respond: "Respond in 44h",
    since: "Brand since 2024",
    quote: "Quick intro call about our new frames range.",
    message: "Quick intro call about our new frames range.",
  },
];

export const whenOf = (r) => `${r.date} · ${r.range}`;

// offset = days from today (used by the Availability clash warning)
export const UPCOMING = [
  { id: 11, name: "Kabir Singh", type: "Video", mins: 30, price: 1500, offset: 0, dow: "TODAY", day: 5, soon: true, time: "4:00 PM", range: "4:00 – 4:30 PM" },
  { id: 12, name: "Ananya Rao", type: "Voice", mins: 15, price: 800, offset: 2, dow: "WED", day: 7, time: "6:00 PM", range: "6:00 – 6:15 PM" },
  { id: 13, name: "Meera Iyer", type: "Video", mins: 30, price: 1500, offset: 5, dow: "SAT", day: 10, time: "12:00 PM", range: "12:00 – 12:30 PM" },
];