import { useState } from 'react';
import LanguageOutlined from '@mui/icons-material/LanguageOutlined';
import EditOutlined from '@mui/icons-material/EditOutlined';
import AutoAwesomeOutlined from '@mui/icons-material/AutoAwesomeOutlined';

const COLORS = ['#5b3df5', '#111111', '#16a34a', '#f97316', '#ef4444'];
const FONTS = [
  { name: 'Inter', css: 'Inter, sans-serif' },
  { name: 'Playfair', css: 'Georgia, serif' },
  { name: 'Mono', css: '"Courier New", monospace' },
  { name: 'Rounded', css: '"Trebuchet MS", sans-serif' },
];
const TIPS = [
  [LanguageOutlined, 'Add your own domain on a paid plan'],
  [EditOutlined, 'Edit your content any time from the dashboard'],
  [AutoAwesomeOutlined, 'Replace the demo content with your own'],
];

export default function Website({ user, onBack }) {
  const [color, setColor] = useState(COLORS[0]);
  const [font, setFont] = useState(FONTS[0]);
  const name = `${user.first || 'Aanya'} ${user.last || 'Rajpoot'}`;

  return (
    <div className="min-h-screen bg-white px-6 py-8">
      <div className="mx-auto max-w-5xl">
        <h1 className="text-center text-lg font-semibold text-slate-800">Here's your website</h1>
        <p className="mt-1 text-center text-xs text-neutral-500">
          Preview and customize it now. You can always change it later.
        </p>

        <div className="mt-6 grid gap-4 md:grid-cols-[1fr_260px]">
          {/* Preview */}
          <div className="overflow-hidden rounded-xl border border-neutral-200 bg-white shadow-sm" style={{ fontFamily: font.css }}>
            <div className="flex items-center gap-3 border-b border-neutral-100 bg-neutral-50 px-3 py-2">
              <div className="flex gap-1.5">
                {[0, 1, 2].map((i) => <i key={i} className="size-2 rounded-full bg-neutral-300" />)}
              </div>
              <span className="rounded-md bg-white px-3 py-0.5 text-xs text-neutral-500">
                creators.app/{user.username || 'you'}
              </span>
            </div>

            <div className="grid gap-4 p-4 md:grid-cols-[190px_1fr]">
              <div>
                <div className="h-48 overflow-hidden rounded-xl bg-neutral-200">
                  {user.photo && <img src={user.photo} alt="" className="size-full object-cover" />}
                </div>
                <p className="mt-2 text-sm font-semibold text-neutral-900">{name}</p>
                <p className="text-xs text-neutral-500">@{user.username || 'you'}</p>
                <button className="mt-3 h-8 w-full rounded-lg text-xs font-semibold text-white" style={{ background: color }}>
                  Follow
                </button>
                {['Instagram', 'YouTube', 'Website'].map((l) => (
                  <div key={l} className="mt-2 rounded-lg border border-neutral-200 px-3 py-1.5 text-xs text-neutral-600">{l}</div>
                ))}
              </div>

              <div>
                <div className="rounded-xl p-4 text-white" style={{ background: color }}>
                  <p className="text-sm font-semibold">Join my newsletter</p>
                  <p className="mt-1 text-xs opacity-80">Weekly tips, straight to your inbox.</p>
                  <div className="mt-3 inline-block rounded-md bg-white px-3 py-1 text-xs font-semibold text-neutral-900">Subscribe</div>
                </div>
                <div className="mt-3 grid grid-cols-2 gap-3">
                  {[0, 1, 2, 3].map((i) => <div key={i} className="h-28 rounded-lg bg-neutral-200" />)}
                </div>
              </div>
            </div>
          </div>

          {/* Customize */}
          <aside>
            <div className="rounded-xl border border-neutral-200 bg-white p-4">
              <h3 className="text-sm font-semibold text-slate-800">Make it yours</h3>
              <p className="mb-2 mt-3 text-xs text-neutral-500">Color</p>
              <div className="flex gap-2.5">
                {COLORS.map((c) => (
                  <button
                    key={c} aria-label={c} onClick={() => setColor(c)}
                    className={`size-6 rounded-full ${c === color ? 'outline outline-2 outline-offset-2' : ''}`}
                    style={{ background: c, outlineColor: c }}
                  />
                ))}
              </div>
              <p className="mb-2 mt-4 text-xs text-neutral-500">Font</p>
              <div className="flex flex-col gap-2">
                {FONTS.map((f) => (
                  <button
                    key={f.name} onClick={() => setFont(f)}
                    className={`flex items-center gap-3 rounded-lg border px-3 py-2 text-left text-sm ${
                      f.name === font.name ? 'border-neutral-900 bg-neutral-100' : 'border-neutral-200 bg-white'
                    }`}
                  >
                    <span className="text-base" style={{ fontFamily: f.css }}>Aa</span>{f.name}
                  </button>
                ))}
              </div>
            </div>

            <ul className="mt-3 flex flex-col gap-2 rounded-xl border border-neutral-200 bg-white p-4">
              {TIPS.map(([Icon, text]) => (
                <li key={text} className="flex items-start gap-2 text-xs text-neutral-600">
                  <Icon sx={{ fontSize: 14 }} className="mt-0.5 text-neutral-400" />{text}
                </li>
              ))}
            </ul>
          </aside>
        </div>

        <div className="mt-5 flex gap-3">
          <button className="h-9 rounded-lg bg-accent px-4 text-sm font-semibold text-white">
            Continue building my website
          </button>
          <button onClick={onBack} className="h-9 rounded-lg bg-neutral-100 px-4 text-sm font-semibold text-neutral-800">
            Go to dashboard
          </button>
        </div>
      </div>
    </div>
  );
}