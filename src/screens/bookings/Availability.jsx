import { useState, useEffect, Fragment } from "react";
import ArrowBack from "@mui/icons-material/ArrowBack";
import Language from "@mui/icons-material/Language";
import ShieldOutlined from "@mui/icons-material/ShieldOutlined";
import Add from "@mui/icons-material/Add";
import Close from "@mui/icons-material/Close";
import Check from "@mui/icons-material/Check";
import DeleteOutline from "@mui/icons-material/DeleteOutline";
import NorthEast from "@mui/icons-material/NorthEast";
import ChevronLeft from "@mui/icons-material/ChevronLeft";
import ChevronRight from "@mui/icons-material/ChevronRight";
import KeyboardArrowDown from "@mui/icons-material/KeyboardArrowDown";
import WarningAmber from "@mui/icons-material/WarningAmber";
import CalendarMonthOutlined from "@mui/icons-material/CalendarMonthOutlined";
import PaymentsOutlined from "@mui/icons-material/PaymentsOutlined";
import Modal from "../../components/Modal.jsx";
import {
  DAYS, TIMES, DEFAULT_HOURS, sameHours,
  startOfDay, addDays, sameDay, fmtShort,
} from "../../utils/bookings.js";
import { UPCOMING } from "../../utils/calls.js";

const TODAY = startOfDay(new Date());
const BOOKINGS = UPCOMING.map((c) => ({
  date: addDays(TODAY, c.offset), name: c.name, time: c.time, type: c.type,
}));

const TIMEZONES = [
  "Asia/Kolkata (IST)", "Asia/Dubai (GST)", "Europe/London (GMT)", "America/New_York (EST)",
];
const DURATIONS = [15, 30, 45];

const DEFAULTS = {
  hours: DEFAULT_HOURS,
  tz: TIMEZONES[0],
  rules: { gap: "15 min", notice: "24 hours", ahead: "30 days ahead" },
  unavailable: [{ id: 1, from: addDays(TODAY, 20), to: addDays(TODAY, 23), reason: "Travelling" }],
  prices: {
    Video: { 15: 800, 30: 1500, 45: 2200 },
    Voice: { 15: 800, 30: 1200, 45: 1800 },
  },
};
// Saved values live here so they survive leaving and coming back to this page
let SAVED = null;

const snapOf = (v) =>
  JSON.stringify({ h: v.hours, tz: v.tz, r: v.rules, u: v.unavailable.map((x) => x.id), p: v.prices });

const dow = (d) => d.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" });
const rangeLabel = (u) =>
  u.from.getMonth() === u.to.getMonth()
    ? `${fmtShort(u.from)}–${u.to.getDate()}`
    : `${fmtShort(u.from)}–${fmtShort(u.to)}`;

// "3:00 PM – 6:00 PM" -> "3:00 – 6:00 PM" (drop the start's AM/PM when it matches the end's)
const slotLabel = (sl) =>
  `${sl.s.slice(-2) === sl.e.slice(-2) ? sl.s.slice(0, -3) : sl.s} – ${sl.e}`;
// ["Mon", "Wed", "Fri"] -> "Mon, Wed and Fri"
const joinDays = (a) => (a.length < 2 ? a.join("") : `${a.slice(0, -1).join(", ")} and ${a[a.length - 1]}`);

const Card = ({ children, className = "" }) => (
  <section className={`rounded-xl border border-neutral-200 bg-white p-5 ${className}`}>{children}</section>
);

const CardTitle = ({ children }) => (
  <h2 className="text-xs font-semibold text-slate-800">{children}</h2>
);

const CardText = ({ children, className = "" }) => (
  <p className={`mt-1 text-[10px] leading-relaxed text-neutral-500 ${className}`}>{children}</p>
);

/* Select with a visible chevron, as in the design */
const Pill = ({ value, onChange, options, className = "" }) => (
  <span className={`relative inline-flex ${className}`}>
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="h-7 appearance-none rounded-lg border border-[#E2E0E6] bg-white pl-2.5 pr-6 text-[10px] text-neutral-700 outline-none focus:border-neutral-900"
    >
      {options.map((o) => (
        <option key={o}>{o}</option>
      ))}
    </select>
    <KeyboardArrowDown
      sx={{ fontSize: 14 }}
      className="pointer-events-none absolute right-1.5 top-1/2 -translate-y-1/2 text-neutral-500"
    />
  </span>
);

/* Dark filled checkbox */
const Checkbox = ({ checked, onChange, label }) => (
  <button
    type="button"
    role="checkbox"
    aria-checked={checked}
    aria-label={label}
    onClick={onChange}
    className={`grid size-4 shrink-0 place-items-center rounded border ${
      checked ? "border-[#18171D] bg-[#18171D] text-white" : "border-neutral-300 bg-white"
    }`}
  >
    {checked && <Check sx={{ fontSize: 12 }} />}
  </button>
);

/* Custom time dropdown: selected time gets a check, as in the design */
function TimeSelect({ value, options, onChange }) {
  const [open, setOpen] = useState(false);
  return (
    <span className="relative inline-flex">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className={`inline-flex h-7 items-center gap-1 rounded-lg border bg-white pl-2.5 pr-1.5 text-[10px] text-neutral-700 ${
          open ? "border-neutral-900" : "border-[#E2E0E6]"
        }`}
      >
        {value}
        <KeyboardArrowDown sx={{ fontSize: 14 }} className="text-neutral-500" />
      </button>
      {open && (
        <>
          <div className="fixed inset-0 z-10" onClick={() => setOpen(false)} />
          <ul className="absolute left-0 top-8 z-20 max-h-44 w-28 overflow-auto rounded-lg border border-neutral-200 bg-white py-1 shadow-lg">
            {options.map((o) => (
              <li key={o}>
                <button
                  type="button"
                  ref={o === value ? (el) => el?.scrollIntoView({ block: "nearest" }) : null}
                  onClick={() => {
                    onChange(o);
                    setOpen(false);
                  }}
                  className={`flex w-full items-center justify-between px-3 py-1.5 text-left text-[10px] hover:bg-neutral-50 ${
                    o === value ? "font-medium text-neutral-900" : "text-neutral-600"
                  }`}
                >
                  {o}
                  {o === value && <Check sx={{ fontSize: 12 }} />}
                </button>
              </li>
            ))}
          </ul>
        </>
      )}
    </span>
  );
}

/* ---------- Inline slot editor (Add hours) ---------- */
function SlotEditor({ edit, setEdit, canRemove, onSave, onCancel, onRemove }) {
  return (
    <div className="flex flex-wrap items-center gap-1.5 rounded-xl border border-neutral-900 bg-white p-1">
      <TimeSelect value={edit.s} options={TIMES.slice(0, -1)} onChange={(v) => setEdit({ ...edit, s: v, err: "" })} />
      <span className="text-[10px] text-neutral-400">–</span>
      <TimeSelect value={edit.e} options={TIMES.slice(1)} onChange={(v) => setEdit({ ...edit, e: v, err: "" })} />
      <button aria-label="Save hours" onClick={onSave} className="grid size-7 place-items-center rounded-lg bg-[#18171D] text-white">
        <Check sx={{ fontSize: 13 }} />
      </button>
      {canRemove && (
        <button aria-label="Remove hours" onClick={onRemove} className="grid size-7 place-items-center rounded-lg border border-neutral-200 text-neutral-500">
          <DeleteOutline sx={{ fontSize: 13 }} />
        </button>
      )}
      <button aria-label="Cancel" onClick={onCancel} className="grid size-7 place-items-center rounded-lg border border-neutral-200 text-neutral-500">
        <Close sx={{ fontSize: 13 }} />
      </button>
      {edit.err && <span className="w-full px-1 text-[9px] text-red-600">{edit.err}</span>}
    </div>
  );
}

/* ---------- Copy hours popover (also "copy again": matching days are locked) ---------- */
function CopyPopover({ from, hours, onClose, onApply }) {
  const [picked, setPicked] = useState([]);
  const others = DAYS.filter((d) => d !== from);
  const sameDays = others.filter((d) => sameHours(hours[d], hours[from]));
  const toggle = (d) =>
    setPicked((p) => (p.includes(d) ? p.filter((x) => x !== d) : [...p, d]));
  const summary = hours[from].slots.map(slotLabel).join(", ");
  const label =
    picked.length === 0 ? "Copy hours" : picked.length === 1 ? `Copy to ${picked[0]}` : `Copy to ${picked.length} days`;

  return (
    <>
      <div className="fixed inset-0 z-10" onClick={onClose} />
      <div className="absolute right-0 top-6 z-20 w-64 rounded-xl border border-neutral-200 bg-white p-3 text-left shadow-xl">
        <p className="text-[10px] font-semibold text-slate-800">Copy {from}'s hours to</p>
        <p className="mt-0.5 text-[9px] text-neutral-500">{summary}</p>

        {sameDays.length > 0 && (
          <p className="mt-2 rounded-lg bg-neutral-100 px-2.5 py-2 text-[9px] leading-relaxed text-neutral-600">
            {joinDays(sameDays.map((d) => d.slice(0, 3)))} already {sameDays.length === 1 ? "has" : "have"} these
            hours — nothing to copy there.
          </p>
        )}

        <div className="mt-2 flex flex-col">
          {others.map((d) => {
            const same = sameDays.includes(d);
            const on = same || picked.includes(d);
            return (
              <button
                key={d}
                type="button"
                role="checkbox"
                aria-checked={on}
                disabled={same}
                onClick={() => toggle(d)}
                className={`flex items-center gap-2 py-1.5 text-left text-[10px] ${
                  same ? "text-neutral-400" : "text-neutral-700"
                }`}
              >
                <span
                  className={`grid size-4 shrink-0 place-items-center rounded border text-white ${
                    on
                      ? same
                        ? "border-neutral-300 bg-neutral-300"
                        : "border-[#18171D] bg-[#18171D]"
                      : "border-neutral-300 bg-white"
                  }`}
                >
                  {on && <Check sx={{ fontSize: 12 }} />}
                </span>
                <span className="flex-1">{d}</span>
                {same && <span className="text-[9px]">Same hours</span>}
                {!same && !hours[d].on && <span className="text-[9px] text-neutral-400">Turns it on</span>}
              </button>
            );
          })}
        </div>

        <p className="mt-2 text-[9px] text-neutral-400">Replaces the times on the days you pick.</p>

        <div className="mt-3 flex items-center justify-end gap-2">
          <button onClick={onClose} className="h-7 rounded-lg border border-[#E2E0E6] bg-white px-3 text-[10px] font-semibold text-neutral-700">
            Cancel
          </button>
          <button
            disabled={!picked.length}
            onClick={() => onApply(picked)}
            className="h-7 rounded-lg bg-[#18171D] px-3 text-[10px] font-semibold text-white disabled:bg-neutral-200 disabled:text-neutral-400"
          >
            {label}
          </button>
        </div>
      </div>
    </>
  );
}

/* ---------- Add unavailable days modal ---------- */
function UnavailableModal({ existing, onClose, onAdd }) {
  const [month, setMonth] = useState(new Date(TODAY.getFullYear(), TODAY.getMonth(), 1));
  const [range, setRange] = useState({ from: null, to: null });
  const [reason, setReason] = useState("");

  const y = month.getFullYear();
  const m = month.getMonth();
  const lead = (new Date(y, m, 1).getDay() + 6) % 7; // Monday first
  const count = new Date(y, m + 1, 0).getDate();
  const cells = [
    ...Array(lead).fill(null),
    ...Array.from({ length: count }, (_, i) => new Date(y, m, i + 1)),
  ];

  const blocked = (d) => existing.some((u) => d >= u.from && d <= u.to);
  const pick = (d) => {
    if (blocked(d)) return;
    if (!range.from || range.to || d < range.from) setRange({ from: d, to: null });
    else setRange({ from: range.from, to: d });
  };

  const from = range.from;
  const to = range.to || range.from;
  const days = from ? Math.round((to - from) / 86400000) + 1 : 0;
  const clashes = from ? BOOKINGS.filter((b) => b.date >= from && b.date <= to) : [];
  const atCurrentMonth = y === TODAY.getFullYear() && m === TODAY.getMonth();

  // Day cell look: dark ends, light grey band between, grey when not selectable
  const dayClass = (d) => {
    const isStart = from && sameDay(d, from);
    const isEnd = from && sameDay(d, to);
    if (isStart || isEnd)
      return `bg-[#18171D] font-medium text-white ${
        isStart && isEnd ? "rounded-lg" : isStart ? "rounded-l-lg" : "rounded-r-lg"
      }`;
    if (from && d > from && d < to) return "bg-[#E4E2E8] text-[#18171D]";
    if (d < TODAY || blocked(d)) return "text-[#C4C2C9]";
    return "rounded-lg text-[#18171D] hover:bg-neutral-100";
  };

  return (
    <Modal open onClose={onClose} width={440}>
      {/* -m-3 trims the Modal's 36px padding to 24px, as in the design */}
      <div className="-m-3 text-left">
        <button
          aria-label="Close"
          onClick={onClose}
          className="absolute right-6 top-6 text-neutral-500"
        >
          <Close sx={{ fontSize: 16 }} />
        </button>

        <h2 className="text-[15px] font-semibold text-[#18171D]">Add unavailable days</h2>
        <p className="mt-1 text-[11px] text-neutral-500">
          Pick the days you're not available. No one can book you on these days.
        </p>

        {/* Calendar */}
        <div className="mt-3.5 rounded-xl border border-[#E6E4EA] p-4">
          <div className="flex items-center justify-between">
            <button
              disabled={atCurrentMonth}
              onClick={() => setMonth(new Date(y, m - 1, 1))}
              className="grid size-5 place-items-center text-neutral-400 disabled:opacity-30"
              aria-label="Previous month"
            >
              <ChevronLeft sx={{ fontSize: 16 }} />
            </button>
            <span className="text-xs font-semibold text-[#18171D]">
              {month.toLocaleDateString("en-US", { month: "long", year: "numeric" })}
            </span>
            <button
              onClick={() => setMonth(new Date(y, m + 1, 1))}
              className="grid size-5 place-items-center text-neutral-400"
              aria-label="Next month"
            >
              <ChevronRight sx={{ fontSize: 16 }} />
            </button>
          </div>

          <div className="mt-3 grid grid-cols-7 gap-y-1">
            {["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"].map((d) => (
              <span key={d} className="pb-1 text-center text-[10px] text-neutral-400">
                {d}
              </span>
            ))}
            {cells.map((d, i) =>
              d ? (
                <button
                  key={i}
                  disabled={d < TODAY || blocked(d)}
                  onClick={() => pick(d)}
                  className={`flex h-7 w-full items-center justify-center text-xs ${dayClass(d)}`}
                >
                  {d.getDate()}
                </button>
              ) : (
                <span key={i} />
              ),
            )}
          </div>

          {existing.length > 0 && (
            <div className="mt-3 space-y-0.5">
              {existing.map((u) => (
                <p key={u.id} className="text-[9px] text-neutral-400">
                  {rangeLabel(u)} is already unavailable ({u.reason})
                </p>
              ))}
            </div>
          )}
        </div>

        {/* Selected range */}
        {from && (
          <p className="mt-3.5 flex h-7 items-center gap-2 rounded-lg bg-[#F0EFF2] px-3 text-[11px] font-semibold text-[#18171D]">
            <CalendarMonthOutlined sx={{ fontSize: 13 }} />
            {days === 1 ? dow(from) : `${dow(from)} – ${dow(to)}`} · {days}{" "}
            {days === 1 ? "day" : "days"} unavailable
          </p>
        )}

        {/* Note */}
        <p className="mt-3.5 text-[11px] font-semibold text-[#18171D]">
          Note for yourself (optional)
        </p>
        <input
          value={reason}
          onChange={(e) => setReason(e.target.value)}
          placeholder="e.g. Goa shoot"
          className="mt-1.5 h-9 w-full rounded-lg border border-[#E2E0E6] px-3 text-xs text-[#18171D] outline-none placeholder:text-neutral-400 focus:border-neutral-900"
        />

        {/* Clash warning */}
        {clashes.length > 0 && (
          <div className="mt-3.5 rounded-lg border border-[#F5CBA0] bg-[#FFF3E4] p-3.5">
            <p className="flex items-center gap-1.5 text-[11px] font-semibold text-[#B45309]">
              <WarningAmber sx={{ fontSize: 13 }} />
              {clashes.length} booked {clashes.length === 1 ? "call falls" : "calls fall"} on these days
            </p>
            <div className="mt-2.5 space-y-2">
              {clashes.map((b) => (
                <p key={b.name} className="text-[11px]">
                  <span className="font-semibold text-[#18171D]">{b.name}</span>
                  <span className="ml-1.5 text-[10px] text-neutral-500">
                    {dow(b.date)} · {b.time} · {b.type}
                  </span>
                </p>
              ))}
            </div>
            <p className="mt-2.5 text-[10.5px] leading-relaxed text-[#B45309]">
              These calls stay booked. If you can't make one, cancel it from Upcoming — they'll get
              your booking link to pick another time.
            </p>
          </div>
        )}

        {/* Footer */}
        <div className="mt-3.5 flex justify-end gap-1.5">
          <button
            onClick={onClose}
            className="h-7.5 rounded-lg border border-[#E2E0E6] bg-white px-4 text-[11px] font-medium text-[#18171D]"
          >
            Cancel
          </button>
          <button
            disabled={!from}
            onClick={() =>
              onAdd({ id: Date.now(), from, to, reason: reason.trim() || "Unavailable" })
            }
            className="h-7.5 rounded-lg bg-[#18171D] px-4 text-[11px] font-semibold text-white disabled:bg-neutral-200 disabled:text-neutral-400"
          >
            Add unavailable days
          </button>
        </div>
      </div>
    </Modal>
  );
}

const chipLabel = (a, b) => {
  const mon = a.toLocaleDateString("en-US", { month: "short" }).toUpperCase();
  if (sameDay(a, b)) return [mon, String(a.getDate())];
  if (a.getMonth() === b.getMonth()) return [mon, `${a.getDate()}–${b.getDate()}`];
  return [mon, `${a.getDate()}–${fmtShort(b)}`];
};

/* ---------- Page ---------- */
export default function Availability({ user, onBack, onSaved, guardRef }) {
  const init = SAVED || DEFAULTS;
  const [tab, setTab] = useState("availability"); // availability | pricing
  const [hours, setHours] = useState(init.hours);
  const [tz, setTz] = useState(init.tz);
  const [rules, setRules] = useState(init.rules);
  const [unavailable, setUnavailable] = useState(init.unavailable);
  const [prices, setPrices] = useState(init.prices);
  const [edit, setEdit] = useState(null); // { day, idx, s, e, err }
  const [copyFrom, setCopyFrom] = useState(null);
  const [addOpen, setAddOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState(false);
  const [pending, setPending] = useState(null); // { kind: "leave" | "tab", go, to }

  const current = { hours, tz, rules, unavailable, prices };
  const [savedSnap, setSavedSnap] = useState(() => snapOf(init));
  const dirty = snapOf(current) !== savedSnap;

  // Lets Dashboard ask "are there unsaved changes?" before navigating away
  useEffect(() => {
    if (!guardRef) return;
    guardRef.current = (go) => {
      if (!dirty) return false;
      setPending({ kind: "leave", go });
      return true;
    };
    return () => {
      guardRef.current = null;
    };
  });

  const link = `creator.link/${user.username || "aanya"}`;
  const what = tab === "availability" ? "weekly hours" : "prices";
  const tabName = tab === "availability" ? "Availability" : "Pricing";

  const switchTab = (t) => {
    if (t === tab) return;
    if (dirty) setPending({ kind: "tab", go: () => setTab(t), to: t === "pricing" ? "Pricing" : "Availability" });
    else setTab(t);
  };

  const restore = () => {
    const s = SAVED || DEFAULTS;
    setHours(s.hours); setTz(s.tz); setRules(s.rules); setUnavailable(s.unavailable); setPrices(s.prices);
    setEdit(null);
  };

  const save = (after) => {
    const vals = current;
    setSaving(true); // "Availability Saving" state
    setTimeout(() => {
      SAVED = vals;
      setSavedSnap(snapOf(vals));
      setSaving(false);
      onSaved();
      setToast(true); // "Changes Saved" toast
      setTimeout(() => setToast(false), 3000);
      after?.();
    }, 900);
  };

  const toggleDay = (d) =>
    setHours((h) => {
      const cur = h[d];
      if (cur.on) return { ...h, [d]: { ...cur, on: false } };
      const slots = cur.slots.length ? cur.slots : [{ s: "10:00 AM", e: "6:00 PM" }];
      return { ...h, [d]: { on: true, slots } };
    });

  const startEdit = (day, idx) => {
    const slots = hours[day].slots;
    if (slots[idx]) return setEdit({ day, idx, s: slots[idx].s, e: slots[idx].e, err: "" });
    const last = slots[slots.length - 1];
    const si = Math.min(TIMES.length - 2, last ? TIMES.indexOf(last.e) + 2 : TIMES.indexOf("10:00 AM"));
    const ei = Math.min(TIMES.length - 1, si + 4);
    setEdit({ day, idx, s: TIMES[si], e: TIMES[ei], err: "" });
  };

  const saveEdit = () => {
    const si = TIMES.indexOf(edit.s);
    const ei = TIMES.indexOf(edit.e);
    if (ei <= si) return setEdit({ ...edit, err: "End time must be after the start time." });
    const others = hours[edit.day].slots.filter((_, i) => i !== edit.idx);
    if (others.some((o) => si < TIMES.indexOf(o.e) && ei > TIMES.indexOf(o.s)))
      return setEdit({ ...edit, err: "Hours can't overlap another slot." });
    const slots = [...others, { s: edit.s, e: edit.e }].sort(
      (a, b) => TIMES.indexOf(a.s) - TIMES.indexOf(b.s),
    );
    setHours((h) => ({ ...h, [edit.day]: { on: true, slots } }));
    setEdit(null);
  };

  const removeSlot = () => {
    const slots = hours[edit.day].slots.filter((_, i) => i !== edit.idx);
    setHours((h) => ({ ...h, [edit.day]: { on: slots.length > 0, slots } }));
    setEdit(null);
  };

  const applyCopy = (days) => {
    const src = hours[copyFrom];
    setHours((h) => {
      const next = { ...h };
      days.forEach((d) => (next[d] = JSON.parse(JSON.stringify(src))));
      return next;
    });
    setCopyFrom(null);
  };

  const setPrice = (type, mins, v) => {
    const n = Number(String(v).replace(/\D/g, ""));
    setPrices((p) => ({ ...p, [type]: { ...p[type], [mins]: n } }));
  };

  const copyLink = () => {
    navigator.clipboard?.writeText(`https://${link}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  const editorFor = (d, idx) => (
    <SlotEditor
      key={`edit-${idx}`}
      edit={edit}
      setEdit={setEdit}
      canRemove={idx < hours[d].slots.length}
      onSave={saveEdit}
      onCancel={() => setEdit(null)}
      onRemove={removeSlot}
    />
  );

  return (
    <div className="w-full pb-20">
      <button onClick={onBack} className="inline-flex items-center gap-1 text-[10px] text-neutral-500">
        <ArrowBack sx={{ fontSize: 11 }} /> Bookings
      </button>

      <div className="mt-3 flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="font-geist text-lg font-semibold leading-none text-[#18171D]">Availability & pricing</h1>
          <p className="mt-1.5 text-[11px] text-neutral-500">Set when you're free, and what your calls cost.</p>
        </div>
        <div className="flex items-center gap-2">
          <label className="relative flex h-8 items-center gap-1.5 rounded-lg border border-[#E2E0E6] bg-white pl-2.5 pr-7 text-[10px] text-neutral-700">
            <Language sx={{ fontSize: 13 }} />
            <select
              value={tz}
              onChange={(e) => setTz(e.target.value)}
              className="appearance-none bg-transparent outline-none"
            >
              {TIMEZONES.map((t) => <option key={t}>{t}</option>)}
            </select>
            <KeyboardArrowDown
              sx={{ fontSize: 14 }}
              className="pointer-events-none absolute right-1.5 top-1/2 -translate-y-1/2 text-neutral-500"
            />
          </label>
          <button
            disabled={!dirty || saving}
            onClick={() => save()}
            className={`inline-flex h-8 items-center rounded-lg bg-[#18171D] px-4 text-[11px] font-semibold text-white ${
              saving ? "disabled:cursor-default" : "disabled:bg-neutral-200 disabled:text-neutral-400"
            }`}
          >
            {saving ? "Saving..." : "Save availability"}
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="mt-4 inline-flex gap-1 rounded-xl border border-[#E2E0E6] bg-white p-1">
        {[
          ["availability", "Availability", CalendarMonthOutlined],
          ["pricing", "Pricing", PaymentsOutlined],
        ].map(([k, l, Icon]) => (
          <button
            key={k}
            onClick={() => switchTab(k)}
            className={`inline-flex h-7 items-center gap-1.5 rounded-lg px-3 text-[11px] font-semibold ${
              tab === k ? "bg-[#18171D] text-white" : "text-neutral-600"
            }`}
          >
            <Icon sx={{ fontSize: 13 }} /> {l}
          </button>
        ))}
      </div>

      {tab === "pricing" && (
        <Card className="mt-5 max-w-2xl">
          <CardTitle>Call pricing</CardTitle>
          <CardText>
            Set what each call costs. Fans and brands see these prices when they book.
          </CardText>
          <div className="mt-4 grid grid-cols-[90px_repeat(3,1fr)] items-center gap-3">
            <span />
            {DURATIONS.map((m) => (
              <span key={m} className="text-[10px] text-neutral-400">{m} min</span>
            ))}
            {["Video", "Voice"].map((t) => (
              <Fragment key={t}>
                <span className="text-[11px] font-semibold text-neutral-800">{t} call</span>
                {DURATIONS.map((m) => (
                  <label
                    key={m}
                    className="flex h-8 items-center gap-1 rounded-lg border border-[#E2E0E6] bg-white px-3 text-xs focus-within:border-neutral-900"
                  >
                    <span className="text-neutral-400">₹</span>
                    <input
                      value={prices[t][m]}
                      inputMode="numeric"
                      onChange={(e) => setPrice(t, m, e.target.value)}
                      className="w-full bg-transparent outline-none"
                    />
                  </label>
                ))}
              </Fragment>
            ))}
          </div>
        </Card>
      )}

      {tab === "availability" && (
        <div className="mt-5 grid items-start gap-4 lg:grid-cols-[2fr_1fr]">
          {/* Weekly hours */}
          <Card>
            <CardTitle>Weekly hours</CardTitle>
            <CardText>
              Set when you're free. Fans and brands book from these hours — you approve every request.
              Brand calls follow your AI agent's hours while it's on.
            </CardText>

            <div className="mt-3">
              {DAYS.map((d) => {
                const h = hours[d];
                const adding = edit && edit.day === d && edit.idx === h.slots.length;
                return (
                  <div key={d} className="flex items-start gap-3 border-t border-neutral-100 py-3 first:border-t-0">
                    <span className="mt-1.5">
                      <Checkbox checked={h.on} onChange={() => toggleDay(d)} label={`${d} available`} />
                    </span>
                    <span className={`mt-1.5 w-20 text-[11px] font-semibold ${h.on ? "text-neutral-900" : "text-neutral-400"}`}>{d}</span>

                    <div className="flex flex-1 flex-wrap items-center gap-2">
                      {!h.on ? (
                        <span className="mt-1.5 text-[10px] text-neutral-400">Unavailable</span>
                      ) : (
                        <>
                          {h.slots.map((sl, i) =>
                            edit && edit.day === d && edit.idx === i ? (
                              editorFor(d, i)
                            ) : (
                              <button
                                key={i}
                                onClick={() => startEdit(d, i)}
                                className="h-7 rounded-lg border border-[#E2E0E6] bg-white px-3 text-[10px] font-medium text-neutral-800 hover:border-neutral-400"
                              >
                                {slotLabel(sl)}
                              </button>
                            ),
                          )}
                          {adding ? (
                            editorFor(d, h.slots.length)
                          ) : (
                            <button
                              aria-label={`Add hours on ${d}`}
                              onClick={() => startEdit(d, h.slots.length)}
                              className="grid size-7 place-items-center rounded-lg border border-[#E2E0E6] text-neutral-600 hover:border-neutral-400"
                            >
                              <Add sx={{ fontSize: 13 }} />
                            </button>
                          )}
                        </>
                      )}
                    </div>

                    <div className="relative mt-1.5">
                      <button
                        disabled={!h.on}
                        onClick={() => setCopyFrom(d)}
                        className="text-[10px] text-neutral-400 disabled:text-neutral-300"
                      >
                        Copy
                      </button>
                      {copyFrom === d && (
                        <CopyPopover from={d} hours={hours} onClose={() => setCopyFrom(null)} onApply={applyCopy} />
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-3 flex gap-2 rounded-lg bg-neutral-50 p-3 text-[10px] leading-relaxed text-neutral-500">
              <ShieldOutlined sx={{ fontSize: 13 }} className="mt-0.5 shrink-0" />
              <p>
                Changes to your hours only apply to new bookings — calls already booked won't change. Every
                request needs your approval, and unanswered requests expire after 48h or 2h before the call.
              </p>
            </div>
          </Card>

          {/* Right column */}
          <div className="flex flex-col gap-4">
            <Card>
              <CardTitle>Unavailable days</CardTitle>
              <CardText>
                No one can book you on these days. If your AI agent is on, it still takes brand calls.
              </CardText>
              {unavailable.map((u) => {
                const [mon, days] = chipLabel(u.from, u.to);
                return (
                  <div key={u.id} className="mt-3 flex items-center gap-3 rounded-lg bg-stone-100 p-2.5">
                    <div className="text-center leading-tight">
                      <p className="text-[8px] text-neutral-500">{mon}</p>
                      <p className="text-[10px] font-semibold text-neutral-900">{days}</p>
                    </div>
                    <div className="flex-1">
                      <p className="text-[10px] font-semibold text-neutral-800">{u.reason}</p>
                      <p className="text-[9px] text-neutral-500">Unavailable all day</p>
                    </div>
                    <button
                      aria-label="Remove"
                      onClick={() => setUnavailable((l) => l.filter((x) => x.id !== u.id))}
                      className="text-neutral-400"
                    >
                      <Close sx={{ fontSize: 12 }} />
                    </button>
                  </div>
                );
              })}
              <button
                onClick={() => setAddOpen(true)}
                className="mt-3 h-8 w-full rounded-lg border border-[#E2E0E6] bg-white text-[10px] font-semibold text-neutral-800"
              >
                Add unavailable days
              </button>
            </Card>

            <Card>
              <CardTitle>Booking rules</CardTitle>
              <CardText>Recommended settings — most creators keep these.</CardText>
              {[
                ["Break between calls", "gap", ["0 min", "5 min", "10 min", "15 min", "30 min"]],
                ["Notice before a booking", "notice", ["1 hour", "6 hours", "12 hours", "24 hours", "48 hours"]],
                ["Book up to", "ahead", ["7 days ahead", "14 days ahead", "30 days ahead", "60 days ahead"]],
              ].map(([label, key, opts]) => (
                <div key={key} className="mt-3 flex items-center justify-between gap-2">
                  <span className="text-[10px] text-neutral-700">{label}</span>
                  <Pill value={rules[key]} options={opts} onChange={(v) => setRules({ ...rules, [key]: v })} />
                </div>
              ))}
              <button
                onClick={() => setRules({ gap: "15 min", notice: "24 hours", ahead: "30 days ahead" })}
                className="mt-4 text-[10px] font-semibold text-neutral-800"
              >
                Reset to recommended
              </button>
            </Card>

            <Card>
              <CardTitle>Barter collaborations</CardTitle>
              <CardText>
                Whether brands can offer you a product-exchange deal instead of a paid one, based on your Instagram follower count.
              </CardText>
              <p className="mt-3 flex items-center gap-2 text-[10px] font-semibold text-neutral-800">
                <i className="size-1.5 shrink-0 rounded-full bg-neutral-900" />
                Available to you — under 10,000 Instagram followers
              </p>
              <CardText className="mt-2">
                AI never takes a barter call, even if your AI agent is on. You'll handle those yourself.
              </CardText>
            </Card>
          </div>
        </div>
      )}

      {/* Floating booking page bar */}
      <div className="fixed bottom-5 right-6 z-10 flex items-center gap-2.5 rounded-full border border-neutral-200 bg-white py-1.5 pl-3 pr-1.5 shadow-lg">
        <Language sx={{ fontSize: 14 }} className="text-neutral-500" />
        <div className="leading-tight">
          <p className="text-[8px] text-neutral-400">Your booking page</p>
          <p className="text-[10px] font-semibold text-neutral-900">{link}</p>
        </div>
        <button onClick={copyLink} className="h-7 rounded-full border border-neutral-200 px-3 text-[10px] font-semibold text-neutral-800">
          {copied ? "Copied" : "Copy"}
        </button>
        <a
          href={`https://${link}`}
          target="_blank"
          rel="noreferrer"
          className="inline-flex h-7 items-center gap-1 rounded-full bg-[#18171D] px-3 text-[10px] font-semibold text-white"
        >
          <NorthEast sx={{ fontSize: 11 }} /> Open
        </a>
      </div>

      {addOpen && (
        <UnavailableModal
          existing={unavailable}
          onClose={() => setAddOpen(false)}
          onAdd={(item) => {
            setUnavailable((l) => [...l, item]);
            setAddOpen(false);
          }}
        />
      )}

      {/* Changes Saved toast */}
      {toast && (
        <div className="fixed bottom-6 left-1/2 z-30 flex -translate-x-1/2 items-center gap-2 rounded-full bg-emerald-600 px-4 py-2 text-xs font-semibold text-white shadow-lg">
          <Check sx={{ fontSize: 14 }} /> Availability saved. New hours apply to new bookings.
        </div>
      )}

      {/* Unsaved changes: C41 (leaving the page) and C42 (switching tabs) */}
      {pending && (
        <Modal open onClose={() => setPending(null)} width={340}>
          {/* -m-4 trims the Modal's 36px padding to 20px, as in the frames */}
          <div className="-m-4 text-left">
            <h2 className="text-[13px] font-semibold text-[#18171D]">
              Save changes to {tabName.toLowerCase()}?
            </h2>
            <p className="mt-1.5 text-[10px] leading-relaxed text-neutral-500">
              {pending.kind === "leave"
                ? `You changed your ${what}. If you leave now, these changes won't be saved.`
                : `You changed your ${what}. Save them before you switch to ${pending.to}, or they'll be lost.`}
            </p>
            <div className="mt-4 grid grid-cols-2 gap-2">
              <button
                onClick={() => { const go = pending.go; setPending(null); restore(); go(); }}
                className="h-8 rounded-lg border border-[#E2E0E6] bg-white text-[10px] font-semibold text-[#18171D]"
              >
                Discard
              </button>
              <button
                onClick={() => { const go = pending.go; setPending(null); save(go); }}
                className="h-8 rounded-lg bg-[#18171D] text-[10px] font-semibold text-white"
              >
                {pending.kind === "leave" ? "Save and leave" : "Save availability"}
              </button>
            </div>
            <button
              onClick={() => setPending(null)}
              className="mt-3 block w-full text-center text-[10px] font-medium text-neutral-600"
            >
              {pending.kind === "leave" ? "Keep editing" : `Stay on ${tabName}`}
            </button>
          </div>
        </Modal>
      )}
    </div>
  );
}