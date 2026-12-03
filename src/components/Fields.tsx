import { useState } from 'react'
import { ChevronDown } from 'lucide-react'

interface NumberFieldProps {
  id: string
  label: string
  value: number
  onChange: (value: number) => void
  prefix?: string
  suffix?: string
  hint?: string
  error?: string
  disabled?: boolean
}

export function NumberField({
  id,
  label,
  value,
  onChange,
  prefix,
  suffix,
  hint,
  error,
  disabled,
}: NumberFieldProps) {
  const [focused, setFocused] = useState(false)
  const [draft, setDraft] = useState('')
  const display = focused
    ? draft
    : Number.isFinite(value)
      ? value.toLocaleString('en-AU', { maximumFractionDigits: 2 })
      : ''
  return (
    <div>
      <label className="field-label" htmlFor={id}>
        {label}
      </label>
      <div className={`number-field ${error ? 'field-invalid' : ''}`}>
        {prefix && <span className="input-affix">{prefix}</span>}
        <input
          id={id}
          type="text"
          inputMode="decimal"
          value={display}
          disabled={disabled}
          aria-invalid={Boolean(error)}
          aria-describedby={
            error ? `${id}-error` : hint ? `${id}-hint` : undefined
          }
          onFocus={() => {
            setDraft(
              Number.isFinite(value)
                ? value.toLocaleString('en-AU', { maximumFractionDigits: 2 })
                : '',
            )
            setFocused(true)
          }}
          onBlur={() => setFocused(false)}
          onChange={(event) => {
            const text = event.target.value.replace(/,/g, '')
            if (text === '' || /^-?\d*\.?\d*$/.test(text)) {
              setDraft(event.target.value)
              onChange(
                text === '' || text === '-' || text === '.' || text === '-.'
                  ? Number.NaN
                  : Number(text),
              )
            }
          }}
        />
        {suffix && <span className="input-affix suffix">{suffix}</span>}
      </div>
      {error ? (
        <p className="field-error" id={`${id}-error`}>
          {error}
        </p>
      ) : (
        hint && (
          <p className="field-hint" id={`${id}-hint`}>
            {hint}
          </p>
        )
      )}
    </div>
  )
}

interface ToggleProps {
  id: string
  label: string
  description?: string
  checked: boolean
  onChange: (checked: boolean) => void
}

export function Toggle({
  id,
  label,
  description,
  checked,
  onChange,
}: ToggleProps) {
  return (
    <div className="toggle-row">
      <div>
        <label htmlFor={id} className="toggle-label">
          {label}
        </label>
        {description && <p className="toggle-description">{description}</p>}
      </div>
      <button
        id={id}
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={label}
        onClick={() => onChange(!checked)}
        className={`toggle ${checked ? 'on' : ''}`}
      >
        <span />
      </button>
    </div>
  )
}

export function SelectField({
  id,
  label,
  value,
  onChange,
  children,
}: {
  id: string
  label: string
  value: string
  onChange: (value: string) => void
  children: React.ReactNode
}) {
  return (
    <div>
      <label htmlFor={id} className="field-label">
        {label}
      </label>
      <div className="select-wrap">
        <select
          id={id}
          value={value}
          onChange={(e) => onChange(e.target.value)}
        >
          {children}
        </select>
        <ChevronDown size={16} aria-hidden="true" />
      </div>
    </div>
  )
}
