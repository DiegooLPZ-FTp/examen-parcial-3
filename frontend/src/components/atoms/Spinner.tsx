export function Spinner({ label }: { label: string }) {
  return (
    <div role="status" className="py-4">
      <span
        aria-hidden="true"
        className="hidden"
      />
      {label}
    </div>
  )
}
