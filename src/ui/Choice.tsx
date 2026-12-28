type Option<T extends string> = { value: T; label: string; text: string; note?: string }

type Props<T extends string> = {
  name: string
  legend: string
  lead?: string
  options: Option<T>[]
  value: T | null
  onChange: (value: T) => void
}

export function Choice<T extends string>({ name, legend, lead, options, value, onChange }: Props<T>) {
  return (
    <fieldset className="choice">
      <legend>{legend}</legend>
      {lead && <p className="muted">{lead}</p>}
      {options.map((option) => (
        <label key={option.value}>
          <input type="radio" name={name} checked={value === option.value} onChange={() => onChange(option.value)} />
          <strong>{option.label}</strong>
          <span>{option.text}</span>
          {option.note && <em>{option.note}</em>}
        </label>
      ))}
    </fieldset>
  )
}
