import Icon from "./Icon.jsx";

export default function CallNotification({ kind, call, onJoin, onClose, onRemind }) {
  const live = kind === "ongoing";
  const first = call.name.split(" ")[0];
  return (
    <div className="fixed right-6 top-6 z-[1400] w-80 rounded-xl border border-[#E2E0E6] bg-white p-4 text-left shadow-xl">
      <div className="flex items-start gap-3">
        <span className="grid size-7 shrink-0 place-items-center rounded-full bg-neutral-100 text-neutral-600">
          <Icon name="video" size={14} />
        </span>
        <div className="min-w-0 flex-1">
          <p className={`flex items-center gap-1.5 text-xs tracking-widest ${live ? "text-red-600" : "text-neutral-400"}`}>
            {live && <i className="size-1.5 rounded-full bg-red-500" />}
            {live ? "LIVE NOW" : "STARTS IN 10 MIN"}
          </p>
          <p className="mt-1 text-sm font-semibold text-[#353241]">
            {live ? `${first} is waiting — your call has started` : `Your call with ${first} is coming up`}
          </p>
          <p className="mt-0.5 text-xs text-neutral-500">{call.name} · {call.type} · {call.mins} min</p>
        </div>
        <button aria-label="Dismiss" onClick={onClose} className="text-neutral-400">
          <Icon name="x" size={14} />
        </button>
      </div>
      <div className="mt-3 flex items-center justify-end gap-2">
        <button
          onClick={live ? onClose : onRemind}
          className="h-8 rounded-lg border border-[#E2E0E6] px-3 text-xs font-semibold text-[#353241]"
        >
          {live ? "Dismiss" : "Remind me in 5 min"}
        </button>
        <button
          onClick={() => onJoin(call)}
          className={`inline-flex h-8 items-center gap-1.5 rounded-lg px-4 text-xs font-semibold text-white ${live ? "bg-[#D94848]" : "bg-[#18171D]"}`}
        >
          <Icon name="video" size={14} /> {live ? "Join now" : "Open lobby"}
        </button>
      </div>
    </div>
  );
}