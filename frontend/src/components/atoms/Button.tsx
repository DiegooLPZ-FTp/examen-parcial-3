import type { ComponentProps } from 'react'

type ButtonProps = Pick<ComponentProps<'button'>, 'children' | 'disabled' | 'onClick'>

export function Button({ children, disabled, onClick }: ButtonProps) {
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onClick}
      className="border border-black bg-gray-200 px-2 py-1 text-black enabled:hover:bg-gray-300 disabled:text-gray-400"
    >
      {children}
    </button>
  )
}
