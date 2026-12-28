type Props = { id: string; label: string; text: string }

export function Hint({ id, label, text }: Props) {
  return (
    <>
      <button type="button" className="hint-button" popoverTarget={id} aria-label={label}>
        <span aria-hidden="true">?</span>
      </button>
      <span id={id} popover="auto" className="hint">
        {text}
      </span>
    </>
  )
}
