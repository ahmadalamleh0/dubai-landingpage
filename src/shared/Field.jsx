// Label + control + error message, wired for accessibility. Pages pass their
// own CSS-module classes via `s` so every brand styles its fields its own way.
// Expected class names on `s`: field, label, optional, control, error.
export default function Field({ s, formId, field, label, optional, error, as = 'input', children, ...controlProps }) {
  const id = `${formId}-${field}`;
  const Control = as;
  return (
    <div className={s.field}>
      <label className={s.label} htmlFor={id}>
        {label}
        {optional && <span className={s.optional}> (optional)</span>}
      </label>
      <Control id={id} className={s.control} {...controlProps}>
        {children}
      </Control>
      {error && (
        <p className={s.error} id={`${id}-error`}>
          {error}
        </p>
      )}
    </div>
  );
}
