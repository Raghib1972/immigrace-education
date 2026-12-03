import { Link } from "react-router-dom";

/** Required privacy consent + separate optional marketing opt-in. Neither is ever pre-ticked. */
export const ConsentFields = ({ consent, marketing, onConsent, onMarketing, error, id = "lead" }) => (
  <div className="space-y-2.5 pt-1">
    <label className="flex items-start gap-2.5 text-sm text-brand-ink" htmlFor={`${id}-consent`}>
      <input id={`${id}-consent`} type="checkbox" checked={consent} onChange={(e) => onConsent(e.target.checked)} aria-invalid={!!error}
        className="mt-1 w-4 h-4 accent-[#102D59]" />
      <span>I agree that Immigrace may contact me about this request. See our <Link to="/privacy" className="underline">Privacy Policy</Link>.</span>
    </label>
    {error && <p className="text-xs text-red-600">{error}</p>}
    <label className="flex items-start gap-2.5 text-sm text-brand-muted" htmlFor={`${id}-marketing`}>
      <input id={`${id}-marketing`} type="checkbox" checked={marketing} onChange={(e) => onMarketing(e.target.checked)} className="mt-1 w-4 h-4 accent-[#102D59]" />
      <span>Optional: send me study and test-preparation updates on WhatsApp or email.</span>
    </label>
  </div>
);

/** Hidden trap for bots. Real visitors never see or fill it. */
export const Honeypot = ({ value, onChange }) => (
  <div className="absolute -left-[9999px]" aria-hidden="true">
    <label>Website<input tabIndex={-1} autoComplete="off" value={value} onChange={(e) => onChange(e.target.value)} /></label>
  </div>
);
