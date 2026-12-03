import type { ControlSize } from './button'
import { useId, useState } from 'react'
import type { ComponentProps, ReactNode } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faChevronDown, faChevronRight, faChevronUp } from '@fortawesome/free-solid-svg-icons'

export function TextField({ label, className = '', controlSize = 'lg', ...props }: Omit<ComponentProps<'input'>, 'type'> & { label: string; controlSize?: ControlSize }) {
  return <label className="desktop-field-label">{label}<input {...props} type="text" data-size={controlSize} className={`desktop-text-input desktop-field-control ${className}`}/></label>
}

export function Stepper({ label, value, min, max, variant = 'inside', onChange, incrementLabel, decrementLabel, size = 'md' }: {
  size?: ControlSize
  incrementLabel?: string
  decrementLabel?: string
  label: string
  value: number
  min: number
  max: number
  variant?: 'none' | 'inside' | 'outside'
  onChange: (value: number) => void
}) {
  return <div className="desktop-stepper" data-size={size} data-variant={variant} role="group" aria-label={label}>
    {variant !== 'none' && <output aria-label={label}>{value}</output>}
    <div className="desktop-stepper-arrows">
      <button type="button" aria-label={incrementLabel ?? label + '：增加'} disabled={value >= max} onClick={() => onChange(Math.min(max, value + 1))}><FontAwesomeIcon icon={faChevronUp} aria-hidden="true"/></button>
      <button type="button" aria-label={decrementLabel ?? label + '：减少'} disabled={value <= min} onClick={() => onChange(Math.max(min, value - 1))}><FontAwesomeIcon icon={faChevronDown} aria-hidden="true"/></button>
    </div>
  </div>
}

export function ProgressIndicator({ label, value }: { label: string; value?: number }) {
  return <progress className="desktop-progress" aria-label={label} max={100} value={value}/>
}

export function DisclosureControl({ label, children }: { label: string; children: ReactNode }) {
  const [open, setOpen] = useState(false)
  const id = useId()
  return <div className="desktop-disclosure">
    <button type="button" aria-expanded={open} aria-controls={id} onClick={() => setOpen(previous => !previous)}>
      <FontAwesomeIcon icon={faChevronRight} aria-hidden="true"/>{label}
    </button>
    <div id={id} hidden={!open}>{children}</div>
  </div>
}
