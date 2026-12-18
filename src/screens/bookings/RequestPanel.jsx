import Icon from "../../components/Icon.jsx";
import { inr } from "../../utils/calls.js";

const Row = ({ icon, label, children, sub }) => (
  <div className="flex gap-3 py-3.5">
    <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-md border border-[#E2E0E6] text-neutral-500">
      <Icon name={icon} size={12} />
    </span>
    <div>
      <p className="text-xs text-neutral-400">{label}</p>
      <p className="mt-0.5 text-sm font-semibold text-[#18171D]">{children}</p>
      {sub && <p className="mt-1 text-xs text-neutral-400">{sub}</p>}
    </div>
  </div>
);

export default function RequestPanel({ r, onClose, onDecline, onAccept }) {
  const first = r.name.split(" ")[0];
  return (
    <>
      <div className="fixed inset-0 z-[1200] bg-black/25" onClick={onClose} />
      <aside className="fixed right-0 top-0 z-[1201] flex h-full w-full max-w-sm flex-col bg-white text-left text-[#353241] shadow-2xl">
        <div className="flex items-start gap-3 border-b border-[#E2E0E6] p-5">
          <span className="grid size-10 shrink-0 place-items-center rounded-full bg-neutral-100 text-sm font-medium">
            {r.name[0]}
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-base font-semibold text-[#18171D]">{r.name}</p>
            <p className="text-xs text-neutral-500">{r.handle} · {r.since}</p>
            <div className="mt-2 flex flex-wrap gap-2">
              <span className="rounded-md border border-[#E2E0E6] bg-neutral-50 px-2 py-0.5 text-xs">{r.note}</span>
              <span className="inline-flex items-center gap-1 rounded-md bg-[#FFF1E0] px-2 py-0.5 text-xs text-[#D9822B]">
                <Icon name="clock" size={11} /> {r.respond}
              </span>
            </div>
          </div>
          <button aria-label="Close" onClick={onClose} className="text-neutral-400">
            <Icon name="x" size={16} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5">
          <div className="border-b border-[#E2E0E6] py-1">
            <Row icon={r.type === "Video" ? "video" : "phone"} label="Call">{r.type} call · {r.mins} min</Row>
            <Row
              icon="calendar"
              label="When"
              sub={r.clash ? "1 other request for this time · the first one you accept gets the slot" : undefined}
            >
              {r.date} · {r.range} IST
            </Row>
            <Row
              icon="wallet"
              label="Payment"
              sub={`Held safely until you accept. Refunded to ${first} automatically if you decline.`}
            >
              {inr(r.price)} paid
            </Row>
          </div>

          <div className="mt-4 rounded-lg bg-[#F4F5F9] p-3.5">
            <p className="text-xs text-neutral-500">Message from {first}</p>
            <p className="mt-1.5 text-sm text-[#353241]">“{r.message}”</p>
          </div>
        </div>

        <div className="flex justify-end gap-3 border-t border-[#E2E0E6] p-4">
          <button
            onClick={() => onDecline(r)}
            className="h-9 rounded-lg border border-[#E9A5A5] bg-white px-5 text-sm font-semibold text-[#D94848]"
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