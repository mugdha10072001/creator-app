import { useState, useEffect } from "react";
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
import WarningAmber from "@mui/icons-material/WarningAmber";
import Modal from "../../components/Modal.jsx";
import {
  DAYS, TIMES, DEFAULT_HOURS, sameHours,
  startOfDay, addDays, sameDay, fmtShort,
} from "../../utils/bookings.js";

const TODAY = startOfDay(new Date());
// Mock existing bookings used for the clash warning
const MOCK_BOOKINGS = [
  { date: addDays(TODAY, 21), name: "Priya Sharma", time: "4:00 PM" },
  { date: addDays(TODAY, 22), name: "Nike collab call", time: "11:00 AM" },
];

const TIMEZONES = [
  "Asia/Kolkata (IST)", "Asia/Dubai (GST)", "Europe/London (GMT)", "America/New_York (EST)",
];

const Card = ({ children, className = "" }) => (
  <section className={`rounded-xl border border-neutral-200 bg-white p-5 ${className}`}>{children}</section>
);

const Pill = ({ value, onChange, options, className = "" }) => (
  <select
    value={value}
    onChange={(e) => onChange(e.target.value)}
    className={`h-8 rounded-lg border border-[#E2E0E6] bg-white px-2 text-xs text-neutral-700 outline-none focus:border-neutral-900 ${className}`}
  >
    {options.map((o) => (
      <option key={o}>{o}</option>
    ))}
  </select>
);

/* ---------- Inline slot editor (Add hours) ---------- */
function SlotEditor({ edit, setEdit, canRemove, onSave, onCancel, onRemove }) {
  return (
    <div className="flex flex-wrap items-center gap-1.5 rounded-xl border border-neutral-900 bg-white p-1">
      <Pill value={edit.s} options={TIMES.slice(0, -1)} onChange={(v) => setEdit({ ...edit, s: v, err: "" })} />
      <span className="text-xs text-neutral-400">–</span>
      <Pill value={edit.e} options={TIMES.slice(1)} onChange={(v) => setEdit({ ...edit, e: v, err: "" })} />
      <button aria-label="Save hours" onClick={onSave} className="grid size-7 place-items-center rounded-md bg-neutral-900 text-white">
        <Check sx={{ fontSize: 14 }} />
      </button>
      {canRemove && (
        <button aria-label="Remove hours" onClick={onRemove} className="grid size-7 place-items-center rounded-md border border-neutral-200 text-neutral-500">
          <DeleteOutline sx={{ fontSize: 14 }} />
        </button>
      )}
      <button aria-label="Cancel" onClick={onCancel} className="grid size-7 place-items-center rounded-md text-neutral-400">
        <Close sx={{ fontSize: 14 }} />
      </button>
      {edit.err && <span className="w-full px-1 text-xs text-red-600">{edit.err}</span>}
    </div>
  );
}

/* ---------- Copy hours popover ---------- */
function CopyPopover({ from, hours, onClose, onApply }) {
  const [picked, setPicked] = useState([]);
  const others = DAYS.filter((d) => d !== from);
  const toggle = (d) =>
    setPicked((p) => (p.includes(d) ? p.filter((x) => x !== d) : [...p, d]));

  return (
    <>
      <div className="fixed inset-0 z-10" onClick={onClose} />
      <div className="absolute right-0 top-6 z-20 w-64 rounded-xl border border-neutral-200 bg-white p-3 text-left shadow-xl">
        <p className="text-xs font-semibold text-slate-800">Copy {from}'s hours to</p>
        <div className="mt-2 flex flex-col">
          {others.map((d) => {
            const same = sameHours(hours[d], hours[from]);
            return (
              <label key={d} className={`flex items-center gap-2 py-1.5 text-xs ${same ? "text-neutral-400" : "text-neutral-700"}`}>
                <input
                  type="checkbox"
                  disabled={same}
                  checked={picked.includes(d)}
                  onChange={() => toggle(d)}
                  className="size-4 accent-neutral-900"
                />
                <span className="flex-1">{d}</span>
                {same && <span className="text-xs">Same hours</span>}
              </label>
            );
          })}
        </div>
        <div className="mt-3 flex items-center justify-end gap-2">
          <button onClick={onClose} className="h-8 px-2 text-xs font-medium text-neutral-600">Cancel</button>
          <button
            disabled={!picked.length}
            onClick={() => onApply(picked)}
            className="h-8 rounded-lg bg-[#18171D] px-3 text-xs font-semibold text-white disabled:bg-neutral-200 disabled:text-neutral-400"
          >
            Copy hours to {picked.length} {picked.length === 1 ? "day" : "days"}
          </button>
        </div>
      </div>
    </>
  );
}

/* ---------- Add unavailable days modal ---------- */
function UnavailableModal({ onClose, onAdd }) {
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

  const pick = (d) => {
    if (!range.from || range.to || d < range.from) setRange({ from: d, to: null });
    else setRange({ from: range.from, to: d });
  };

  const from = range.from;
  const to = range.to || range.from;
  const clashes = from ? MOCK_BOOKINGS.filter((b) => b.date >= from && b.date <= to) : [];
  const atCurrentMonth = y === TODAY.getFullYear() && m === TODAY.getMonth();

  return (
    <Modal open onClose={onClose} width={420}>
      <h2 className="text-base font-semibold text-slate-800">Add unavailable days</h2>
      <p className="mt-1.5 text-xs text-neutral-500">Pick a date or a range. No one can book you on these days.</p>

      <div className="mt-5 flex items-center justify-between">
        <button
          disabled={atCurrentMonth}
          onClick={() => setMonth(new Date(y, m - 1, 1))}
          className="grid size-7 place-items-center rounded-md border border-neutral-200 text-neutral-600 disabled:opacity-40"
          aria-label="Previous month"
        >
          <ChevronLeft sx={{ fontSize: 16 }} />
        </button>
        <span className="text-sm font-semibold text-slate-800">
          {month.toLocaleDateString("en-US", { month: "long", year: "numeric" })}
        </span>
        <button
          onClick={() => setMonth(new Date(y, m + 1, 1))}
          className="grid size-7 place-items-center rounded-md border border-neutral-200 text-neutral-600"
          aria-label="Next month"
        >
          <ChevronRight sx={{ fontSize: 16 }} />
        </button>
      </div>

      <div className="mt-3 grid grid-cols-7 gap-y-1 text-center">
        {["M", "T", "W", "T", "F", "S", "S"].map((d, i) => (
          <span key={i} className="text-xs text-neutral-400">{d}</span>
        ))}
        {cells.map((d, i) => {
          if (!d) return <span key={i} />;
          const past = d < TODAY;
          const isEnd = from && (sameDay(d, from) || sameDay(d, to));
          const between = from && d > from && d < to;
          return (
            <button
              key={i}
              disabled={past}
              onClick={() => pick(d)}
              className={`mx-auto grid size-8 place-items-center rounded-lg text-xs ${
                isEnd
                  ? "bg-neutral-900 font-semibold text-white"
                  : between
                    ? "bg-neutral-100 text-neutral-900"
                    : past
                      ? "text-neutral-300"
                      : "text-neutral-700 hover:bg-neutral-100"
              }`}
            >
              {d.getDate()}
            </button>
          );
        })}
      </div>

      {from && (
        <p className="mt-3 rounded-lg bg-neutral-50 px-3 py-2 text-left text-xs text-neutral-600">
          {fmtShort(from)}, {from.getFullYear()} – {fmtShort(to)}, {to.getFullYear()}
        </p>
      )}

      <input
        value={reason}
        onChange={(e) => setReason(e.target.value)}
        placeholder="Add a reason (optional)"
        className="mt-3 h-9.5 w-full rounded-lg border border-[#E2E0E6] px-3 text-sm outline-none placeholder:text-neutral-500 focus:border-neutral-900"
      />

      {clashes.length > 0 && (
        <div className="mt-3 rounded-lg border border-amber-200 bg-amber-50 p-3 text-left text-xs text-amber-800">
          <p className="flex items-center gap-1 font-semibold">
            <WarningAmber sx={{ fontSize: 14 }} /> {clashes.length} booked {clashes.length === 1 ? "call falls" : "calls fall"} on these days
          </p>
          {clashes.map((b) => (
            <p key={b.name} className="mt-1">{b.name} · {fmtShort(b.date)}, {b.time}</p>
          ))}
          <p className="mt-1">They won't be cancelled. Review them first.</p>
        </div>
      )}

      <div className="mt-5 flex gap-3">
        <button onClick={onClose} className="h-9 w-full rounded-lg border border-neutral-200 bg-white text-sm font-semibold text-neutral-800">
          Cancel
        </button>
        <button
          disabled={!from}
          onClick={() => onAdd({ id: Date.now(), from, to, reason: reason.trim() || "Unavailable" })}
          className="h-9 w-full rounded-lg bg-[#18171D] text-sm font-semibold text-white disabled:bg-neutral-200 disabled:text-neutral-400"
        >
          Add unavailable days
        </button>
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
  const [hours, setHours] = useState(DEFAULT_HOURS);
  const [tz, setTz] = useState(TIMEZONES[0]);
  const [rules, setRules] = useState({ gap: "15 min", notice: "24 hours", ahead: "30 days ahead" });
  const [unavailable, setUnavailable] = useState([
    { id: 1, from: addDays(TODAY, 20), to: addDays(TODAY, 23), reason: "Travelling" },
  ]);
  const [edit, setEdit] = useState(null); // { day, idx, s, e, err }
  const [copyFrom, setCopyFrom] = useState(null);
  const [addOpen, setAddOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState(false);
  const [pending, setPending] = useState(null); // navigation waiting on the unsaved-changes modal

  const snapshot = (h = hours) =>
    JSON.stringify({ h, tz, rules, u: unavailable.map((x) => x.id) });
  const [savedSnap, setSavedSnap] = useState(snapshot());
  const dirty = snapshot() !== savedSnap;

  // Lets Dashboard ask "are there unsaved changes?" before navigating away
  useEffect(() => {
    if (!guardRef) return;
    guardRef.current = (go) => {
      if (!dirty) return false;
      setPending(() => go);
      return true;
    };
    return () => {
      guardRef.current = null;
    };
  });

  const link = `creator.link/${user.username || "aanya"}`;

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

  const save = (after) => {
    const snap = snapshot();
    setSaving(true); // "Availability Saving" state
    setTimeout(() => {
      setSaving(false);
      setSavedSnap(snap);
      onSaved();
      setToast(true); // "Changes Saved" toast
      setTimeout(() => setToast(false), 3000);
      after?.();
    }, 900);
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
    <div className="mx-auto max-w-6xl">
      <button onClick={onBack} className="inline-flex items-center gap-1 text-xs text-neutral-500">
        <ArrowBack sx={{ fontSize: 12 }} /> Bookings
      </button>

      <div className="mt-2 flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="text-xl font-semibold text-slate-800">Availability</h1>
          <p className="mt-1 text-xs text-neutral-500">Set when people can book you, and what your calls cost.</p>
        </div>
        <div className="flex items-center gap-2">
          <label className="flex h-9 items-center gap-1.5 rounded-lg border border-[#E2E0E6] bg-white px-2.5 text-xs text-neutral-700">
            <Language sx={{ fontSize: 14 }} />
            <select value={tz} onChange={(e) => setTz(e.target.value)} className="bg-transparent outline-none">
              {TIMEZONES.map((t) => <option key={t}>{t}</option>)}
            </select>
          </label>
          <button
            disabled={!dirty || saving}
            onClick={() => save()}
            className="inline-flex h-9 items-center gap-2 rounded-lg bg-[#18171D] px-4 text-sm font-semibold text-white disabled:bg-neutral-200 disabled:text-neutral-400"
          >
            {saving && (
              <i className="size-3.5 animate-spin rounded-full border-2 border-white/40 border-t-white" />
            )}
            {saving ? "Saving…" : "Save availability"}
          </button>
        </div>
      </div>

      <div className="mt-5 grid items-start gap-4 lg:grid-cols-[1fr_320px]">
        {/* Weekly hours */}
        <Card>
          <h2 className="text-sm font-semibold text-slate-800">Weekly hours</h2>
          <p className="mt-1 text-xs text-neutral-500">
            Set when you're free. Fans and brands book from these hours, and you approve every request.
            Brand calls follow your AI agent's hours while it's on.
          </p>

          <div className="mt-4">
            {DAYS.map((d) => {
              const h = hours[d];
              const adding = edit && edit.day === d && edit.idx === h.slots.length;
              return (
                <div key={d} className="flex items-start gap-3 border-t border-neutral-100 py-3 first:border-t-0">
                  <input
                    type="checkbox"
                    checked={h.on}
                    onChange={() => toggleDay(d)}
                    className="mt-1.5 size-4 accent-neutral-900"
                  />
                  <span className={`mt-1.5 w-24 text-xs font-semibold ${h.on ? "text-neutral-900" : "text-neutral-400"}`}>{d}</span>

                  <div className="flex flex-1 flex-wrap items-center gap-2">
                    {!h.on ? (
                      <span className="mt-1.5 text-xs text-neutral-400">Unavailable</span>
                    ) : (
                      <>
                        {h.slots.map((sl, i) =>
                          edit && edit.day === d && edit.idx === i ? (
                            editorFor(d, i)
                          ) : (
                            <button
                              key={i}
                              onClick={() => startEdit(d, i)}
                              className="h-8 rounded-lg border border-[#E2E0E6] bg-white px-3 text-xs text-neutral-700 hover:border-neutral-400"
                            >
                              {sl.s} – {sl.e}
                            </button>
                          ),
                        )}
                        {adding ? (
                          editorFor(d, h.slots.length)
                        ) : (
                          <button
                            aria-label={`Add hours on ${d}`}
                            onClick={() => startEdit(d, h.slots.length)}
                            className="grid size-8 place-items-center rounded-lg border border-[#E2E0E6] text-neutral-600 hover:border-neutral-400"
                          >
                            <Add sx={{ fontSize: 14 }} />
                          </button>
                        )}
                      </>
                    )}
                  </div>

                  <div className="relative mt-1.5">
                    <button
                      disabled={!h.on}
                      onClick={() => setCopyFrom(d)}
                      className="text-xs text-neutral-500 disabled:text-neutral-300"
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

          <div className="mt-3 flex gap-2 rounded-lg bg-neutral-50 p-3 text-xs text-neutral-500">
            <ShieldOutlined sx={{ fontSize: 14 }} className="mt-0.5 shrink-0" />
            <p>
              Changes to your hours only apply to new bookings. Calls already booked won't change. Every
              request needs your approval, and unanswered requests expire after 48h or 2h before the call.
            </p>
          </div>
        </Card>

        {/* Right column */}
        <div className="flex flex-col gap-4">
          <Card>
            <h2 className="text-sm font-semibold text-slate-800">Unavailable days</h2>
            <p className="mt-1 text-xs text-neutral-500">
              No one can book you on these days. If your AI agent is on, it still takes brand calls.
            </p>
            {unavailable.map((u) => {
              const [mon, days] = chipLabel(u.from, u.to);
              return (
                <div key={u.id} className="mt-3 flex items-center gap-3 rounded-lg bg-stone-100 p-2.5">
                  <div className="text-center leading-tight">
                    <p className="text-xs text-neutral-500">{mon}</p>
                    <p className="text-xs font-semibold text-neutral-900">{days}</p>
                  </div>
                  <div className="flex-1">
                    <p className="text-xs font-semibold text-neutral-800">{u.reason}</p>
                    <p className="text-xs text-neutral-500">Unavailable all day</p>
                  </div>
                  <button
                    aria-label="Remove"
                    onClick={() => setUnavailable((l) => l.filter((x) => x.id !== u.id))}
                    className="text-neutral-400"
                  >
                    <Close sx={{ fontSize: 14 }} />
                  </button>
                </div>
              );
            })}
            <button
              onClick={() => setAddOpen(true)}
              className="mt-3 h-9 w-full rounded-lg border border-[#E2E0E6] bg-white text-xs font-semibold text-neutral-800"
            >
              Add unavailable days
            </button>
          </Card>

          <Card>
            <h2 className="text-sm font-semibold text-slate-800">Booking rules</h2>
            <p className="mt-1 text-xs text-neutral-500">Recommended settings. Most creators keep these.</p>
            {[
              ["Break between calls", "gap", ["0 min", "5 min", "10 min", "15 min", "30 min"]],
              ["Notice before a booking", "notice", ["1 hour", "6 hours", "12 hours", "24 hours", "48 hours"]],
              ["Book up to", "ahead", ["7 days ahead", "14 days ahead", "30 days ahead", "60 days ahead"]],
            ].map(([label, key, opts]) => (
              <div key={key} className="mt-3 flex items-center justify-between gap-2">
                <span className="text-xs text-neutral-700">{label}</span>
                <Pill value={rules[key]} options={opts} onChange={(v) => setRules({ ...rules, [key]: v })} />
              </div>
            ))}
            <button
              onClick={() => setRules({ gap: "15 min", notice: "24 hours", ahead: "30 days ahead" })}
              className="mt-4 text-xs font-semibold text-neutral-800"
            >
              Reset to recommended
            </button>
          </Card>

          <Card>
            <h2 className="text-sm font-semibold text-slate-800">Barter collaborations</h2>
            <p className="mt-1 text-xs text-neutral-500">
              Whether brands can offer you a product-exchange deal instead of a paid one, based on your Instagram follower count.
            </p>
            <p className="mt-3 flex items-center gap-2 text-xs font-semibold text-neutral-800">
              <i className="size-1.5 rounded-full bg-neutral-900" />
              Available to you · under 10,000 Instagram followers
            </p>
            <p className="mt-2 text-xs text-neutral-500">
              AI never takes a barter call, even if your AI agent is on. You'll handle those yourself.
            </p>
          </Card>
        </div>
      </div>

      {/* Floating booking page bar */}
      <div className="fixed bottom-5 right-6 z-10 flex items-center gap-3 rounded-full border border-neutral-200 bg-white py-1.5 pl-3 pr-1.5 shadow-lg">
        <Language sx={{ fontSize: 16 }} className="text-neutral-500" />
        <div className="leading-tight">
          <p className="text-xs text-neutral-400">Your booking page</p>
          <p className="text-xs font-semibold text-neutral-900">{link}</p>
        </div>
        <button onClick={copyLink} className="h-8 rounded-full border border-neutral-200 px-3 text-xs font-semibold text-neutral-800">
          {copied ? "Copied" : "Copy"}
        </button>
        <a
          href={`https://${link}`}
          target="_blank"
          rel="noreferrer"
          className="inline-flex h-8 items-center gap-1 rounded-full bg-[#18171D] px-3 text-xs font-semibold text-white"
        >
          <NorthEast sx={{ fontSize: 12 }} /> Open
        </a>
      </div>

      {addOpen && (
        <UnavailableModal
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

      {/* Unsaved changes modal (leaving the page or switching tabs) */}
      {pending && (
        <Modal open onClose={() => setPending(null)} width={380}>
          <h2 className="text-base font-semibold text-slate-800">Save changes to availability?</h2>
          <p className="mt-1.5 text-xs text-neutral-500">
            You have unsaved changes. If you leave now, they'll be lost.
          </p>
          <div className="mt-5 flex gap-3">
            <button
              onClick={() => { const go = pending; setPending(null); go(); }}
              className="h-9 w-full rounded-lg border border-neutral-200 bg-white text-sm font-semibold text-neutral-800"
            >
              Discard
            </button>
            <button
              onClick={() => { const go = pending; setPending(null); save(go); }}
              className="h-9 w-full rounded-lg bg-[#18171D] text-sm font-semibold text-white"
            >
              Save availability
            </button>
          </div>
          <button onClick={() => setPending(null)} className="mt-3 text-xs font-medium text-neutral-500">
            Keep editing
          </button>
        </Modal>
      )}
    </div>
  );
}