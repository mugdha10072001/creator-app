import NorthEast from "@mui/icons-material/NorthEast";
import CalendarMonthOutlined from "@mui/icons-material/CalendarMonthOutlined";
import Check from "@mui/icons-material/Check";
import HandshakeOutlined from "@mui/icons-material/HandshakeOutlined";

/* Preview card used in the hero (absolute on desktop, inline on mobile/tablet) */
function Preview() {
  return (
    <>
        <div className="-rotate-3 rounded-xl bg-white p-2.5 text-neutral-900 shadow-lg">
          <div className="flex items-start gap-1.5">
            <span className="grid size-4 shrink-0 place-items-center rounded-full bg-neutral-100 text-[8px]">
              P
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-[9px] font-semibold leading-tight">
                Priya Sharma
              </p>
              <p className="text-[7px] leading-tight text-neutral-500">
                Video · 30 min · Thu 4:00 PM
              </p>
            </div>
            <span className="text-[9px] font-semibold">₹1,500</span>
          </div>
          <div className="mt-2.5 grid grid-cols-2 gap-1.5">
            <button className="h-6 rounded-md border border-neutral-200 text-[9px] font-semibold">
              Decline
            </button>
            <button className="h-6 rounded-md bg-[#18171D] text-[9px] font-semibold text-white">
              Accept
            </button>
          </div>
        </div>

        <span className="relative left-3 top-2 inline-flex w-fit items-center gap-1 rounded-full bg-white px-2 py-1 text-[8px] font-semibold text-neutral-900 shadow">
          <HandshakeOutlined sx={{ fontSize: 10 }} />
          Nike wants a collab call
        </span>
    </>
  );
}

export default function BookingsIntro({ done = 0, onSetup }) {
  return (
    <div className="w-full">
      {/* Page header */}
      <h1 className="font-geist text-lg font-semibold leading-none text-[#18171D]">
        Bookings
      </h1>
      <p className="mt-1.5 text-[11px] text-neutral-500">
        Get booked for 1:1 calls by fans and brands.
      </p>

      {/* Hero */}
      <section className="relative mt-5 overflow-hidden rounded-2xl bg-[#18171D] px-5 py-7 text-white sm:px-9 sm:py-10">
        {/* Concentric rings */}
        <div className="pointer-events-none absolute right-0 top-1/2 hidden size-[420px] -translate-y-1/2 translate-x-[12%] lg:block">
          {["size-[420px]", "size-[300px]", "size-[180px]"].map((s) => (
            <span
              key={s}
              className={`absolute left-1/2 top-1/2 ${s} -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/10`}
            />
          ))}
        </div>

        {/* Left copy */}
        <div className="relative max-w-[360px]">
          <p className="text-[9px] tracking-[0.18em] text-neutral-400">
            BOOKINGS · 1:1 CALLS
          </p>
          <h2 className="mt-4 text-xl font-semibold leading-[1.15] sm:text-2xl tracking-tight">
            Get paid for your time, and let brands come to you
          </h2>
          <p className="mt-4 text-[11px] leading-relaxed text-neutral-400">
            Fans book paid video or voice calls with you. Brands book calls to
            talk collabs. You set the hours and prices — and approve every
            request.
          </p>
          <button
            onClick={onSetup}
            className="mt-5 inline-flex h-8 items-center gap-2 rounded-lg bg-white px-4 text-[11px] font-semibold text-neutral-900"
          >
            Set up bookings <NorthEast sx={{ fontSize: 12 }} />
          </button>
          <p className="mt-4 text-[9px] text-neutral-500">
            Takes about 3 minutes. Nothing goes live until you share your link.
          </p>
        </div>

        {/* Right preview: desktop (floats beside the copy) */}
        <div className="absolute right-12 top-1/2 hidden w-[165px] -translate-y-1/2 lg:block">
          <Preview />
        </div>

        {/* Preview: mobile + tablet (sits under the copy) */}
        <div className="relative mt-6 w-[190px] lg:hidden">
          <Preview />
        </div>
      </section>

      {/* Get started */}
      <section className="mt-4 rounded-xl border border-neutral-200 bg-white">
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-b border-neutral-200 px-4 py-3 sm:px-5">
          <span className="text-[9px] tracking-[0.18em] text-neutral-400">
            GET STARTED · 1 STEP + 1 OPTIONAL
          </span>
          <span className="flex items-center gap-1.5 text-[9px] text-neutral-400">
            <i
              className={`h-0.5 w-4 rounded ${done >= 1 ? "bg-neutral-900" : "bg-neutral-200"}`}
            />
            <i
              className={`h-0.5 w-4 rounded ${done >= 2 ? "bg-neutral-900" : "bg-neutral-200"}`}
            />
            {done} of 2 done
          </span>
        </div>

        <div className="grid divide-y divide-neutral-200 md:grid-cols-2 md:divide-x md:divide-y-0">
          {/* Step 1 */}
          <div className="p-5">
            <span className="grid size-5 place-items-center rounded bg-neutral-100 text-[10px] text-neutral-600">
              {done >= 1 ? <Check sx={{ fontSize: 12 }} /> : "1"}
            </span>
            <h3 className="mt-3 text-xs font-semibold text-slate-800">
              Set your hours & prices
            </h3>
            <p className="mt-1 text-[10px] text-neutral-500">
              Pick when people can book you and what each call costs — all on
              one page.
            </p>
            <button
              onClick={onSetup}
              className="mt-4 inline-flex h-7 items-center gap-1.5 rounded-lg bg-[#18171D] px-3 text-[10px] font-semibold text-white"
            >
              <CalendarMonthOutlined sx={{ fontSize: 12 }} /> Set hours & prices
            </button>
          </div>

          {/* Step 2 */}
          <div className="p-5">
            <span className="grid size-5 place-items-center rounded bg-neutral-100 text-[10px] text-neutral-600">
              {done >= 2 ? <Check sx={{ fontSize: 12 }} /> : "2"}
            </span>
            <h3 className="mt-3 flex items-center gap-2 text-xs font-semibold text-slate-800">
              Let AI take brand calls
              <span className="rounded-md bg-neutral-100 px-1.5 py-0.5 text-[9px] font-medium text-neutral-500">
                Optional
              </span>
            </h3>
            <p className="mt-1 text-[10px] text-neutral-500">
              Your AI agent talks in your voice, finds out budget and timeline,
              and sends you a summary.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
