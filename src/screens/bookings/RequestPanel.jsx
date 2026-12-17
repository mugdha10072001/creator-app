import Close from "@mui/icons-material/Close";
import VideocamOutlined from "@mui/icons-material/VideocamOutlined";
import CallOutlined from "@mui/icons-material/CallOutlined";
import CalendarMonthOutlined from "@mui/icons-material/CalendarMonthOutlined";
import PaymentsOutlined from "@mui/icons-material/PaymentsOutlined";
import { inr } from "../../utils/calls.js";

const Row = ({ icon, label, children }) => (
  <div className="flex gap-3 border-b border-neutral-100 py-3">
    <span className="mt-0.5 text-neutral-400">{icon}</span>
    <div>
      <p className="text-xs text-neutral-400">{label}</p>
      <div className="mt-0.5 text-sm font-semibold text-slate-800">{children}</div>
    </div>
  </div>
);

export default function RequestPanel({ r, onClose, onDecline, onAccept }) {
  const first = r.name.split(" ")[0];
  return (
    <>
      <div className="fixed inset-0 z-[1200] bg-black/20" onClick={onClose} />
      <aside className="fixed right-0 top-0 z-[1201] flex h-full w-full max-w-sm flex-col bg-white text-left shadow-2xl">
        <div className="flex items-start gap-3 border-b border-neutral-200 p-5">
          <span className="grid size-10 place-items-center rounded-full bg-neutral-100 text-sm font-semibold text-neutral-700">
            {r.name[0]}
          </span>
          <div className="flex-1">
            <p className="text-base font-semibold text-slate-800">{r.name}</p>
            <p className="text-xs text-neutral-500">{r.handle} · {r.since}</p>
            <div className="mt-2 flex gap-2">
              {r.first && <span className="rounded-md bg-neutral-100 px-2 py-0.5 text-xs text-neutral-600">First-time booking</span>}
              <span className="rounded-md bg-amber-50 px-2 py-0.5 text-xs text-amber-700">{r.respond}</span>
            </div>
          </div>
          <button aria-label="Close" onClick={onClose} className="text-neutral-400">
            <Close sx={{ fontSize: 16 }} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-2">
          <Row icon={r.type === "Video" ? <VideocamOutlined sx={{ fontSize: 16 }} /> : <CallOutlined sx={{ fontSize: 16 }} />} label="Call">
            {r.type} call · {r.mins} min
          </Row>
          <Row icon={<CalendarMonthOutlined sx={{ fontSize: 16 }} />} label="When">
            {r.when} IST
            <p className="mt-0.5 text-xs font-normal text-neutral-500">This time is within your available hours.</p>
          </Row>
          <Row icon={<PaymentsOutlined sx={{ fontSize: 16 }} />} label="Payment">
            {inr(r.price)} paid
            <p className="mt-0.5 text-xs font-normal text-neutral-500">Held safely. {first} is refunded automatically if you decline.</p>
          </Row>

          <div className="mt-4 rounded-xl bg-neutral-50 p-4">
            <p className="text-xs text-neutral-400">Message from {first}</p>
            <p className="mt-2 text-sm text-neutral-700">“{r.message}”</p>
          </div>
        </div>

        <div className="flex gap-3 border-t border-neutral-200 p-5">
          <button
            onClick={() => onDecline(r)}
            className="h-9 w-full rounded-lg border border-red-300 bg-white text-sm font-semibold text-red-600"
          >
            Decline
          </button>
          <button
            onClick={() => onAccept(r)}
            className="h-9 w-full rounded-lg bg-[#18171D] text-sm font-semibold text-white"
          >
            Accept
          </button>
        </div>
      </aside>
    </>
  );
}