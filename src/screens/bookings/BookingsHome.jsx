import { useState, useRef } from "react";
import Icon from "../../components/Icon.jsx";
import Modal from "../../components/Modal.jsx";
import RequestPanel from "./RequestPanel.jsx";
import DeclineModal from "./DeclineModal.jsx";
import { STATS, REQUESTS, UPCOMING, inr, whenOf } from "../../utils/calls.js";

const STAT_ICONS = ["radio", "video", "phone", "calendarCheck"];
const lineOf = (c) => `${c.range} · ${c.type} · ${c.mins} min · ${inr(c.price)}`;
const typeIcon = (t) => (t === "Video" ? "video" : "phone");

const Dot = ({ name }) => (
  <span className="grid size-4 shrink-0 place-items-center rounded-full bg-neutral-100 text-[9px] font-medium text-[#353241]">
    {name[0]}
  </span>
);

const Label = ({ children, count, right }) => (
  <div className="mb-2 flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
    <span className="flex items-center gap-1.5 text-[8px] font-medium tracking-[0.12em] text-neutral-500">
      {children}
      <span className="rounded bg-neutral-100 px-1.5 py-px text-[8px] font-semibold tracking-normal text-[#353241]">
        {count}
      </span>
    </span>
    {right}
  </div>
);

const outline =
  "h-7 rounded-lg border border-[#E2E0E6] bg-white px-3 text-[10px] font-semibold text-[#353241]";

export default function BookingsHome({ user = {}, phase = "idle", onManage, onJoin }) {
  const [requests, setRequests] = useState(REQUESTS);
  const [upcoming, setUpcoming] = useState(UPCOMING);
  const [panel, setPanel] = useState(null); // View details -> side panel
  const [declining, setDeclining] = useState(null); // Decline -> explanation modal
  const [menu, setMenu] = useState(null);
  const [cancelAll, setCancelAll] = useState(false);
  const [declined, setDeclined] = useState(false);
  const [toast, setToast] = useState(null); // { msg, undo }
  const timer = useRef(null);

  const flash = (msg, undo) => {
    clearTimeout(timer.current);
    setToast({ msg, undo });
    timer.current = setTimeout(() => setToast(null), 5000);
  };
  const first = (x) => x.name.split(" ")[0];
  const dropRequest = (id) => setRequests((l) => l.filter((x) => x.id !== id));

  const accept = (r) => {
    dropRequest(r.id);
    setUpcoming((l) => [
      ...l,
      {
        id: r.id + 100, name: r.name, type: r.type, mins: r.mins, price: r.price, offset: 3,
        dow: r.date.slice(0, 3).toUpperCase(), day: Number(r.date.split(" ").pop()),
        time: r.start, range: r.range,
      },
    ]);
    setPanel(null);
    flash(`Request accepted · ${r.name} is booked`);
  };

  const confirmDecline = (r) => {
    dropRequest(r.id);
    setDeclined(true);
    setDeclining(null);
    setPanel(null);
    flash(`Request declined · ${first(r)} is refunded ${inr(r.price)}`, () => {
      setRequests((l) => [...l, r].sort((a, b) => a.id - b.id));
      setDeclined(false);
      setToast(null);
    });
  };

  const cancelCall = (c) => {
    setUpcoming((l) => l.filter((x) => x.id !== c.id));
    setMenu(null);
    flash(`Call cancelled · ${first(c)} is refunded ${inr(c.price)}`);
  };

  const cancelAllCalls = () => {
    setUpcoming([]);
    setCancelAll(false);
    flash("All upcoming calls cancelled · Everyone is refunded");
  };

  const list = requests;
  const next = upcoming[0];
  const p = next?.soon ? phase : "idle"; // idle | window | live
  const live = p === "live";

  return (
    <div className="w-full text-[#353241]">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="font-geist text-lg font-semibold leading-none text-[#18171D]">Bookings</h1>
          <p className="mt-1.5 text-[11px] text-neutral-500">
            Manage 1:1 call requests from fans and brands, and your upcoming calls.
          </p>
        </div>
        <button
          onClick={onManage}
          className="inline-flex h-8 w-full items-center justify-center gap-1.5 rounded-lg border border-[#E2E0E6] bg-white px-3 text-[10px] font-semibold sm:w-auto"
        >
          <Icon name="calendar" size={12} /> Manage availability & Pricing
        </button>
      </div>

      {/* Stats */}
      <div className="mt-5 grid grid-cols-2 gap-2.5 sm:gap-3 lg:grid-cols-4">
        {STATS.map(([label, value], i) => (
          <div key={label} className="rounded-xl border border-[#E2E0E6] bg-white p-2.5">
            <div className="rounded-lg bg-[#F4F4F6] px-3 py-2">
              <p className="flex items-center gap-1.5 text-[10px] text-neutral-500">
                <Icon name={STAT_ICONS[i]} size={12} className="text-violet-500" /> {label}
              </p>
              <p className="mt-0.5 pl-[18px] text-xs font-semibold text-[#18171D]">{value}</p>
            </div>
            <p className="mt-3 flex items-center gap-1.5 px-1 pb-0.5 text-[10px] text-neutral-400">
              <Icon name="trend" size={12} className="text-emerald-600" />
              <span className="font-semibold text-emerald-600">+12</span> from last week
            </p>
          </div>
        ))}
      </div>
      <div className="mt-5 border-t border-[#E9E9EE]" />

      <div className="mt-4 grid items-start gap-4 lg:grid-cols-[2.2fr_1fr]">
        {/* Left column */}
        <div>
          <div className="mb-3 flex justify-end">
            <button className="inline-flex items-center gap-0.5 text-[10px] font-medium text-neutral-600">
              Past calls <Icon name="chevronRight" size={12} />
            </button>
          </div>

          <Label
            count={list.length}
            right={
              <span className="text-[8px] text-neutral-400">
                Unanswered requests expire after 48h, or 2h before the call
              </span>
            }
          >
            NEEDS YOUR RESPONSE
          </Label>

          {list.length === 0 && (
            <p className="rounded-xl border border-[#E2E0E6] px-5 py-6 text-center text-[10px] text-neutral-400">
              No pending requests
            </p>
          )}
          <div className="flex flex-col gap-3">
            {list.map((r) => (
              <div
                key={r.id}
                className={`rounded-xl border bg-white p-3 sm:p-3.5 ${
                  panel?.id === r.id ? "border-[#18171D]" : "border-[#E2E0E6]"
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <Dot name={r.name} />
                      <span className="text-[11px] font-semibold text-[#18171D]">{r.name}</span>
                      <span className="ml-0.5 inline-flex items-center gap-1 text-[8px] font-semibold text-neutral-700">
                        <Icon name={typeIcon(r.type)} size={10} /> {r.type} · {r.mins} min
                      </span>
                    </div>
                    <p className="mt-1 pl-[22px] text-[9px] leading-snug text-neutral-500">{r.handle} · {r.note}</p>
                  </div>
                  <div className="flex flex-col items-end gap-1.5">
                    <span className="text-xs font-semibold text-[#18171D]">{inr(r.price)}</span>
                    <span className="inline-flex items-center gap-1 rounded-full border border-[#F7DDBB] bg-[#FFF1E0] px-2 py-0.5 text-[8px] text-[#D9822B]">
                      <Icon name="clock" size={9} /> {r.respond}
                    </span>
                  </div>
                </div>

                <p className="mt-2.5 flex items-center gap-1.5 text-[9px] text-neutral-700">
                  <Icon name="calendar" size={11} className="text-neutral-400" /> {whenOf(r)}
                </p>
                {r.clash && (
                  <p className="mt-2 flex items-center gap-1.5 text-[8px] text-neutral-500">
                    <Icon name="clock" size={10} className="text-neutral-400" />
                    1 other request for this time · the first one you accept gets the slot
                  </p>
                )}

                {declined && r.quote && (
                  <p className="mt-2 text-[9px] text-neutral-600">“{r.quote}”</p>
                )}

                <div className="mt-3 flex items-center justify-between">
                  <button
                    onClick={() => setPanel(r)}
                    className="inline-flex items-center gap-0.5 text-[9px] font-medium text-neutral-600"
                  >
                    View details <Icon name="chevronRight" size={11} />
                  </button>
                  <div className="flex gap-2">
                    <button onClick={() => setDeclining(r)} className={outline}>Decline</button>
                    <button
                      onClick={() => accept(r)}
                      className="inline-flex h-7 items-center gap-1 rounded-lg bg-[#18171D] px-3 text-[10px] font-semibold text-white"
                    >
                      {declined && <Icon name="check" size={11} />} Accept
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Upcoming */}
          <div className="mt-5">
            <Label count={upcoming.length}>UPCOMING</Label>
            <section className="rounded-xl border border-[#E2E0E6] bg-white">
              {upcoming.length === 0 && (
                <p className="px-5 py-6 text-center text-[10px] text-neutral-400">No upcoming calls</p>
              )}
              {upcoming.map((c) => {
                const cp = c.soon ? phase : "idle";
                const today = c.dow === "TODAY";
                return (
                  <div key={c.id} className="flex flex-wrap items-center gap-x-3 gap-y-2 border-b border-[#EFEFF2] px-3 py-3 last:border-b-0 sm:px-3.5">
                    <div
                      className={`w-10 shrink-0 rounded-lg py-1.5 text-center leading-tight ${
                        today ? "bg-[#18171D] text-white" : "border border-[#E9E9EE] bg-[#F4F4F6]"
                      }`}
                    >
                      <p className={`text-[7px] font-medium ${today ? "text-neutral-300" : "text-neutral-500"}`}>{c.dow}</p>
                      <p className="text-sm font-semibold">{c.day}</p>
                    </div>
                    <span className="hidden sm:contents"><Dot name={c.name} /></span>
                    <div className="min-w-[130px] flex-1">
                      <p className="text-[10px] font-semibold text-[#18171D]">{c.name}</p>
                      <p className="mt-0.5 flex items-start gap-1.5 text-[9px] leading-snug text-neutral-500">
                        <span className="mt-px shrink-0"><Icon name={typeIcon(c.type)} size={10} /></span> {lineOf(c)}
                      </p>
                    </div>

                    <div className="ml-auto flex items-center gap-2">

                    {c.soon && cp === "idle" && (
                      <span className="inline-flex items-center gap-1.5 text-[10px] font-medium">
                        <Icon name="clock" size={12} /> Starts in 2h 15m
                      </span>
                    )}
                    {c.soon && cp !== "idle" && (
                      <>
                        <span
                          className={`inline-flex items-center gap-1 rounded-full border px-2 py-1 text-[9px] font-medium ${
                            cp === "live"
                              ? "border-[#F5C6C6] bg-[#FDECEC] text-[#D94848]"
                              : "border-emerald-200 bg-emerald-50 text-emerald-700"
                          }`}
                        >
                          {cp === "live" ? (
                            <i className="size-1.5 rounded-full bg-[#D94848]" />
                          ) : (
                            <Icon name="clock" size={10} />
                          )}
                          {cp === "live" ? "Live" : "Starts in 8 min"}
                        </span>
                        <button
                          onClick={() => onJoin(c)}
                          className={`inline-flex h-7 items-center gap-1.5 rounded-lg px-3 text-[10px] font-semibold text-white ${
                            cp === "live" ? "bg-[#D94848]" : "bg-[#18171D]"
                          }`}
                        >
                          <Icon name="video" size={12} /> {cp === "live" ? "Join now" : "Join"}
                        </button>
                      </>
                    )}
                    {!c.soon && <button className={outline}>Details</button>}

                    <div className="relative">
                      <button
                        aria-label="More"
                        onClick={() => setMenu(menu === c.id ? null : c.id)}
                        className="grid size-7 place-items-center rounded-lg text-neutral-500 hover:bg-neutral-100"
                      >
                        <Icon name="more" size={16} />
                      </button>
                      {menu === c.id && (
                        <>
                          <div className="fixed inset-0 z-10" onClick={() => setMenu(null)} />
                          <div className="absolute right-0 top-8 z-20 w-40 rounded-lg border border-[#E2E0E6] bg-white py-1 text-left shadow-lg">
                            <button
                              onClick={() => setMenu(null)}
                              className="block w-full px-3 py-2 text-left text-xs hover:bg-neutral-50"
                            >
                              Reschedule
                            </button>
                            <button
                              onClick={() => cancelCall(c)}
                              className="block w-full px-3 py-2 text-left text-xs text-[#D94848] hover:bg-neutral-50"
                            >
                              Cancel call
                            </button>
                          </div>
                        </>
                      )}
                    </div>
                    </div>
                  </div>
                );
              })}
            </section>
          </div>

          {upcoming.length > 0 && (
            <div className="mt-6 text-center">
              <button
                onClick={() => setCancelAll(true)}
                className="h-7 rounded-lg bg-[#E5484D] px-5 text-[9px] font-semibold text-white"
              >
                Cancel all upcoming calls
              </button>
            </div>
          )}
        </div>

        {/* Right column */}
        <div className="order-first flex flex-col gap-3 lg:order-none">
          {declined && (
            <>
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-xl border border-[#E2E0E6] bg-white p-3">
                  <p className="flex items-start gap-1.5 text-[9px] leading-tight text-neutral-500">
                    <Icon name="message" size={11} /> Needs your response
                  </p>
                  <p className="mt-1 text-lg font-semibold text-[#18171D]">03</p>
                  <p className="mt-1 text-[9px] text-neutral-400">2 from fans · 2 from brands</p>
                </div>
                <div className="rounded-xl border border-[#E2E0E6] bg-white p-3">
                  <p className="flex items-start gap-1.5 text-[9px] leading-tight text-neutral-500">
                    <Icon name="calendar" size={11} /> Upcoming this week
                  </p>
                  <p className="mt-1 text-lg font-semibold text-[#18171D]">05</p>
                  <p className="mt-1 text-[9px] text-neutral-400">Next: Today, 4:00 PM</p>
                </div>
              </div>
              <div className="rounded-xl border border-[#E2E0E6] bg-white p-3.5">
                <p className="flex items-start gap-1.5 text-[9px] leading-tight text-neutral-500">
                  <Icon name="wallet" size={11} /> Earned from calls · Oct
                </p>
                <p className="mt-2 text-xl font-semibold text-[#18171D]">₹24,300</p>
                <p className="mt-1 text-[9px] text-neutral-400">+18% vs September</p>
              </div>
            </>
          )}

          {next && (
            <aside className="rounded-xl bg-[#18171D] p-3.5 text-white">
              <div className="flex items-center justify-between text-[8px]">
                <span className="rounded bg-white/10 px-1.5 py-0.5">Next call</span>
                <span className={`font-medium ${live ? "text-red-300" : "text-white"}`}>
                  {live ? "Started 2 min ago" : p === "window" ? "in 8 min" : next.soon ? "in 2h 15m" : `in ${next.offset} days`}
                </span>
              </div>
              <div className="mt-3.5 flex items-center gap-2.5">
                <span className="grid size-6 place-items-center rounded-full bg-white/10 text-[10px] font-medium">
                  {next.name[0]}
                </span>
                <div>
                  <p className="text-[10px] font-semibold">{next.name}</p>
                  <p className="text-[8px] text-neutral-400">
                    {next.dow === "TODAY" ? "Today" : `${next.dow} ${next.day}`} · {next.time} · {next.type} · {next.mins} min
                  </p>
                </div>
              </div>
              {p === "idle" ? (
                <div className="mt-3.5 rounded-lg bg-white/10 py-2 text-center text-[10px] font-medium text-neutral-300">
                  Opens at 3:50 PM
                </div>
              ) : (
                <button
                  onClick={() => onJoin(next)}
                  className={`mt-3.5 h-7 w-full rounded-lg text-[10px] font-semibold ${
                    live ? "bg-[#D94848] text-white" : "bg-white text-[#18171D]"
                  }`}
                >
                  {live ? "Join now" : "Join call"}
                </button>
              )}
              <p className="mt-2.5 text-[8px] leading-relaxed text-neutral-500">
                {live
                  ? `${first(next)} is waiting for you.`
                  : p === "window"
                    ? `Check your camera and mic in the lobby before ${first(next)} joins.`
                    : "You can join 10 minutes before the call."}
              </p>
            </aside>
          )}

          <div className="flex items-center gap-2.5 rounded-xl border border-[#E2E0E6] bg-white p-2.5">
            <Icon name="sparkle" size={13} className="text-neutral-500" />
            <p className="flex-1 text-[9px] leading-snug text-neutral-600">
              Your AI agent spoke with 2 brands — Zomato and Lenskart
            </p>
            <button className="inline-flex items-center gap-0.5 whitespace-nowrap text-[9px] font-semibold text-[#18171D]">
              View all <Icon name="chevronRight" size={11} />
            </button>
          </div>

        </div>
      </div>

      {panel && (
        <RequestPanel r={panel} onClose={() => setPanel(null)} onDecline={(r) => setDeclining(r)} onAccept={accept} />
      )}
      {declining && (
        <DeclineModal r={declining} onClose={() => setDeclining(null)} onConfirm={confirmDecline} />
      )}

      {cancelAll && (
        <Modal open onClose={() => setCancelAll(false)} width={380}>
          <h2 className="text-base font-semibold text-[#18171D]">Cancel all upcoming calls?</h2>
          <p className="mt-1.5 text-xs text-neutral-500">
            {upcoming.length} {upcoming.length === 1 ? "call" : "calls"} will be cancelled and everyone is refunded
            automatically. This can't be undone.
          </p>
          <div className="mt-5 flex gap-3">
            <button
              onClick={() => setCancelAll(false)}
              className="h-9 w-full rounded-lg border border-[#E2E0E6] bg-white text-sm font-semibold"
            >
              Keep calls
            </button>
            <button
              onClick={cancelAllCalls}
              className="h-9 w-full rounded-lg bg-[#E5484D] text-sm font-semibold text-white"
            >
              Cancel all calls
            </button>
          </div>
        </Modal>
      )}

      {toast && (
        <div className="fixed bottom-4 left-1/2 z-1500 flex w-max max-w-[calc(100vw-2rem)] -translate-x-1/2 items-center gap-2 rounded-lg bg-[#16A34A] px-3 py-2 text-[10px] font-medium text-white shadow-lg">
          <Icon name="check" size={12} /> {toast.msg}
          {toast.undo && (
            <button onClick={toast.undo} className="ml-1 font-bold underline">
              Undo
            </button>
          )}
        </div>
      )}
    </div>
  );
}
