import { useState, useRef, useEffect } from "react";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import Sidebar from "../components/Sidebar.jsx";
import Modal from "../components/Modal.jsx";
import CallNotification from "../components/CallNotification.jsx";
import BookingsIntro from "./bookings/BookingsIntro.jsx";
import BookingsHome from "./bookings/BookingsHome.jsx";
import Availability from "./bookings/Availability.jsx";
import { UPCOMING } from "../utils/calls.js";

/* Grey placeholder bar used by the Home skeleton */
const Bar = ({ w, h = "h-1.5", className = "" }) => (
  <div className={`${h} rounded bg-neutral-100 ${className}`} style={{ width: w }} />
);

export default function Dashboard({ user }) {
  const [view, setView] = useState("intro"); // intro | bookings | availability | home
  const [hoursDone, setHoursDone] = useState(false);
  const [phase, setPhase] = useState("idle"); // idle | window | live
  const [noteOpen, setNoteOpen] = useState(false);
  const [joined, setJoined] = useState(null);
  const [navOpen, setNavOpen] = useState(false); // mobile / tablet drawer
  const guardRef = useRef(null); // Availability registers its unsaved-changes guard here
  const name = user.first || "Aanya";
  const kabir = UPCOMING[0];

  // Demo timers: the join window opens, then the call starts
  useEffect(() => {
    const a = setTimeout(() => {
      setPhase("window");
      setNoteOpen(true);
    }, 5000);
    const b = setTimeout(() => {
      setPhase("live");
      setNoteOpen(true);
    }, 25000);
    return () => {
      clearTimeout(a);
      clearTimeout(b);
    };
  }, []);

  // Every navigation goes through here so unsaved changes are caught
  const navigate = (v) => {
    const go = () => setView(v);
    if (guardRef.current?.(go)) return;
    go();
  };
  const openBookings = () => navigate(hoursDone ? "bookings" : "intro");
  const onNavigate = (label) => {
    setNavOpen(false);
    if (label === "Bookings") openBookings();
    else if (label === "Home") navigate("home");
  };

  const join = (call) => {
    setJoined(call);
    setNoteOpen(false);
  };
  const remind = () => {
    setNoteOpen(false);
    setTimeout(() => setNoteOpen(true), 10000); // demo: "5 min" shortened to 10 s
  };

  return (
    <div className="flex min-h-screen bg-white font-geist text-[#353241]">
      {/* Sidebar: always visible from md up */}
      <div className="hidden md:block">
        <Sidebar
          user={user}
          active={view === "home" ? "Home" : "Bookings"}
          onNavigate={onNavigate}
        />
      </div>

      {/* Sidebar: slide-over drawer on mobile */}
      {navOpen && (
        <div className="fixed inset-0 z-40 md:hidden">
          <div
            className="absolute inset-0 bg-black/40"
            onClick={() => setNavOpen(false)}
          />
          <div className="relative h-full w-fit max-w-[85vw] overflow-y-auto bg-white shadow-xl">
            <button
              aria-label="Close menu"
              onClick={() => setNavOpen(false)}
              className="absolute right-2 top-2 z-10 grid size-8 place-items-center rounded-lg text-neutral-500"
            >
              <CloseIcon sx={{ fontSize: 18 }} />
            </button>
            <Sidebar
              user={user}
              active={view === "home" ? "Home" : "Bookings"}
              onNavigate={onNavigate}
            />
          </div>
        </div>
      )}

      <div className="flex min-w-0 flex-1 flex-col">
        {/* Top bar: mobile only */}
        <header className="sticky top-0 z-30 flex h-12 items-center gap-3 border-b border-[#E2E0E6] bg-white px-4 md:hidden">
          <button
            aria-label="Open menu"
            onClick={() => setNavOpen(true)}
            className="grid size-8 place-items-center rounded-lg border border-[#E2E0E6] text-neutral-700"
          >
            <MenuIcon sx={{ fontSize: 18 }} />
          </button>
          <span className="flex items-center gap-2 text-xs font-semibold text-[#18171D]">
            <i className="size-4 rounded bg-[#18171D]" /> Creators.app
          </span>
        </header>

      <main className="min-w-0 flex-1 px-4 py-5 pb-28 sm:px-6 md:px-8 md:py-8">
        {view === "intro" && (
          <BookingsIntro
            done={hoursDone ? 1 : 0}
            onSetup={() => navigate("availability")}
          />
        )}
        {view === "bookings" && (
          <BookingsHome
            user={user}
            phase={phase}
            onManage={() => navigate("availability")}
            onJoin={join}
          />
        )}
        {view === "availability" && (
          <Availability
            user={user}
            guardRef={guardRef}
            onBack={openBookings}
            onSaved={() => setHoursDone(true)}
          />
        )}
        {view === "home" && (
          <div className="w-full">
            <h1 className="font-geist text-lg font-semibold leading-none text-[#18171D]">
              Good afternoon, {name}
            </h1>
            <p className="mt-1.5 text-[11px] text-neutral-500">
              Here's what's happening on your page today.
            </p>

            {/* Stat placeholders */}
            <div className="mt-5 grid grid-cols-2 gap-3 md:grid-cols-4">
              {[0, 1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="rounded-xl border border-[#E2E0E6] bg-white p-3"
                >
                  <Bar w="40%" />
                  <Bar w="60%" h="h-2" className="mt-2.5" />
                  <Bar w="30%" className="mt-3" />
                </div>
              ))}
            </div>

            {/* Content placeholders */}
            <div className="mt-3 grid gap-3 md:grid-cols-2">
              {[0, 1].map((i) => (
                <div
                  key={i}
                  className="space-y-2.5 rounded-xl border border-[#E2E0E6] bg-white p-4"
                >
                  {["38%", "92%", "78%", "86%", "64%", "82%"].map((w, j) => (
                    <Bar key={j} w={w} />
                  ))}
                </div>
              ))}
            </div>
          </div>
        )}
      </main>
      </div>

      {noteOpen && phase !== "idle" && (
        <CallNotification
          kind={phase === "live" ? "ongoing" : "upcoming"}
          call={kabir}
          onJoin={join}
          onClose={() => setNoteOpen(false)}
          onRemind={remind}
        />
      )}

      {joined && (
        <Modal open onClose={() => setJoined(null)} width={340}>
          <h2 className="text-base font-semibold text-[#18171D]">
            You're in the call
          </h2>
          <p className="mt-1.5 text-xs text-neutral-500">
            {joined.type} call with {joined.name}. (Demo screen)
          </p>
          <button
            onClick={() => setJoined(null)}
            className="mt-5 h-9 w-full rounded-lg bg-[#D94848] text-sm font-semibold text-white"
          >
            Leave call
          </button>
        </Modal>
      )}
    </div>
  );
}
