import { useState, useRef } from "react";
import TuneOutlined from "@mui/icons-material/TuneOutlined";
import VideocamOutlined from "@mui/icons-material/VideocamOutlined";
import CallOutlined from "@mui/icons-material/CallOutlined";
import LiveTvOutlined from "@mui/icons-material/LiveTvOutlined";
import EventAvailableOutlined from "@mui/icons-material/EventAvailableOutlined";
import CalendarMonthOutlined from "@mui/icons-material/CalendarMonthOutlined";
import AccessTimeOutlined from "@mui/icons-material/AccessTimeOutlined";
import AutoAwesomeOutlined from "@mui/icons-material/AutoAwesomeOutlined";
import ChevronRight from "@mui/icons-material/ChevronRight";
import MoreHoriz from "@mui/icons-material/MoreHoriz";
import TrendingUp from "@mui/icons-material/TrendingUp";
import Check from "@mui/icons-material/Check";
import Modal from "../../components/Modal.jsx";
import RequestPanel from "./RequestPanel.jsx";
import DeclineModal from "./DeclineModal.jsx";
import { STATS, REQUESTS, UPCOMING, inr, whenOf } from "../../utils/calls.js";

const STAT_ICONS = [LiveTvOutlined, VideocamOutlined, CallOutlined, EventAvailableOutlined];
const lineOf = (c) => `${c.range} · ${c.type} · ${c.mins} min · ${inr(c.price)}`;

const TypeIcon = ({ type }) =>
  type === "Video" ? <VideocamOutlined sx={{ fontSize: 13 }} /> : <CallOutlined sx={{ fontSize: 13 }} />;

const Dot = ({ name, dark }) => (
  <span
    className={`grid size-5 shrink-0 place-items-center rounded-full text-xs font-semibold ${
      dark ? "bg-white/10 text-white" : "bg-neutral-100 text-neutral-600"
    }`}
  >
    {name[0]}
  </span>
);

const Label = ({ children, count, right }) => (
  <div className="mb-2 flex items-center justify-between">
    <span className="flex items-center gap-2 text-xs tracking-widest text-neutral-400">
      {children}
      {count !== undefined && (
        <span className="rounded bg-neutral-100 px-1.5 text-xs text-neutral-600">{count}</span>
      )}
    </span>
    {right}
  </div>
);

export default function BookingsHome({ phase = "idle", onManage, onJoin }) {
  const [tab, setTab] = useState("fans"); // fans | brands
  const [requests, setRequests] = useState(REQUESTS);
  const [upcoming, setUpcoming] = useState(UPCOMING);
  const [panel, setPanel] = useState(null);
  const [declining, setDeclining] = useState(null);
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

  const list = requests.filter((r) => r.audience === (tab === "fans" ? "fan" : "brand"));
  const fans = requests.filter((r) => r.audience === "fan").length;
  const brands = requests.filter((r) => r.audience === "brand").length;

  const next = upcoming[0];
  const p = next?.soon ? phase : "idle"; // idle | window | live
  const live = p === "live";

  return (
    <div className="mx-auto max-w-5xl">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="font-geist text-[28px] font-semibold leading-none text-[#18171D]">Bookings</h1>
          <p className="mt-2 text-xs text-neutral-500">
            Manage 1:1 call requests from fans and brands, and your upcoming calls.
          </p>
        </div>
        <button
          onClick={onManage}
          className="inline-flex h-9 items-center gap-2 rounded-lg border border-[#E2E0E6] bg-white px-3 text-xs font-semibold text-neutral-800"
        >
          <TuneOutlined sx={{ fontSize: 14 }} /> Manage availability & Pricing
        </button>
      </div>

      {/* Stats */}
      <div className="mt-5 grid grid-cols-2 gap-3 md:grid-cols-4">
        {STATS.map(([label, value], i) => {
          const Icon = STAT_ICONS[i];
          return (
            <div key={label} className="rounded-xl border border-neutral-200 bg-white p-3">
              <div className="rounded-lg bg-neutral-100 px-3 py-2.5">
                <p className="flex items-center gap-1.5 text-xs text-neutral-500">
                  <Icon sx={{ fontSize: 14 }} className="text-violet-500" /> {label}
                </p>
                <p className="mt-1 text-sm font-semibold text-slate-800">{value}</p>
              </div>
              <p className="mt-3 flex items-center gap-1 px-1 text-xs text-neutral-400">
                <TrendingUp sx={{ fontSize: 13 }} className="text-emerald-600" />
                <span className="font-semibold text-emerald-600">+12</span> from last week
              </p>
            </div>
          );
        })}
      </div>

      {/* Tabs + Past calls */}
      <div className="mt-5 flex items-center justify-between">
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
        <button className="inline-flex items-center text-xs font-medium text-neutral-600">
          Past calls <ChevronRight sx={{ fontSize: 14 }} />
        </button>
      </div>

      <div className="mt-4 grid items-start gap-5 lg:grid-cols-[1fr_300px]">
        <div>
          {/* Needs your response */}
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
            <p className="rounded-xl border border-neutral-200 px-5 py-6 text-center text-xs text-neutral-400">
              No pending requests
            </p>
          )}
          <div className="flex flex-col gap-3">
            {list.map((r) => (
              <div
                key={r.id}
                className={`rounded-xl border bg-white p-4 ${
                  panel?.id === r.id ? "border-neutral-900" : "border-neutral-200"
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="flex flex-wrap items-center gap-2 text-sm font-semibold text-slate-800">
                      <Dot name={r.name} /> {r.name}
                      <span className="inline-flex items-center gap-1 text-xs font-normal text-neutral-500">
                        <TypeIcon type={r.type} /> {r.type} · {r.mins} min
                      </span>
                    </p>
                    <p className="mt-1 text-xs text-neutral-500">{r.handle} · {r.note}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-semibold text-slate-800">{inr(r.price)}</p>
                    <span className="mt-1 inline-flex items-center gap-1 rounded-full bg-orange-50 px-2 py-0.5 text-xs text-orange-600">
                      <AccessTimeOutlined sx={{ fontSize: 12 }} /> {r.respond}
                    </span>
                  </div>
                </div>

                <p className="mt-3 flex items-center gap-1.5 text-xs text-neutral-700">
                  <CalendarMonthOutlined sx={{ fontSize: 13 }} className="text-neutral-400" /> {whenOf(r)}
                </p>
                {r.clash && (
                  <p className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-neutral-50 px-2.5 py-1 text-xs text-neutral-500">
                    <AccessTimeOutlined sx={{ fontSize: 12 }} />
                    1 other request for this time · the first one you accept gets the slot
                  </p>
                )}
                <p className="mt-2 text-xs italic text-neutral-500">“{r.quote}”</p>

                <div className="mt-3 flex items-center justify-between">
                  <button
                    onClick={() => setPanel(r)}
                    className="inline-flex items-center text-xs font-medium text-neutral-500"
                  >
                    View details <ChevronRight sx={{ fontSize: 14 }} />
                  </button>
                  <div className="flex gap-2">
                    <button
                      onClick={() => setDeclining(r)}
                      className="h-8 rounded-lg border border-[#E2E0E6] px-3 text-xs font-semibold text-neutral-800"
                    >
                      Decline
                    </button>
                    <button
                      onClick={() => accept(r)}
                      className="h-8 rounded-lg bg-[#18171D] px-3 text-xs font-semibold text-white"
                    >
                      Accept
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Upcoming */}
          <div className="mt-6">
            <Label count={upcoming.length}>UPCOMING</Label>
            <section className="rounded-xl border border-neutral-200 bg-white">
              {upcoming.length === 0 && (
                <p className="px-5 py-6 text-center text-xs text-neutral-400">No upcoming calls</p>
              )}
              {upcoming.map((c) => {
                const cp = c.soon ? phase : "idle";
                const today = c.dow === "TODAY";
                return (
                  <div key={c.id} className="flex items-center gap-3 border-b border-neutral-100 px-4 py-4 last:border-b-0">
                    <div
                      className={`w-12 h-12 shrink-0 rounded-lg py-1 text-center leading-tight ${
                        today ? "bg-[#18171D] text-white" : "bg-neutral-100 text-neutral-900"
                      }`}
                    >
                      <p className={`text-xs ${today ? "text-neutral-300" : "text-neutral-500"}`}>{c.dow}</p>
                      <p className="text-sm font-semibold">{c.day}</p>
                    </div>
                    <Dot name={c.name} />
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-semibold text-slate-800">{c.name}</p>
                      <p className="mt-0.5 flex items-center gap-1 truncate text-xs text-neutral-500">
                        <TypeIcon type={c.type} /> {lineOf(c)}
                      </p>
                    </div>

                    {c.soon && cp === "idle" && (
                      <span className="inline-flex items-center gap-1 text-xs text-neutral-500">
                        <AccessTimeOutlined sx={{ fontSize: 13 }} /> Starts in 2h 15m
                      </span>
                    )}
                    {c.soon && cp !== "idle" && (
                      <>
                        <span
                          className={`rounded-md px-1.5 py-0.5 text-xs font-medium ${
                            cp === "live" ? "bg-red-50 text-red-600" : "bg-emerald-50 text-emerald-700"
                          }`}
                        >
                          {cp === "live" ? "Live" : "Starts in 9 min"}
                        </span>
                        <button
                          onClick={() => onJoin(c)}
                          className={`h-8 rounded-lg px-3 text-xs font-semibold text-white ${
                            cp === "live" ? "bg-red-500" : "bg-[#18171D]"
                          }`}
                        >
                          {cp === "live" ? "Join now" : "Join"}
                        </button>
                      </>
                    )}
                    {!c.soon && (
                      <button className="h-8 rounded-lg border border-[#E2E0E6] px-3 text-xs font-semibold text-neutral-800">
                        Details
                      </button>
                    )}

                    <div className="relative">
                      <button
                        aria-label="More"
                        onClick={() => setMenu(menu === c.id ? null : c.id)}
                        className="grid size-8 place-items-center rounded-lg text-neutral-500 hover:bg-neutral-100"
                      >
                        <MoreHoriz sx={{ fontSize: 18 }} />
                      </button>
                      {menu === c.id && (
                        <>
                          <div className="fixed inset-0 z-10" onClick={() => setMenu(null)} />
                          <div className="absolute right-0 top-9 z-20 w-40 rounded-lg border border-neutral-200 bg-white py-1 text-left shadow-lg">
                            <button
                              onClick={() => setMenu(null)}
                              className="block w-full px-3 py-2 text-left text-xs text-neutral-700 hover:bg-neutral-50"
                            >
                              Reschedule
                            </button>
                            <button
                              onClick={() => cancelCall(c)}
                              className="block w-full px-3 py-2 text-left text-xs text-red-600 hover:bg-neutral-50"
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
            <div className="mt-6 text-center">
              <button
                onClick={() => setCancelAll(true)}
                className="h-9 rounded-lg bg-red-500 px-4 text-xs font-semibold text-white"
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
                <div className="rounded-xl border border-neutral-200 bg-white p-3">
                  <p className="text-xs text-neutral-500">Needs your response</p>
                  <p className="mt-1 text-xl font-semibold text-slate-800">
                    {String(requests.length).padStart(2, "0")}
                  </p>
                  <p className="mt-1 text-xs text-neutral-400">{fans} from fans · {brands} from brands</p>
                </div>
                <div className="rounded-xl border border-neutral-200 bg-white p-3">
                  <p className="text-xs text-neutral-500">Upcoming this week</p>
                  <p className="mt-1 text-xl font-semibold text-slate-800">
                    {String(upcoming.length).padStart(2, "0")}
                  </p>
                  <p className="mt-1 text-xs text-neutral-400">Next: Today, 4:00 PM</p>
                </div>
              </div>
              <div className="rounded-xl border border-neutral-200 bg-white p-3">
                <p className="flex items-center gap-1.5 text-xs text-neutral-500">
                  <PaymentsIcon /> Earned from calls · Oct
                </p>
                <p className="mt-1 text-xl font-semibold text-slate-800">₹24,300</p>
                <p className="mt-1 text-xs text-neutral-400">+18% vs September</p>
              </div>
            </>
          )}

          {next && (
            <aside className="rounded-xl bg-[#18171D] p-4 text-white">
              <div className="flex items-center justify-between text-xs">
                <span className="rounded bg-white/10 px-2 py-0.5">Next call</span>
                <span className={live ? "text-red-400" : "text-neutral-400"}>
                  {live ? "Started 2 min ago" : p === "window" ? "in 9 min" : next.soon ? "in 2h 15m" : `in ${next.offset} days`}
                </span>
              </div>
              <div className="mt-3 flex items-center gap-3">
                <Dot name={next.name} dark />
                <div>
                  <p className="text-sm font-semibold">{next.name}</p>
                  <p className="text-xs text-neutral-400">
                    {next.dow === "TODAY" ? "Today" : `${next.dow} ${next.day}`} · {next.time} · {next.type} · {next.mins} min
                  </p>
                </div>
              </div>
              {p === "idle" ? (
                <div className="mt-4 rounded-lg bg-white/10 py-2 text-center text-xs font-medium text-neutral-300">
                  Opens at 3:50 PM
                </div>
              ) : (
                <button
                  onClick={() => onJoin(next)}
                  className={`mt-4 h-9 w-full rounded-lg text-sm font-semibold ${
                    live ? "bg-red-500 text-white" : "bg-white text-neutral-900"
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

          <div className="flex items-center gap-3 rounded-xl border border-neutral-200 bg-white p-3">
            <AutoAwesomeOutlined sx={{ fontSize: 16 }} className="text-neutral-500" />
            <p className="flex-1 text-xs text-neutral-600">
              Your AI agent spoke with 2 brands — Zomato and Lenskart
            </p>
            <button className="inline-flex items-center text-xs font-semibold text-neutral-800">
              View all <ChevronRight sx={{ fontSize: 14 }} />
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
          <h2 className="text-base font-semibold text-slate-800">Cancel all upcoming calls?</h2>
          <p className="mt-1.5 text-xs text-neutral-500">
            {upcoming.length} {upcoming.length === 1 ? "call" : "calls"} will be cancelled and everyone is refunded
            automatically. This can't be undone.
          </p>
          <div className="mt-5 flex gap-3">
            <button
              onClick={() => setCancelAll(false)}
              className="h-9 w-full rounded-lg border border-neutral-200 bg-white text-sm font-semibold text-neutral-800"
            >
              Keep calls
            </button>
            <button
              onClick={cancelAllCalls}
              className="h-9 w-full rounded-lg bg-red-500 text-sm font-semibold text-white"
            >
              Cancel all calls
            </button>
          </div>
        </Modal>
      )}

      {toast && (
        <div className="fixed bottom-6 left-1/2 z-[1500] flex -translate-x-1/2 items-center gap-2 rounded-full bg-emerald-600 px-4 py-2 text-xs font-medium text-white shadow-lg">
          <Check sx={{ fontSize: 14 }} /> {toast.msg}
          {toast.undo && (
            <button onClick={toast.undo} className="ml-1 font-bold">
              Undo
            </button>
          )}
        </div>
      )}
    </div>
  );
}

// Small icon used on the "Earned from calls" card
function PaymentsIcon() {
  return <span className="inline-block size-3 rounded-sm border border-neutral-400" />;
}