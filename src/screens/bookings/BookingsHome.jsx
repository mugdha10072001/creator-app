import { useState } from "react";
import TuneOutlined from "@mui/icons-material/TuneOutlined";
import VideocamOutlined from "@mui/icons-material/VideocamOutlined";
import CallOutlined from "@mui/icons-material/CallOutlined";
import ExpandMore from "@mui/icons-material/ExpandMore";
import ChevronRight from "@mui/icons-material/ChevronRight";
import MoreHoriz from "@mui/icons-material/MoreHoriz";
import TrendingUp from "@mui/icons-material/TrendingUp";
import SmartToyOutlined from "@mui/icons-material/SmartToyOutlined";
import Check from "@mui/icons-material/Check";
import Modal from "../../components/Modal.jsx";
import RequestPanel from "./RequestPanel.jsx";
import DeclineModal from "./DeclineModal.jsx";
import { STATS, REQUESTS, UPCOMING, inr } from "../../utils/calls.js";
import { addDays, startOfDay } from "../../utils/bookings.js";

const TODAY = startOfDay(new Date());
const dateBlock = (offset) => {
  const d = addDays(TODAY, offset);
  return [
    offset === 0
      ? "TODAY"
      : d.toLocaleDateString("en-US", { month: "short" }).toUpperCase(),
    d.getDate(),
  ];
};

const TypeIcon = ({ type }) =>
  type === "Video" ? (
    <VideocamOutlined sx={{ fontSize: 13 }} />
  ) : (
    <CallOutlined sx={{ fontSize: 13 }} />
  );

const Avatar = ({ name }) => (
  <span className="grid size-9 shrink-0 place-items-center rounded-full bg-neutral-100 text-xs font-semibold text-neutral-700">
    {name[0]}
  </span>
);

const Section = ({ title, right, children }) => (
  <section className="rounded-xl border border-neutral-200 bg-white">
    <div className="flex items-center justify-between border-b border-neutral-200 px-5 py-3">
      <span className="text-xs tracking-widest text-neutral-400">{title}</span>
      {right}
    </div>
    {children}
  </section>
);

export default function BookingsHome({ phase = "idle", onManage, onJoin }) {
  const [requests, setRequests] = useState(REQUESTS);
  const [upcoming, setUpcoming] = useState(UPCOMING);
  const [panel, setPanel] = useState(null);
  const [declining, setDeclining] = useState(null);
  const [menu, setMenu] = useState(null);
  const [cancelAll, setCancelAll] = useState(false);
  const [declined, setDeclined] = useState(false);
  const [toast, setToast] = useState("");

  const flash = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(""), 3500);
  };
  const first = (r) => r.name.split(" ")[0];
  const dropRequest = (id) => setRequests((l) => l.filter((x) => x.id !== id));

  const accept = (r) => {
    dropRequest(r.id);
    setUpcoming((l) => [
      ...l,
      {
        id: r.id + 100,
        name: r.name,
        type: r.type,
        mins: r.mins,
        price: r.price,
        offset: 3,
        line: `${r.when} · ${r.type} · ${r.mins} min · ${inr(r.price)}`,
      },
    ]);
    setPanel(null);
    flash(`Request accepted. ${r.name} is booked.`);
  };

  const confirmDecline = (r) => {
    dropRequest(r.id);
    setDeclined(true);
    setDeclining(null);
    setPanel(null);
    flash(`Request declined. ${first(r)} is refunded ${inr(r.price)}.`);
  };

  const cancelCall = (c) => {
    setUpcoming((l) => l.filter((x) => x.id !== c.id));
    setMenu(null);
    flash(`Call cancelled. ${first(c)} is refunded ${inr(c.price)}.`);
  };

  const cancelAllCalls = () => {
    setUpcoming([]);
    setCancelAll(false);
    flash("All upcoming calls cancelled. Everyone is refunded.");
  };

  const next = upcoming[0];
  const p = next?.soon ? phase : "idle"; // idle | window | live
  const live = p === "live";

  return (
    <div className="mx-auto max-w-5xl">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="font-geist text-[28px] font-semibold leading-none text-[#18171D]">
            Bookings
          </h1>
          <p className="mt-2 text-xs text-neutral-500">
            Manage 1:1 call requests from fans and brands, and your upcoming
            calls.
          </p>
        </div>
        <button
          onClick={onManage}
          className="inline-flex h-9 items-center gap-2 rounded-lg border border-[#E2E0E6] bg-white px-3 text-xs font-semibold text-neutral-800"
        >
          <TuneOutlined sx={{ fontSize: 14 }} /> Manage availability & pricing
        </button>
      </div>

      {/* Stats */}
      <div className="mt-5 grid grid-cols-2 gap-3 md:grid-cols-4">
        {STATS.map(([label, value]) => (
          <div
            key={label}
            className="rounded-xl border border-neutral-200 bg-white p-4"
          >
            <p className="text-xs text-neutral-500">{label}</p>
            <p className="mt-1 text-xl font-semibold text-slate-800">{value}</p>
            <p className="mt-1 flex items-center gap-1 text-xs text-emerald-600">
              <TrendingUp sx={{ fontSize: 13 }} /> +12 from last week
            </p>
          </div>
        ))}
      </div>

      <div className="mt-5 grid items-start gap-4 lg:grid-cols-[1fr_300px]">
        <div className="flex flex-col gap-5">
          {/* Needs your response */}
          <Section
            title={`NEEDS YOUR RESPONSE · ${requests.length}`}
            right={
              <span className="text-xs text-neutral-400">
                Unanswered requests expire after 48h
              </span>
            }
          >
            {requests.length === 0 && (
              <p className="px-5 py-6 text-center text-xs text-neutral-400">
                No pending requests
              </p>
            )}
            {requests.map((r) => (
              <div
                key={r.id}
                className="border-b border-neutral-100 px-5 py-4 last:border-b-0"
              >
                <div className="flex items-start gap-3">
                  <Avatar name={r.name} />
                  <div className="min-w-0 flex-1">
                    <p className="flex flex-wrap items-center gap-2 text-sm font-semibold text-slate-800">
                      {r.name}
                      <span className="inline-flex items-center gap-1 text-xs font-normal text-neutral-500">
                        <TypeIcon type={r.type} /> {r.type} · {r.mins} min
                      </span>
                    </p>
                    <p className="text-xs text-neutral-500">
                      {r.handle} · {r.kind}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-semibold text-slate-800">
                      {inr(r.price)}
                    </p>
                    <span className="rounded-md bg-amber-50 px-1.5 py-0.5 text-xs text-amber-700">
                      {r.respond}
                    </span>
                  </div>
                </div>
                <div className="mt-3 flex items-center justify-between gap-3">
                  <div>
                    <p className="text-xs text-neutral-600">{r.when}</p>
                    <button
                      onClick={() => setPanel(r)}
                      className="mt-1 inline-flex items-center text-xs font-medium text-neutral-500"
                    >
                      View details <ExpandMore sx={{ fontSize: 14 }} />
                    </button>
                  </div>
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
          </Section>

          {/* Upcoming */}
          <Section title={`UPCOMING · ${upcoming.length}`}>
            {upcoming.length === 0 && (
              <p className="px-5 py-6 text-center text-xs text-neutral-400">
                No upcoming calls
              </p>
            )}
            {upcoming.map((c) => {
              const [mon, day] = dateBlock(c.offset);
              const cp = c.soon ? phase : "idle";
              return (
                <div
                  key={c.id}
                  className="flex items-center gap-3 border-b border-neutral-100 px-5 py-4 last:border-b-0"
                >
                  <div
                    className={`w-13 h-13 shrink-0 rounded-lg flex flex-col items-center justify-center text-center leading-tight ${
                      c.offset === 0
                        ? "bg-[#18171D] text-white"
                        : "bg-stone-100"
                    }`}
                  >
                    <p
                      className={`text-xs ${
                        c.offset === 0 ? "text-neutral-300" : "text-neutral-500"
                      }`}
                    >
                      {mon}
                    </p>
                    <p className="text-sm font-semibold">{day}</p>
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold text-slate-800">
                      {c.name}
                    </p>
                    <p className="truncate text-xs text-neutral-500">
                      {c.line}
                    </p>
                  </div>

                  {c.soon ? (
                    <>
                      <span
                        className={`rounded-md px-1.5 py-0.5 text-xs font-medium ${
                          cp === "live"
                            ? "bg-red-50 text-red-600"
                            : cp === "window"
                              ? "bg-emerald-50 text-emerald-700"
                              : "bg-neutral-100 text-neutral-500"
                        }`}
                      >
                        {cp === "live"
                          ? "Live"
                          : cp === "window"
                            ? "Starts in 9 min"
                            : "Starts in 24 min"}
                      </span>
                      <button
                        disabled={cp === "idle"}
                        onClick={() => onJoin(c)}
                        className={`h-8 rounded-lg px-3 text-xs font-semibold text-white disabled:bg-neutral-200 disabled:text-neutral-400 ${
                          cp === "live" ? "bg-red-500" : "bg-[#18171D]"
                        }`}
                      >
                        {cp === "live" ? "Join now" : "Join"}
                      </button>
                    </>
                  ) : (
                    <button className="h-8 rounded-lg border border-[#E2E0E6] px-3 text-xs font-semibold text-neutral-800">
                      Details
                    </button>
                  )}

                  {/* More menu */}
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
                        <div
                          className="fixed inset-0 z-10"
                          onClick={() => setMenu(null)}
                        />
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
          </Section>

          {upcoming.length > 0 && (
            <button
              onClick={() => setCancelAll(true)}
              className="mx-auto h-9 rounded-lg bg-red-500 px-4 text-xs font-semibold text-white"
            >
              Cancel all upcoming calls
            </button>
          )}
        </div>

        {/* Right column */}
        <div className="flex flex-col gap-4">
          {declined && (
            <>
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-xl border border-neutral-200 bg-white p-4">
                  <p className="text-xs text-neutral-500">
                    Needs your response
                  </p>
                  <p className="mt-1 text-xl font-semibold text-slate-800">
                    {String(requests.length).padStart(2, "0")}
                  </p>
                </div>
                <div className="rounded-xl border border-neutral-200 bg-white p-4">
                  <p className="text-xs text-neutral-500">Upcoming this week</p>
                  <p className="mt-1 text-xl font-semibold text-slate-800">
                    {String(upcoming.length).padStart(2, "0")}
                  </p>
                </div>
              </div>
              <div className="rounded-xl border border-neutral-200 bg-white p-4">
                <p className="text-xs text-neutral-500">
                  Earned from calls · Oct
                </p>
                <p className="mt-1 text-xl font-semibold text-slate-800">
                  ₹24,300
                </p>
                <p className="mt-1 text-xs text-emerald-600">
                  +8% vs September
                </p>
              </div>
            </>
          )}

          {next && (
            <aside className="rounded-2xl bg-[#18171D] p-5 text-white">
              <div className="flex items-center justify-between">
                <span className="rounded-md bg-white/10 px-2 py-0.5 text-xs">
                  Next call
                </span>
                <span
                  className={`text-xs ${live ? "text-red-400" : "text-neutral-400"}`}
                >
                  {live
                    ? "Started 2 min ago"
                    : p === "window"
                      ? "in 9 min"
                      : next.soon
                        ? "in 24 min"
                        : `in ${next.offset} days`}
                </span>
              </div>
              <p className="mt-4 text-base font-semibold">{next.name}</p>
              <p className="mt-1 text-xs text-neutral-400">
                {next.offset === 0 ? "Today" : "Upcoming"} ·{" "}
                {next.line.split(" · ")[0]} · {next.type} · {next.mins} min
              </p>
              <button
                disabled={p === "idle"}
                onClick={() => onJoin(next)}
                className={`mt-4 h-9 w-full rounded-lg text-sm font-semibold disabled:bg-white/10 disabled:text-neutral-400 ${
                  live ? "bg-red-500 text-white" : "bg-white text-neutral-900"
                }`}
              >
                {live
                  ? "Join now"
                  : p === "window"
                    ? "Join call"
                    : "Opens at 3:50 PM"}
              </button>
              <p className="mt-3 text-xs text-neutral-500">
                {live
                  ? `${first(next)} is waiting for you.`
                  : "The join window opens 10 min before the call."}
              </p>
            </aside>
          )}

          <div className="flex items-center gap-3 rounded-xl border border-neutral-200 bg-white p-4">
            <SmartToyOutlined
              sx={{ fontSize: 18 }}
              className="text-neutral-500"
            />
            <p className="flex-1 text-xs text-neutral-600">
              Your AI agent spoke with 2 brands: Zomato and Lenskart
            </p>
            <button className="inline-flex items-center text-xs font-semibold text-neutral-800">
              View all <ChevronRight sx={{ fontSize: 14 }} />
            </button>
          </div>
        </div>
      </div>

      {panel && (
        <RequestPanel
          r={panel}
          onClose={() => setPanel(null)}
          onDecline={(r) => setDeclining(r)}
          onAccept={accept}
        />
      )}
      {declining && (
        <DeclineModal
          r={declining}
          onClose={() => setDeclining(null)}
          onConfirm={confirmDecline}
        />
      )}

      {cancelAll && (
        <Modal open onClose={() => setCancelAll(false)} width={380}>
          <h2 className="text-base font-semibold text-slate-800">
            Cancel all upcoming calls?
          </h2>
          <p className="mt-1.5 text-xs text-neutral-500">
            {upcoming.length} {upcoming.length === 1 ? "call" : "calls"} will be
            cancelled and everyone is refunded automatically. This can't be
            undone.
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
        <div className="fixed bottom-6 left-1/2 z-[1500] flex -translate-x-1/2 items-center gap-2 rounded-full bg-emerald-600 px-4 py-2 text-xs font-semibold text-white shadow-lg">
          <Check sx={{ fontSize: 14 }} /> {toast}
        </div>
      )}
    </div>
  );
}
