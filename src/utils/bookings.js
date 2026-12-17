export const DAYS = [
  "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday",
];

// 6:00 AM to 11:30 PM in 30-minute steps
export const TIMES = (() => {
  const out = [];
  for (let m = 6 * 60; m <= 23 * 60 + 30; m += 30) {
    const h24 = Math.floor(m / 60);
    const min = m % 60;
    const h = h24 % 12 === 0 ? 12 : h24 % 12;
    out.push(`${h}:${String(min).padStart(2, "0")} ${h24 < 12 ? "AM" : "PM"}`);
  }
  return out;
})();

export const DEFAULT_HOURS = {
  Monday: { on: true, slots: [{ s: "10:00 AM", e: "1:00 PM" }, { s: "3:00 PM", e: "6:00 PM" }] },
  Tuesday: { on: true, slots: [{ s: "10:00 AM", e: "1:00 PM" }, { s: "2:00 PM", e: "6:00 PM" }] },
  Wednesday: { on: true, slots: [{ s: "10:00 AM", e: "6:00 PM" }] },
  Thursday: { on: true, slots: [{ s: "11:00 AM", e: "1:00 PM" }, { s: "2:00 PM", e: "6:00 PM" }] },
  Friday: { on: true, slots: [{ s: "10:00 AM", e: "4:00 PM" }] },
  Saturday: { on: true, slots: [{ s: "11:00 AM", e: "2:00 PM" }] },
  Sunday: { on: false, slots: [] },
};

export const sameHours = (a, b) =>
  a.on === b.on && JSON.stringify(a.slots) === JSON.stringify(b.slots);

export const startOfDay = (d) => new Date(d.getFullYear(), d.getMonth(), d.getDate());
export const addDays = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
export const sameDay = (a, b) => a.getTime() === b.getTime();
export const fmtShort = (d) =>
  d.toLocaleDateString("en-US", { month: "short", day: "numeric" });