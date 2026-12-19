import { useState, useRef } from "react";

import AddIcon from "@mui/icons-material/Add";
import PersonOutlined from "@mui/icons-material/PersonOutlined";
import ImageOutlined from "@mui/icons-material/ImageOutlined";
import WarningAmberOutlined from "@mui/icons-material/WarningAmberOutlined";
import CloudUploadOutlined from "@mui/icons-material/CloudUploadOutlined";

import Landing from "../components/Landing.jsx";
import Modal from "../components/Modal.jsx";
import { Field, ErrorMsg } from "../components/Field.jsx";
import { TAKEN_USERNAMES, MAX_IMAGE_BYTES } from "../utils/validate.js";

const SIZE = 320;
const RING = 288;

// --------------------------------------------------
// PHOTO CROP MODAL
// --------------------------------------------------

function CropModal({ src, onCancel, onSave }) {
  const [zoom, setZoom] = useState(1);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [nat, setNat] = useState({ w: 1, h: 1 });
  const [imageReady, setImageReady] = useState(false);

  const drag = useRef(null);

  const base = SIZE / Math.min(nat.w, nat.h);
  const scale = base * zoom;

  const clamp = (p, z = zoom) => {
    const sc = base * z;

    const mx = Math.max(0, (nat.w * sc - RING) / 2);
    const my = Math.max(0, (nat.h * sc - RING) / 2);

    return {
      x: Math.min(mx, Math.max(-mx, p.x)),
      y: Math.min(my, Math.max(-my, p.y)),
    };
  };

  const handleZoom = (value) => {
    setZoom(value);
    setPos((p) => clamp(p, value));
  };

  const handleSave = () => {
    if (!imageReady) return;

    const img = new Image();

    img.onload = () => {
      try {
        const canvas = document.createElement("canvas");

        canvas.width = 320;
        canvas.height = 320;

        const ctx = canvas.getContext("2d");

        if (!ctx) {
          throw new Error("Canvas unavailable");
        }

        const side = RING / scale;

        const sx = img.width / 2 - pos.x / scale - side / 2;
        const sy = img.height / 2 - pos.y / scale - side / 2;

        ctx.drawImage(img, sx, sy, side, side, 0, 0, 320, 320);

        onSave(canvas.toDataURL("image/jpeg", 0.9));
      } catch {
        onCancel();
      }
    };

    img.onerror = onCancel;
    img.src = src;
  };

  return (
    <Modal open onClose={onCancel} width={390}>
      <div className="text-center">
        <h2 className="text-base font-semibold text-slate-800">
          Crop your photo
        </h2>

        <p className="mt-1.5 text-xs text-neutral-500">
          Drag to reposition and use the slider to zoom.
        </p>
      </div>

      <div
        className="relative mx-auto mt-5 touch-none overflow-hidden rounded-xl bg-stone-100"
        style={{
          width: SIZE,
          height: SIZE,
          maxWidth: "100%",
        }}
        onPointerDown={(e) => {
          if (!imageReady) return;

          e.currentTarget.setPointerCapture(e.pointerId);

          drag.current = {
            sx: e.clientX,
            sy: e.clientY,
            ox: pos.x,
            oy: pos.y,
          };
        }}
        onPointerMove={(e) => {
          if (!drag.current) return;

          const d = drag.current;

          setPos(
            clamp({
              x: d.ox + e.clientX - d.sx,
              y: d.oy + e.clientY - d.sy,
            }),
          );
        }}
        onPointerUp={() => {
          drag.current = null;
        }}
        onPointerCancel={() => {
          drag.current = null;
        }}
      >
        <img
          src={src}
          alt="Photo crop preview"
          draggable={false}
          onLoad={(e) => {
            setNat({
              w: e.target.naturalWidth,
              h: e.target.naturalHeight,
            });
            setImageReady(true);
          }}
          onError={() => onCancel()}
          className="absolute max-w-none select-none"
          style={{
            width: nat.w * scale,
            height: nat.h * scale,
            left: SIZE / 2 - (nat.w * scale) / 2 + pos.x,
            top: SIZE / 2 - (nat.h * scale) / 2 + pos.y,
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
        <ImageOutlined sx={{ fontSize: 16 }} />

        <input
          type="range"
          min="1"
          max="3"
          step="0.01"
          value={zoom}
          onChange={(e) => handleZoom(Number(e.target.value))}
          className="h-1 w-full cursor-pointer accent-neutral-900"
        />

        <ImageOutlined sx={{ fontSize: 22 }} />
      </div>

      <div className="mt-5 flex gap-3">
        <button
          type="button"
          onClick={onCancel}
          className="h-9 w-full rounded-lg border border-neutral-200 bg-white text-sm font-semibold text-neutral-700 transition hover:bg-neutral-50"
        >
          Cancel
        </button>

        <button
          type="button"
          onClick={handleSave}
          disabled={!imageReady}
          className="h-9 w-full rounded-lg bg-neutral-900 text-sm font-semibold text-white transition hover:bg-neutral-700 disabled:cursor-not-allowed disabled:opacity-50"
        >
          Save Photo
        </button>
      </div>
    </Modal>
  );
}

// --------------------------------------------------
// UPLOAD FAILED MODAL
// --------------------------------------------------

function UploadFailed({ onCancel, onRetry }) {
  return (
    <Modal open onClose={onCancel} width={340}>
      <div className="text-center">
        <h2 className="text-base font-semibold text-slate-800">
          Upload failed
        </h2>

        <p className="mt-1.5 text-xs text-neutral-500">
          We couldn't upload your photo. Please try again.
        </p>
      </div>

      <div className="mt-5 grid h-52 place-items-center rounded-xl border border-dashed border-neutral-300 bg-stone-100">
        <div className="flex flex-col items-center gap-2">
          <span className="grid size-11 place-items-center rounded-full bg-white text-neutral-500">
            <CloudUploadOutlined sx={{ fontSize: 23 }} />
          </span>

          <span className="text-xs font-medium text-neutral-600">
            Upload failed
          </span>
        </div>
      </div>

      <div className="mt-5 flex gap-3">
        <button
          type="button"
          onClick={onCancel}
          className="h-9 w-full rounded-lg border border-neutral-200 bg-white text-xs font-semibold text-neutral-600 hover:bg-neutral-50"
        >
          Cancel
        </button>

        <button
          type="button"
          onClick={onRetry}
          className="h-9 w-full rounded-lg bg-[#18171D] text-xs font-semibold text-white hover:bg-neutral-700"
        >
          Try Again
        </button>
      </div>
    </Modal>
  );
}

// --------------------------------------------------
// LABEL
// --------------------------------------------------

const Label = ({ children }) => (
  <label className="mb-1.5 block text-left text-xs font-medium text-neutral-700">
    {children}
  </label>
);

// --------------------------------------------------
// PROFILE COMPLETION
// --------------------------------------------------

export default function Profile({ user, setUser, onDone }) {
  const [raw, setRaw] = useState(null);

  const [failed, setFailed] = useState(false);
  const [photoErr, setPhotoErr] = useState("");
  const [touched, setTouched] = useState(false);

  const [nameErr, setNameErr] = useState("");

  const file = useRef(null);

  const username = user.username || "";
  const first = user.first || "";
  const last = user.last || "";

  const ready =
    first.trim().length > 0 && last.trim().length > 0 && username.length >= 3;

  // ------------------------------------------------
  // USER INPUT
  // ------------------------------------------------

  const updateField = (key) => (e) => {
    setUser({
      ...user,
      [key]: e.target.value,
    });
  };

  // ------------------------------------------------
  // PHOTO VALIDATION
  // ------------------------------------------------

  const photoError =
    photoErr || (touched && !user.photo ? "A profile photo is required." : "");

  const pick = (e) => {
    const selectedFile = e.target.files?.[0];

    e.target.value = "";

    if (!selectedFile) return;

    setPhotoErr("");
    setTouched(false);

    // Invalid file type
    if (!["image/png", "image/jpeg"].includes(selectedFile.type)) {
      setPhotoErr("Invalid file. Please upload a PNG or JPG image.");
      return;
    }

    // File size validation
    if (selectedFile.size > MAX_IMAGE_BYTES) {
      setPhotoErr("This file is too large. Please use a PNG or JPG under 5MB.");
      return;
    }

    // Read image
    const reader = new FileReader();

    reader.onerror = () => {
      setFailed(true);
    };

    reader.onload = () => {
      const image = new Image();

      image.onload = () => {
        setRaw(reader.result);
      };

      image.onerror = () => {
        setFailed(true);
      };

      image.src = reader.result;
    };

    reader.readAsDataURL(selectedFile);
  };

  // ------------------------------------------------
  // USERNAME SUGGESTIONS
  // ------------------------------------------------

  const suggestions = [`${username}1`, `${username}_`, `${username}22`];

  const isUsernameTaken = TAKEN_USERNAMES.some(
    (name) => name.toLowerCase() === username.toLowerCase(),
  );

  // ------------------------------------------------
  // SUBMIT PROFILE
  // ------------------------------------------------

  const submit = () => {
    setTouched(true);
    setNameErr("");

    if (!first.trim() || !last.trim()) {
      return;
    }

    if (username.length < 3) {
      setNameErr("Username must contain at least 3 characters.");
      return;
    }

    if (isUsernameTaken) {
      setNameErr(`@${username} is already taken.`);
      return;
    }

    if (!user.photo) {
      return;
    }

    onDone();
  };

  // ------------------------------------------------
  // SELECT USERNAME SUGGESTION
  // ------------------------------------------------

  const chooseSuggestion = (value) => {
    setUser({
      ...user,
      username: value,
    });

    setNameErr("");
  };

  // ------------------------------------------------
  // UI
  // ------------------------------------------------

  return (
    <>
      <Landing />

      <Modal open onClose={() => {}}>
        <div className="w-full text-center">
          {/* Heading */}

          <h2 className="text-base font-semibold text-slate-800">
            Complete your profile
          </h2>

          <p className="mt-1.5 text-xs text-neutral-500">
            This is how fans will see you.
          </p>

          {/* Profile Picture */}

          <button
            type="button"
            aria-label="Upload profile picture"
            onClick={() => file.current?.click()}
            className={`relative mx-auto mt-5 flex size-14 items-center justify-center rounded-full bg-neutral-100 text-neutral-400 transition hover:bg-neutral-200 ${
              photoError ? "ring-2 ring-red-400" : ""
            }`}
          >
            {user.photo ? (
              <img
                src={user.photo}
                alt="Profile"
                className="size-full rounded-full object-cover"
              />
            ) : (
              <PersonOutlined sx={{ fontSize: 25 }} />
            )}

            <span className="absolute -bottom-0.5 -right-0.5 grid size-4.5 place-items-center rounded-full bg-neutral-900 text-white">
              <AddIcon sx={{ fontSize: 12 }} />
            </span>
          </button>

          <input
            ref={file}
            type="file"
            accept="image/png,image/jpeg"
            hidden
            onChange={pick}
          />

          {/* Profile Name */}

          {user.photo && (
            <p className="mt-2 text-xs font-semibold text-neutral-700">
              {first} {last}
            </p>
          )}

          {/* Photo Error */}

          {photoError && (
            <div className="mt-2 flex items-center justify-center gap-1 text-left text-[11px] font-medium text-red-500">
              <WarningAmberOutlined sx={{ fontSize: 13 }} />
              <span>{photoError}</span>
            </div>
          )}

          {/* First and Last Name */}

          <div className="mt-5 grid grid-cols-2 gap-3">
            <div>
              <Label>First Name</Label>

              <Field
                placeholder="First name"
                value={first}
                onChange={updateField("first")}
              />
            </div>

            <div>
              <Label>Last Name</Label>

              <Field
                placeholder="Last name"
                value={last}
                onChange={updateField("last")}
              />
            </div>
          </div>

          {/* Username */}

          <div className="mt-4">
            <Label>Username</Label>

            <Field
              placeholder="Choose a username"
              value={username}
              error={nameErr}
              onChange={(e) => {
                const value = e.target.value
                  .replace(/[^a-z0-9]/gi, "")
                  .toLowerCase();

                setUser({
                  ...user,
                  username: value,
                });

                setNameErr("");
              }}
            />

            {/* Username Error */}

            {nameErr && (
              <>
                <ErrorMsg className="mt-1">{nameErr}</ErrorMsg>

                {isUsernameTaken && (
                  <div className="mt-2 flex flex-wrap items-center gap-2 text-left">
                    <span className="text-xs text-neutral-500">Try:</span>

                    {suggestions.map((suggestion) => (
                      <button
                        key={suggestion}
                        type="button"
                        onClick={() => chooseSuggestion(suggestion)}
                        className="rounded-md border border-neutral-200 bg-neutral-50 px-2 py-1 text-xs font-medium text-neutral-700 transition hover:border-neutral-400 hover:bg-neutral-100"
                      >
                        {suggestion}
                      </button>
                    ))}
                  </div>
                )}
              </>
            )}

            {/* Profile URL */}

            <p className="mt-2 text-center text-xs text-neutral-400">
              creators.app/{username || "username"}
            </p>
          </div>

          {/* Continue */}

          <button
            type="button"
            disabled={!ready}
            onClick={submit}
            className={`mt-5 h-9 w-full rounded-lg text-sm font-semibold transition ${
              !ready
                ? "cursor-not-allowed bg-neutral-200 text-neutral-400"
                : photoError
                  ? "bg-[#8E8C96] text-white hover:bg-[#77757F]"
                  : "bg-accent text-white hover:bg-[#4930D0]"
            }`}
          >
            Continue
          </button>
        </div>
      </Modal>

      {/* Crop Photo */}

      {raw && (
        <CropModal
          src={raw}
          onCancel={() => setRaw(null)}
          onSave={(photo) => {
            setUser({
              ...user,
              photo,
            });

            setRaw(null);
            setPhotoErr("");
            setTouched(false);
          }}
        />
      )}

      {/* Upload Failed */}

      {failed && (
        <UploadFailed
          onCancel={() => setFailed(false)}
          onRetry={() => {
            setFailed(false);
            file.current?.click();
          }}
        />
      )}
    </>
  );
}
