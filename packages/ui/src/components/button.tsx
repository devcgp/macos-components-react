import { Button as HeadlessButton } from '@headlessui/react'
import type { ComponentProps, ReactNode } from 'react'

export type ControlSize = 'sm' | 'md' | 'lg'

const buttonSizes = {
  sm: 'sm', md: 'md', lg: 'lg',
  mini: 'sm', small: 'sm', regular: 'md', large: 'lg', xl: 'lg',
} as const

type ButtonProps = ComponentProps<'button'> & {
  variant?: 'neutral' | 'accent' | 'destructive'
  size?: keyof typeof buttonSizes
  icon?: ReactNode
  loading?: boolean
}

export function Button({
  className = '',
  variant = 'neutral',
  size = 'lg',
  icon,
  loading = false,
  disabled,
  children,
  'aria-busy': busy,
  ...props
}: ButtonProps) {
  return <HeadlessButton
    type="button"
    {...props}
    className={`desktop-button ${className}`}
    data-variant={variant}
    data-size={buttonSizes[size]}
    data-icon={icon != null || loading ? (children != null ? 'leading' : 'only') : undefined}
    disabled={disabled || loading}
    aria-busy={loading || busy}
  >
    {(icon != null || loading) && <span aria-hidden="true" className="desktop-button-icon">
      {loading ? <span className="desktop-button-spinner" /> : icon}
    </span>}
    {children}
  </HeadlessButton>
}

export function IconButton({ label, className = '', children, icon, ...props }: ButtonProps & { label: string }) {
  return <Button {...props} className={`desktop-icon-button ${className}`} icon={icon ?? children} aria-label={label} title={label}/>
}
