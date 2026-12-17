import { useState, useRef } from "react";
import AddIcon from "@mui/icons-material/Add";
import PersonOutlined from "@mui/icons-material/PersonOutlined";
import ImageOutlined from "@mui/icons-material/ImageOutlined";
import WarningAmber from "@mui/icons-material/WarningAmber";
import Landing from "../components/Landing.jsx";
import Modal from "../components/Modal.jsx";
import { Field, ErrorMsg } from "../components/Field.jsx";
import { TAKEN_USERNAMES, MAX_IMAGE_BYTES } from "../utils/validate.js";

const SIZE = 320; // crop box
const RING = 288; // circle diameter

function CropModal({ src, onCancel, onSave }) {
  const [zoom, setZoom] = useState(1);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [nat, setNat] = useState({ w: 1, h: 1 });
  const drag = useRef(null);

  const base = SIZE / Math.min(nat.w, nat.h);
  const s = base * zoom;

  const clamp = (p, z = zoom) => {
    const sc = base * z;
    const mx = Math.max(0, (nat.w * sc - RING) / 2);
    const my = Math.max(0, (nat.h * sc - RING) / 2);
    return {
      x: Math.min(mx, Math.max(-mx, p.x)),
      y: Math.min(my, Math.max(-my, p.y)),
    };
  };

  const onZoom = (z) => {
    setZoom(z);
    setPos((p) => clamp(p, z));
  };

  const save = () => {
    const img = new Image();
    img.onload = () => {
      const c = document.createElement("canvas");
      c.width = c.height = 320;
      const side = RING / s;
      const sx = img.width / 2 - pos.x / s - side / 2;
      const sy = img.height / 2 - pos.y / s - side / 2;
      c.getContext("2d").drawImage(img, sx, sy, side, side, 0, 0, 320, 320);
      onSave(c.toDataURL("image/jpeg", 0.92));
    };
    img.src = src;
  };

  return (
    <Modal open onClose={onCancel}>
      <h2 className="text-base font-semibold text-slate-800">
        Crop your photo
      </h2>
      <p className="mt-1.5 text-xs text-neutral-500">
        Drag to reposition and use the slider to zoom.
      </p>

      <div
        className="relative mx-auto mt-5 touch-none overflow-hidden rounded-xl bg-neutral-900"
        style={{ width: SIZE, height: SIZE, maxWidth: "100%" }}
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId);
          drag.current = { sx: e.clientX, sy: e.clientY, ox: pos.x, oy: pos.y };
        }}
        onPointerMove={(e) => {
          if (!drag.current) return;
          const d = drag.current;
          setPos(
            clamp({ x: d.ox + e.clientX - d.sx, y: d.oy + e.clientY - d.sy }),
          );
        }}
        onPointerUp={() => (drag.current = null)}
      >
        <img
          src={src}
          alt=""
          draggable={false}
          onLoad={(e) =>
            setNat({ w: e.target.naturalWidth, h: e.target.naturalHeight })
          }
          className="absolute max-w-none select-none"
          style={{
            width: nat.w * s,
            height: nat.h * s,
            left: SIZE / 2 - (nat.w * s) / 2 + pos.x,
            top: SIZE / 2 - (nat.h * s) / 2 + pos.y,
          }}
        />
        <span
          className="pointer-events-none absolute rounded-full border-2 border-white"
          style={{
            inset: (SIZE - RING) / 2,
            boxShadow: "0 0 0 999px rgba(0,0,0,.55)",
          }}
        />
      </div>

      <div className="mt-4 flex items-center gap-3 text-neutral-400">
        <ImageOutlined sx={{ fontSize: 14 }} />
        <input
          type="range"
          min="1"
          max="3"
          step="0.01"
          value={zoom}
          onChange={(e) => onZoom(+e.target.value)}
          className="h-1 w-full accent-neutral-900"
        />
        <ImageOutlined sx={{ fontSize: 22 }} />
      </div>

      <div className="mt-5 flex gap-3">
        <button
          onClick={onCancel}
          className="h-9 w-full rounded-lg border border-neutral-200 bg-white text-sm font-semibold text-neutral-800"
        >
          Cancel
        </button>
        <button
          onClick={save}
          className="h-9 w-full rounded-lg bg-neutral-900 text-sm font-semibold text-white"
        >
          Save Photo
        </button>
      </div>
    </Modal>
  );
}

// 3f: Crop Photo (Upload Failed)
function UploadFailed({ onCancel, onRetry }) {
  return (
    <Modal open onClose={onCancel} width={340}>
      <h2 className="text-base font-semibold text-slate-800">Upload failed</h2>
      <p className="mt-1.5 text-xs text-neutral-500">
        Check your connection and try again.
      </p>

      <div className="mt-5 grid h-60 place-items-center rounded-xl bg-stone-100">
        <div className="flex flex-col items-center gap-2">
          <span className="grid size-10 place-items-center rounded-full bg-white text-neutral-700">
            <WarningAmber sx={{ fontSize: 20 }} />
          </span>
          <span className="text-xs font-medium text-neutral-600">
            Upload failed
          </span>
        </div>
      </div>

      <div className="mt-5 flex items-center gap-3">
        <button
          onClick={onCancel}
          className="h-9 w-full text-xs font-medium text-neutral-600"
        >
          Cancel
        </button>
        <button
          onClick={onRetry}
          className="h-9 w-full rounded-lg bg-[#18171D] text-sm font-semibold text-white"
        >
          Try Again
        </button>
      </div>
    </Modal>
  );
}

const Label = ({ children }) => (
  <label className="mb-1.5 block text-left text-xs font-medium text-neutral-700">
    {children}
  </label>
);

export default function Profile({ user, setUser, onDone }) {
  const [raw, setRaw] = useState(null);
  const [failed, setFailed] = useState(false);
  const [photoErr, setPhotoErr] = useState("");
  const [touched, setTouched] = useState(false);
  const [nameErr, setNameErr] = useState("");
  const file = useRef();

  const set = (k) => (e) => setUser({ ...user, [k]: e.target.value });
  const ready = user.first && user.last && user.username.length >= 3;

  // Photo error: upload problems first, otherwise "required" after pressing Continue
  const photoError =
    photoErr || (touched && !user.photo ? "A profile photo is required" : "");

  const pick = (e) => {
    const f = e.target.files[0];
    e.target.value = "";
    if (!f) return;
    setPhotoErr("");

    if (!["image/png", "image/jpeg"].includes(f.type)) {
      setPhotoErr("Invalid file. Please use a PNG or JPG under 5MB.");
      return;
    }
    if (f.size > MAX_IMAGE_BYTES) {
      setPhotoErr("This file is too large. Please use a PNG or JPG under 5MB.");
      return;
    }

    const r = new FileReader();
    r.onerror = () => setFailed(true);
    r.onload = () => {
      const img = new Image();
      img.onload = () => setRaw(r.result);
      img.onerror = () => setFailed(true); // corrupt or unreadable image
      img.src = r.result;
    };
    r.readAsDataURL(f);
  };

  const suggestions = [
    `${user.username}1`,
    `${user.username}_`,
    `${user.username}22`,
  ];

  const submit = () => {
    if (TAKEN_USERNAMES.includes(user.username)) {
      setNameErr(`@${user.username} is already taken.`);
      return;
    }
    if (!user.photo) {
      setTouched(true); // shows "A profile photo is required"
      return;
    }
    onDone();
  };

  return (
    <>
      <Landing />
      <Modal open onClose={() => {}}>
        <h2 className="text-base font-semibold text-slate-800">
          Complete your profile
        </h2>
        <p className="mt-1.5 text-xs text-neutral-500">
          This is how fans will see you.
        </p>

        <button
          type="button"
          aria-label="Upload photo"
          onClick={() => file.current.click()}
          className={`relative mx-auto mt-5 flex size-14 items-center justify-center rounded-full bg-neutral-100 text-neutral-400 ${
            photoError ? "ring-2 ring-red-500" : ""
          }`}
        >
          {user.photo ? (
            <img
              src={user.photo}
              alt=""
              className="size-full rounded-full object-cover"
            />
          ) : (
            <PersonOutlined />
          )}
          <span className="absolute -bottom-0.5 -right-0.5 grid size-4.5 place-items-center rounded-full bg-neutral-900 text-white">
            <AddIcon sx={{ fontSize: 12 }} />
          </span>
        </button>
        <input
          ref={file}
          type="file"
          accept="image/*"
          hidden
          onChange={pick}
        />

        {user.photo && (
          <p className="mt-1.5 text-xs font-medium text-neutral-700">
            {user.first} {user.last}
          </p>
        )}
        {photoError && (
          <ErrorMsg className="justify-center">{photoError}</ErrorMsg>
        )}

        <div className="mt-5 grid grid-cols-2 gap-3">
          <div>
            <Label>First Name</Label>
            <Field
              placeholder="First name"
              value={user.first}
              onChange={set("first")}
            />
          </div>
          <div>
            <Label>Last Name</Label>
            <Field
              placeholder="Last name"
              value={user.last}
              onChange={set("last")}
            />
          </div>
        </div>

        <div className="mt-4">
          <Label>Username</Label>
          <Field
            placeholder="Choose a username"
            value={user.username}
            error={nameErr}
            onChange={(e) => {
              setNameErr("");
              setUser({
                ...user,
                username: e.target.value.replace(/[^a-z0-9]/gi, "").toLowerCase(),
              });
            }}
          />
          {nameErr && (
            <div className="mt-2 flex flex-wrap items-center gap-2 text-left">
              <span className="text-xs text-neutral-500">Try:</span>
              {suggestions.map((s) => (
                <button
                  key={s}
                  onClick={() => {
                    setNameErr("");
                    setUser({ ...user, username: s });
                  }}
                  className="rounded-md border border-neutral-200 bg-neutral-50 px-2 py-1 text-xs font-medium text-neutral-700"
                >
                  {s}
                </button>
              ))}
            </div>
          )}
          <p className="mt-2 text-center text-xs text-neutral-400">
            creators.app/{user.username || "username"}
          </p>
        </div>

        <button
          disabled={!ready}
          onClick={submit}
          className={`mt-5 h-9 w-full rounded-lg text-sm font-semibold text-white disabled:bg-neutral-200 disabled:text-neutral-400 ${
            photoError
              ? "bg-[#8E8C96]"
              : user.photo
                ? "bg-accent"
                : "bg-neutral-900"
          }`}
        >
          Continue
        </button>
      </Modal>

      {raw && (
        <CropModal
          src={raw}
          onCancel={() => setRaw(null)}
          onSave={(p) => {
            setUser({ ...user, photo: p });
            setRaw(null);
            setPhotoErr("");
            setTouched(false);
          }}
        />
      )}
      {failed && (
        <UploadFailed
          onCancel={() => setFailed(false)}
          onRetry={() => {
            setFailed(false);
            file.current.click();
          }}
        />
      )}
    </>
  );
}