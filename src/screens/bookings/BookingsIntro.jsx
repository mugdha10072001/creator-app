import NorthEast from "@mui/icons-material/NorthEast";
import CalendarMonthOutlined from "@mui/icons-material/CalendarMonthOutlined";
import Check from "@mui/icons-material/Check";
import HandshakeOutlined from "@mui/icons-material/HandshakeOutlined";

export default function BookingsIntro({ done, onSetup }) {
  return (
    <div className="mx-auto max-w-4xl">
     <h1 className="font-geist text-[28px] font-semibold leading-none text-[#18171D]">Bookings</h1>
      <p className="mt-1 text-xs text-neutral-500">
        Get booked for 1:1 calls by fans and brands.
      </p>

      {/* Hero */}
      <section className="relative mt-6 overflow-hidden rounded-2xl bg-[#18171D] p-8 text-white">
        <div className="pointer-events-none absolute right-0 top-1/2 hidden size-105 -translate-y-1/2 translate-x-1/4 md:block">
          {["size-105", "size-75", "size-45"].map((s) => (
            <span
              key={s}
              className={`absolute left-1/2 top-1/2 ${s} -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/10`}
            />
          ))}
        </div>

        <div className="relative max-w-md">
          <p className="text-xs tracking-widest text-neutral-400">BOOKINGS · 1:1 CALLS</p>
          <h2 className="mt-4 text-3xl font-semibold leading-tight">
            Get paid for your time, and let brands come to you
          </h2>
          <p className="mt-4 text-xs leading-relaxed text-neutral-400">
            Fans book paid video or voice calls with you. Brands book calls to
            talk collabs. You set the hours and prices, and approve every request.
          </p>
          <button
            onClick={onSetup}
            className="mt-6 inline-flex h-9 items-center gap-2 rounded-lg bg-white px-4 text-sm font-semibold text-neutral-900"
          >
            Set up bookings <NorthEast sx={{ fontSize: 14 }} />
          </button>
          <p className="mt-4 text-xs text-neutral-500">
            Takes about 3 minutes. Nothing goes live until you share your link.
          </p>
        </div>

        <div className="absolute right-10 top-1/2 hidden w-64 -translate-y-1/2 md:block">
          <div className="rounded-xl bg-white p-3 text-neutral-900 shadow-lg">
            <div className="flex items-start gap-2">
              <span className="grid size-6 place-items-center rounded-full bg-neutral-100 text-xs">P</span>
              <div className="flex-1">
                <p className="text-xs font-semibold">Priya Sharma</p>
                <p className="text-xs text-neutral-500">Video · 30 min · Thu 4:00 PM</p>
              </div>
              <span className="text-xs font-semibold">₹1,500</span>
            </div>
            <div className="mt-3 grid grid-cols-2 gap-2">
              <button className="h-8 rounded-lg border border-neutral-200 text-xs font-semibold">Decline</button>
              <button className="h-8 rounded-lg bg-[#18171D] text-xs font-semibold text-white">Accept</button>
            </div>
          </div>
          <span className="mt-3 ml-auto block w-fit rounded-full bg-white px-3 py-1 text-xs font-semibold text-neutral-900 shadow">
            Nike wants a collab call
          </span>
        </div>
      </section>

      {/* Get started */}
      <section className="mt-5 rounded-xl border border-neutral-200 bg-white">
        <div className="flex items-center justify-between border-b border-neutral-200 px-5 py-3">
          <span className="text-xs tracking-widest text-neutral-400">GET STARTED · 2 STEPS</span>
          <span className="flex items-center gap-2 text-xs text-neutral-400">
            <i className={`h-0.5 w-4 rounded ${done >= 1 ? "bg-neutral-900" : "bg-neutral-200"}`} />
            <i className="h-0.5 w-4 rounded bg-neutral-200" />
            {done} of 2 done
          </span>
        </div>

        <div className="grid md:grid-cols-2 md:divide-x md:divide-neutral-200">
          <div className="p-5">
            <span className="grid size-5 place-items-center rounded bg-neutral-100 text-xs text-neutral-600">
              {done >= 1 ? <Check sx={{ fontSize: 12 }} /> : "1"}
            </span>
            <h3 className="mt-3 text-sm font-semibold text-slate-800">Set your hours & prices</h3>
            <p className="mt-1 text-xs text-neutral-500">
              Pick when people can book you and what each call costs, all on one page.
            </p>
            <button
              onClick={onSetup}
              className="mt-4 inline-flex h-8 items-center gap-2 rounded-lg bg-[#18171D] px-3 text-xs font-semibold text-white"
            >
              <CalendarMonthOutlined sx={{ fontSize: 14 }} /> Set hours & prices
            </button>
          </div>

          <div className="p-5">
            <span className="grid size-5 place-items-center rounded bg-neutral-100 text-xs text-neutral-600">2</span>
            <h3 className="mt-3 flex items-center gap-2 text-sm font-semibold text-slate-800">
              Let AI take brand calls
              <span className="rounded-md bg-neutral-100 px-1.5 py-0.5 text-xs font-medium text-neutral-500">Optional</span>
            </h3>
            <p className="mt-1 text-xs text-neutral-500">
              Your AI agent talks in your voice, finds out budget and timeline, and sends you a summary.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}