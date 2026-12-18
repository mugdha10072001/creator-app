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
  <span className="grid size-5 shrink-0 place-items-center rounded-full bg-neutral-100 text-xs font-medium text-[#353241]">
    {name[0]}
  </span>
);

const Label = ({ children, count, right }) => (
  <div className="mb-2 flex items-center justify-between">
    <span className="flex items-center gap-2 text-xs tracking-wide text-neutral-500">
      {children}
      <span className="rounded bg-neutral-100 px-1.5 text-xs font-medium text-[#353241]">{count}</span>
    </span>
    {right}
  </div>
);

const outline =
  "h-8 rounded-lg border border-[#E2E0E6] bg-white px-4 text-xs font-semibold text-[#353241]";

export default function BookingsHome({ user = {}, phase = "idle", onManage, onJoin }) {
  const [tab, setTab] = useState("fans"); // fans | brands
  const [requests, setRequests] = useState(REQUESTS);
  const [upcoming, setUpcoming] = useState(UPCOMING);
  const [panel, setPanel] = useState(null); // View details -> side panel
  const [declining, setDeclining] = useState(null); // Decline -> explanation modal
  const [menu, setMenu] = useState(null);
  const [cancelAll, setCancelAll] = useState(false);
  const [declined, setDeclined] = useState(false);
  const [copied, setCopied] = useState(false);
  const [toast, setToast] = useState(null); // { msg, undo }
  const timer = useRef(null);

  const handle = user.username || "aisha";
  const link = `creator.link/${handle}`;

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

  const copyLink = () => {
    navigator.clipboard?.writeText(`https://${link}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  const list = requests.filter((r) => r.audience === (tab === "fans" ? "fan" : "brand"));
  const next = upcoming[0];
  const p = next?.soon ? phase : "idle"; // idle | window | live
  const live = p === "live";

  return (
    <div className="mx-auto max-w-5xl text-[#353241]">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="font-geist text-[28px] font-semibold leading-none text-[#18171D]">Bookings</h1>
          <p className="mt-2 text-xs text-neutral-500">
            Manage 1:1 call requests from fans and brands, and your upcoming calls.
          </p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={onManage}
            className="inline-flex h-9 items-center gap-2 rounded-lg border border-[#E2E0E6] bg-white px-3 text-xs font-semibold"
          >
            <Icon name="sliders" size={14} /> Manage availability & Pricing
          </button>
          <button
            onClick={() => flash("Scheduling a brand call isn't set up in this demo")}
            className="inline-flex h-9 items-center gap-2 rounded-lg bg-[#18171D] px-3 text-xs font-semibold text-white"
          >
            <Icon name="radio" size={14} /> Schedule a brand call
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="mt-5 grid grid-cols-2 gap-3 md:grid-cols-4">
        {STATS.map(([label, value], i) => (
          <div key={label} className="rounded-xl border border-[#E2E0E6] bg-white p-3">
            <div className="rounded-lg bg-[#F4F4F6] px-3 py-2.5">
              <p className="flex items-center gap-1.5 text-xs text-neutral-500">
                <Icon name={STAT_ICONS[i]} size={13} className="text-violet-500" /> {label}
              </p>
              <p className="mt-1 text-sm font-semibold text-[#18171D]">{value}</p>
            </div>
            <p className="mt-4 flex items-center gap-1.5 px-1 text-xs text-neutral-400">
              <Icon name="trend" size={13} className="text-emerald-600" />
              <span className="font-semibold text-emerald-600">+12</span> from last week
            </p>
          </div>
        ))}
      </div>

      {/* Brands / Fans tabs + Past calls */}
      <div className="mt-6 flex items-center justify-between">
        <div className="inline-flex rounded-lg border border-[#E2E0E6] bg-white p-0.5">
          {[["brands", "Brands"], ["fans", "Fans"]].map(([k, l]) => (
            <button
              key={k}
              onClick={() => setTab(k)}
              className={`h-7 rounded-md px-3 text-xs font-semibold ${
                tab === k ? "bg-[#18171D] text-white" : "text-neutral-600"
              }`}
            >
              {l}
            </button>
          ))}
        </div>
        <button className="inline-flex items-center gap-0.5 text-xs font-medium text-neutral-600">
          Past calls <Icon name="chevronRight" size={13} />
        </button>
      </div>

      <div className="mt-4 grid items-start gap-5 lg:grid-cols-[1fr_300px]">
        {/* Left column */}
        <div>
          <Label
            count={list.length}
            right={
              <span className="text-xs text-neutral-400">
                Unanswered requests expire after 48h, or 2h before the call
              </span>
            }
          >
            NEEDS YOUR RESPONSE
          </Label>

          {list.length === 0 && (
            <p className="rounded-xl border border-[#E2E0E6] px-5 py-6 text-center text-xs text-neutral-400">
              No pending requests
            </p>
          )}
          <div className="flex flex-col gap-3">
            {list.map((r) => (
              <div
                key={r.id}
                className={`rounded-xl border bg-white p-4 ${
                  panel?.id === r.id ? "border-[#18171D]" : "border-[#E2E0E6]"
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <Dot name={r.name} />
                      <span className="text-sm font-semibold text-[#18171D]">{r.name}</span>
                      <span className="inline-flex items-center gap-1 text-xs text-neutral-500">
                        <Icon name={typeIcon(r.type)} size={12} /> {r.type} · {r.mins} min
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-neutral-500">{r.handle} · {r.note}</p>
                  </div>
                  <div className="flex flex-col items-end gap-1.5">
                    <span className="text-sm font-semibold text-[#18171D]">{inr(r.price)}</span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#FFF1E0] px-2 py-0.5 text-xs text-[#D9822B]">
                      <Icon name="clock" size={11} /> {r.respond}
                    </span>
                  </div>
                </div>

                <p className="mt-3 flex items-center gap-1.5 text-xs">
                  <Icon name="calendar" size={13} className="text-neutral-400" /> {whenOf(r)}
                </p>
                {r.clash && (
                  <p className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-neutral-100 px-2.5 py-1 text-xs text-neutral-500">
                    <Icon name="clock" size={11} />
                    1 other request for this time · the first one you accept gets the slot
                  </p>
                )}
                <p className="mt-2 text-xs text-neutral-500">“{r.quote}”</p>

                <div className="mt-3 flex items-center justify-between">
                  <button
                    onClick={() => setPanel(r)}
                    className="inline-flex items-center gap-0.5 text-xs font-medium text-neutral-500"
                  >
                    View details <Icon name="chevronRight" size={13} />
                  </button>
                  <div className="flex gap-2">
                    <button onClick={() => setDeclining(r)} className={outline}>Decline</button>
                    <button
                      onClick={() => accept(r)}
                      className="inline-flex h-8 items-center gap-1 rounded-lg bg-[#18171D] px-4 text-xs font-semibold text-white"
                    >
                      {declined && <Icon name="check" size={12} />} Accept
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Upcoming */}
          <div className="mt-6">
            <Label count={upcoming.length}>UPCOMING</Label>
            <section className="rounded-xl border border-[#E2E0E6] bg-white">
              {upcoming.length === 0 && (
                <p className="px-5 py-6 text-center text-xs text-neutral-400">No upcoming calls</p>
              )}
              {upcoming.map((c) => {
                const cp = c.soon ? phase : "idle";
                const today = c.dow === "TODAY";
                return (
                  <div key={c.id} className="flex items-center gap-3 border-b border-[#EFEFF2] px-4 py-3.5 last:border-b-0">
                    <div
                      className={`w-11 shrink-0 rounded-lg py-1 text-center leading-tight ${
                        today ? "bg-[#18171D] text-white" : "border border-[#E9E9EE] bg-[#F4F4F6]"
                      }`}
                    >
                      <p className={`text-xs ${today ? "text-neutral-300" : "text-neutral-500"}`}>{c.dow}</p>
                      <p className="text-base font-semibold">{c.day}</p>
                    </div>
                    <Dot name={c.name} />
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-semibold text-[#18171D]">{c.name}</p>
                      <p className="mt-0.5 flex items-center gap-1.5 truncate text-xs text-neutral-500">
                        <Icon name={typeIcon(c.type)} size={12} /> {lineOf(c)}
                      </p>
                    </div>

                    {c.soon && cp === "idle" && (
                      <span className="inline-flex items-center gap-1.5 text-xs font-medium">
                        <Icon name="clock" size={13} /> Starts in 2h 15m
                      </span>
                    )}
                    {c.soon && cp !== "idle" && (
                      <>
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ${
                            cp === "live" ? "bg-[#FDECEC] text-[#D94848]" : "bg-emerald-50 text-emerald-700"
                          }`}
                        >
                          {cp === "live" && <i className="size-1.5 rounded-full bg-[#D94848]" />}
                          {cp === "live" ? "Live" : "Starts in 9 min"}
                        </span>
                        <button
                          onClick={() => onJoin(c)}
                          className={`inline-flex h-8 items-center gap-1.5 rounded-lg px-4 text-xs font-semibold text-white ${
                            cp === "live" ? "bg-[#D94848]" : "bg-[#18171D]"
                          }`}
                        >
                          <Icon name="video" size={14} /> {cp === "live" ? "Join now" : "Join"}
                        </button>
                      </>
                    )}
                    {!c.soon && <button className={outline}>Details</button>}

                    <div className="relative">
                      <button
                        aria-label="More"
                        onClick={() => setMenu(menu === c.id ? null : c.id)}
                        className="grid size-8 place-items-center rounded-lg text-neutral-500 hover:bg-neutral-100"
                      >
                        <Icon name="more" size={18} />
                      </button>
                      {menu === c.id && (
                        <>
                          <div className="fixed inset-0 z-10" onClick={() => setMenu(null)} />
                          <div className="absolute right-0 top-9 z-20 w-40 rounded-lg border border-[#E2E0E6] bg-white py-1 text-left shadow-lg">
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
                );
              })}
            </section>
          </div>

          {upcoming.length > 0 && (
            <div className="mt-8 text-center">
              <button
                onClick={() => setCancelAll(true)}
                className="h-9 rounded-lg bg-[#E5484D] px-4 text-xs font-semibold text-white"
              >
                Cancel all upcoming calls
              </button>
            </div>
          )}
        </div>

        {/* Right column */}
        <div className="flex flex-col gap-3">
          {declined && (
            <>
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-xl border border-[#E2E0E6] bg-white p-3">
                  <p className="flex items-center gap-1.5 text-xs text-neutral-500">
                    <Icon name="message" size={12} /> Needs your response
                  </p>
                  <p className="mt-1 text-xl font-semibold text-[#18171D]">03</p>
                  <p className="mt-1 text-xs text-neutral-400">2 from fans · 2 from brands</p>
                </div>
                <div className="rounded-xl border border-[#E2E0E6] bg-white p-3">
                  <p className="flex items-center gap-1.5 text-xs text-neutral-500">
                    <Icon name="calendar" size={12} /> Upcoming this week
                  </p>
                  <p className="mt-1 text-xl font-semibold text-[#18171D]">05</p>
                  <p className="mt-1 text-xs text-neutral-400">Next: Today, 4:00 PM</p>
                </div>
              </div>
              <div className="rounded-xl border border-[#E2E0E6] bg-white p-4">
                <p className="flex items-center gap-1.5 text-xs text-neutral-500">
                  <Icon name="wallet" size={12} /> Earned from calls · Oct
                </p>
                <p className="mt-2 text-2xl font-semibold text-[#18171D]">₹24,300</p>
                <p className="mt-1 text-xs text-neutral-400">+18% vs September</p>
              </div>
            </>
          )}

          {next && (
            <aside className="rounded-xl bg-[#18171D] p-4 text-white">
              <div className="flex items-center justify-between text-xs">
                <span className="rounded bg-white/10 px-2 py-0.5">Next call</span>
                <span className={live ? "text-red-300" : "text-neutral-300"}>
                  {live ? "Started 2 min ago" : p === "window" ? "in 9 min" : next.soon ? "in 2h 15m" : `in ${next.offset} days`}
                </span>
              </div>
              <div className="mt-4 flex items-center gap-3">
                <span className="grid size-8 place-items-center rounded-full bg-white/10 text-sm font-medium">
                  {next.name[0]}
                </span>
                <div>
                  <p className="text-sm font-semibold">{next.name}</p>
                  <p className="text-xs text-neutral-400">
                    {next.dow === "TODAY" ? "Today" : `${next.dow} ${next.day}`} · {next.time} · {next.type} · {next.mins} min
                  </p>
                </div>
              </div>
              {p === "idle" ? (
                <div className="mt-4 rounded-lg bg-white/10 py-2.5 text-center text-xs font-medium text-neutral-300">
                  Opens at 3:50 PM
                </div>
              ) : (
                <button
                  onClick={() => onJoin(next)}
                  className={`mt-4 h-9 w-full rounded-lg text-sm font-semibold ${
                    live ? "bg-[#D94848] text-white" : "bg-white text-[#18171D]"
                  }`}
                >
                  {live ? "Join now" : "Join call"}
                </button>
              )}
              <p className="mt-3 text-xs text-neutral-500">
                {live ? `${first(next)} is waiting for you.` : "You can join 10 minutes before the call."}
              </p>
            </aside>
          )}

          <div className="flex items-center gap-3 rounded-xl border border-[#E2E0E6] bg-white p-3">
            <Icon name="sparkle" size={15} className="text-neutral-500" />
            <p className="flex-1 text-xs text-neutral-600">
              Your AI agent spoke with 2 brands — Zomato and Lenskart
            </p>
            <button className="inline-flex items-center gap-0.5 text-xs font-semibold text-[#18171D]">
              View all <Icon name="chevronRight" size={13} />
            </button>
          </div>

          {/* Your booking link */}
          <div className="rounded-xl border border-[#E2E0E6] bg-white p-4">
            <p className="text-sm font-semibold text-[#18171D]">Your booking link</p>
            <p className="mt-1.5 text-xs leading-relaxed text-neutral-500">
              One link for everyone — bio, stories, emails, media kit. Fans and brands book from the same hours and
              tell us who they are when booking.
            </p>
            <div className="mt-3 flex items-center gap-2 rounded-lg border border-[#E2E0E6] bg-neutral-50 py-1.5 pl-3 pr-1.5">
              <Icon name="link" size={13} className="text-neutral-400" />
              <span className="min-w-0 flex-1 truncate text-xs font-medium">{link}</span>
              <button
                onClick={copyLink}
                className="h-7 rounded-md border border-[#E2E0E6] bg-white px-3 text-xs font-semibold"
              >
                {copied ? "Copied" : "Copy"}
              </button>
            </div>
            <a
              href={`https://${link}`}
              target="_blank"
              rel="noreferrer"
              className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-neutral-500"
            >
              <Icon name="arrowUpRight" size={12} /> Preview booking page
            </a>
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
        <div className="fixed bottom-6 left-1/2 z-[1500] flex -translate-x-1/2 items-center gap-2 rounded-lg bg-[#16A34A] px-4 py-2.5 text-xs font-medium text-white shadow-lg">
          <Icon name="check" size={13} /> {toast.msg}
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