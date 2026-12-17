import { useState } from "react";
import Close from "@mui/icons-material/Close";
import PaymentsOutlined from "@mui/icons-material/PaymentsOutlined";
import Modal from "../../components/Modal.jsx";
import { inr } from "../../utils/calls.js";

const REASONS = ["I'm not available then", "Not something I offer", "Fully booked this week", "Other"];

export default function DeclineModal({ r, onClose, onConfirm }) {
  const [reason, setReason] = useState(REASONS[0]);
  const [msg, setMsg] = useState("");
  const [sendLink, setSendLink] = useState(true);
  const first = r.name.split(" ")[0];

  return (
    <Modal open onClose={onClose} width={480}>
      <div className="text-left">
        <button aria-label="Close" onClick={onClose} className="absolute right-4 top-4 text-neutral-400">
          <Close sx={{ fontSize: 16 }} />
        </button>

        <h2 className="text-base font-semibold text-slate-800">Decline {first}'s request?</h2>
        <p className="mt-1 text-xs text-neutral-500">
          {r.date} · {r.start} · {r.type} · {r.mins} min · {inr(r.price)}
        </p>

        <p className="mt-5 text-xs font-semibold text-neutral-700">Reason</p>
        <div className="mt-2 flex flex-wrap gap-2">
          {REASONS.map((x) => (
            <button
              key={x}
              onClick={() => setReason(x)}
              className={`h-8 rounded-full border px-3 text-xs font-medium ${
                reason === x
                  ? "border-[#18171D] bg-[#18171D] text-white"
                  : "border-[#E2E0E6] bg-white text-neutral-700"
              }`}
            >
              {x}
            </button>
          ))}
        </div>

        <p className="mt-4 text-xs font-semibold text-neutral-700">
          Message for {first} <span className="font-normal text-neutral-400">(optional)</span>
        </p>
        <p className="mt-0.5 text-xs text-neutral-400">{first} will see this. A short note on why helps.</p>
        <div className="relative mt-2">
          <textarea
            autoFocus
            value={msg}
            maxLength={300}
            onChange={(e) => setMsg(e.target.value)}
            rows={3}
            placeholder={`e.g. "So sorry ${first}, I'm travelling that day — would love to chat another time!"`}
            className="w-full resize-none rounded-lg border border-[#E2E0E6] p-3 pb-6 text-sm outline-none placeholder:text-neutral-400 focus:border-neutral-900"
          />
          <span className="absolute bottom-2 right-3 text-xs text-neutral-400">{msg.length} / 300</span>
        </div>

        <label className="mt-3 flex items-start gap-2 text-xs text-neutral-700">
          <input
            type="checkbox"
            checked={sendLink}
            onChange={(e) => setSendLink(e.target.checked)}
            className="mt-0.5 size-4 accent-neutral-900"
          />
          <span>
            <span className="font-semibold">Send my booking link so {first} can pick another time</span>
            <span className="block text-neutral-400">They'll see your open times for the next 30 days.</span>
          </span>
        </label>

        <div className="mt-3 flex items-center gap-2 rounded-lg bg-neutral-50 p-3 text-xs text-neutral-500">
          <PaymentsOutlined sx={{ fontSize: 14 }} className="shrink-0" />
          {first} gets {r.pron || "their"} {inr(r.price)} back automatically. The slot opens up for others.
        </div>

        <div className="mt-5 flex justify-end gap-3">
          <button
            onClick={onClose}
            className="h-9 rounded-lg border border-[#E2E0E6] bg-white px-4 text-sm font-semibold text-neutral-800"
          >
            Cancel
          </button>
          <button
            onClick={() => onConfirm(r)}
            className="h-9 rounded-lg bg-red-500 px-4 text-sm font-semibold text-white"
          >
            Decline request
          </button>
        </div>
      </div>
    </Modal>
  );
}