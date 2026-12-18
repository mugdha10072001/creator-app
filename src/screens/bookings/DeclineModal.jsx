import { useState } from "react";
import Icon from "../../components/Icon.jsx";
import Modal from "../../components/Modal.jsx";
import { inr } from "../../utils/calls.js";

const REASONS = ["I'm not available then", "Not something I offer", "Fully booked this week", "Other"];

export default function DeclineModal({ r, onClose, onConfirm }) {
  const [reason, setReason] = useState(REASONS[0]);
  const [msg, setMsg] = useState("");
  const [sendLink, setSendLink] = useState(true);
  const first = r.name.split(" ")[0];

  return (
    <Modal open onClose={onClose} width={480} pad="p-6">
      <div className="text-left text-[#353241]">
        <button aria-label="Close" onClick={onClose} className="absolute right-5 top-5 text-neutral-400">
          <Icon name="x" size={16} />
        </button>

        <h2 className="text-lg font-semibold text-[#18171D]">Decline {first}'s request?</h2>
        <p className="mt-0.5 text-xs text-neutral-500">
          {r.date} · {r.start} · {r.type} · {r.mins} min · {inr(r.price)}
        </p>

        <p className="mt-5 text-xs font-semibold">Reason</p>
        <div className="mt-2 flex flex-wrap gap-2">
          {REASONS.map((x) => (
            <button
              key={x}
              onClick={() => setReason(x)}
              className={`h-8 rounded-full border px-3 text-xs font-medium ${
                reason === x
                  ? "border-[#18171D] bg-[#18171D] text-white"
                  : "border-[#E2E0E6] bg-white text-[#353241]"
              }`}
            >
              {x}
            </button>
          ))}
        </div>

        <p className="mt-4 text-xs font-semibold">
          Message for {first} <span className="font-normal text-neutral-400">(optional)</span>
        </p>
        <p className="mt-0.5 text-xs text-neutral-500">{first} will see this. A short note on why helps.</p>
        <div className="relative mt-2">
          <textarea
            autoFocus
            value={msg}
            maxLength={300}
            onChange={(e) => setMsg(e.target.value)}
            rows={3}
            placeholder={`e.g. "So sorry ${first}, I'm travelling that day — would love to chat another time!"`}
            className="w-full resize-none rounded-lg border border-[#E2E0E6] p-3 pb-6 text-sm outline-none placeholder:text-neutral-400 focus:border-[#18171D]"
          />
          <span className="absolute bottom-2 right-3 text-xs text-neutral-400">{msg.length} / 300</span>
        </div>

        <label className="mt-3 flex items-start gap-2">
          <input
            type="checkbox"
            checked={sendLink}
            onChange={(e) => setSendLink(e.target.checked)}
            className="mt-0.5 size-4 accent-[#18171D]"
          />
          <span>
            <span className="block text-sm font-semibold">Send my booking link so {first} can pick another time</span>
            <span className="block text-xs text-neutral-500">They'll see your open times for the next 30 days.</span>
          </span>
        </label>

        <div className="mt-3 flex items-center gap-2 rounded-lg bg-[#F4F5F9] px-3 py-2.5 text-xs text-neutral-500">
          <Icon name="wallet" size={13} />
          {first} gets {r.pron || "their"} {inr(r.price)} back automatically. The slot opens up for others.
        </div>

        <div className="mt-4 flex justify-end gap-3">
          <button
            onClick={onClose}
            className="h-9 rounded-lg border border-[#E2E0E6] bg-white px-4 text-sm font-semibold shadow-sm"
          >
            Cancel
          </button>
          <button
            onClick={() => onConfirm(r)}
            className="h-9 rounded-lg bg-[#D94848] px-4 text-sm font-semibold text-white"
          >
            Decline request
          </button>
        </div>
      </div>
    </Modal>
  );
}