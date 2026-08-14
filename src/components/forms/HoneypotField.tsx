type HoneypotFieldProps = {
  id: string;
  value: string;
  onChange: (value: string) => void;
};

/**
 * Spam honeypot — off-screen for users, ignored by assistive tech,
 * still present in the DOM for basic bots.
 */
export function HoneypotField({ id, value, onChange }: HoneypotFieldProps) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute left-0 top-0 -z-10 h-px w-px overflow-hidden opacity-0"
    >
      <label htmlFor={id}>Company website</label>
      <input
        id={id}
        name="companyWebsite"
        type="text"
        tabIndex={-1}
        autoComplete="off"
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
    </div>
  );
}
