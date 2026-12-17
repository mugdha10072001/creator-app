import Close from "@mui/icons-material/Close";
import VideocamOutlined from "@mui/icons-material/VideocamOutlined";
import CallOutlined from "@mui/icons-material/CallOutlined";
import CalendarMonthOutlined from "@mui/icons-material/CalendarMonthOutlined";
import PaymentsOutlined from "@mui/icons-material/PaymentsOutlined";
import AccessTimeOutlined from "@mui/icons-material/AccessTimeOutlined";
import { inr } from "../../utils/calls.js";

const Row = ({ icon, label, children, sub }) => (
  <div className="flex gap-3 py-3">
    <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-md border border-neutral-200 text-neutral-500">
      {icon}
    </span>
    <div>
      <p className="text-xs text-neutral-400">{label}</p>
      <p className="mt-0.5 text-sm font-semibold text-slate-800">{children}</p>
      {sub && <p className="mt-0.5 text-xs text-neutral-500">{sub}</p>}
    </div>
  </div>
);

export default function RequestPanel({ r, onClose, onDecline, onAccept }) {
  const first = r.name.split(" ")[0];
  return (
    <>
      <div className="fixed inset-0 z-[1200] bg-black/25" onClick={onClose} />
      <aside className="fixed right-0 top-0 z-[1201] flex h-full w-full max-w-sm flex-col bg-white text-left shadow-2xl">
        <div className="flex items-start gap-3 border-b border-neutral-200 p-5">
          <span className="grid size-9 place-items-center rounded-full bg-neutral-100 text-sm font-semibold text-neutral-700">
            {r.name[0]}
          </span>
          <div className="flex-1">
            <p className="text-sm font-semibold text-slate-800">{r.name}</p>
            <p className="text-xs text-neutral-500">{r.handle} · {r.since}</p>
            <div className="mt-2 flex flex-wrap gap-2">
              <span className="rounded-md bg-neutral-100 px-2 py-0.5 text-xs text-neutral-600">{r.note}</span>
              <span className="inline-flex items-center gap-1 rounded-md bg-orange-50 px-2 py-0.5 text-xs text-orange-600">
                <AccessTimeOutlined sx={{ fontSize: 12 }} /> {r.respond}
              </span>
            </div>
          </div>
          <button aria-label="Close" onClick={onClose} className="text-neutral-400">
            <Close sx={{ fontSize: 16 }} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-2">
          <Row
            label="Call"
            icon={r.type === "Video" ? <VideocamOutlined sx={{ fontSize: 14 }} /> : <CallOutlined sx={{ fontSize: 14 }} />}
          >
            {r.type} call · {r.mins} min
          </Row>
          <Row
            label="When"
            icon={<CalendarMonthOutlined sx={{ fontSize: 14 }} />}
            sub={r.clash ? "1 other request for this time — the first one you accept gets the slot" : undefined}
          >
            {r.date} · {r.range} IST
          </Row>
          <Row
            label="Payment"
            icon={<PaymentsOutlined sx={{ fontSize: 14 }} />}
            sub={`Held safely until you accept. Refunded to ${first} automatically if you decline.`}
          >
            {inr(r.price)} paid
          </Row>

          <div className="mt-4 rounded-xl bg-neutral-50 p-4">
            <p className="text-xs text-neutral-400">Message from {first}</p>
            <p className="mt-2 text-sm text-neutral-700">“{r.message}”</p>
          </div>
        </div>

        <div className="flex justify-end gap-3 border-t border-neutral-200 p-4">
          <button
            onClick={() => onDecline(r)}
            className="h-9 rounded-lg border border-red-300 bg-white px-5 text-sm font-semibold text-red-500"
          >
            Decline
          </button>
          <button
            onClick={() => onAccept(r)}
            className="h-9 rounded-lg bg-[#18171D] px-5 text-sm font-semibold text-white"
          >
            Accept
          </button>
        </div>
      </aside>
    </>
  );
}