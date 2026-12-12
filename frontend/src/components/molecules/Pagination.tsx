import { Button } from '../atoms/Button'

interface PaginationProps {
  page: number
  totalPages: number
  isLoading: boolean
  onPageChange: (page: number) => void
}

export function Pagination({ page, totalPages, isLoading, onPageChange }: PaginationProps) {
  

  return (
    <nav aria-label="Paginación" className="mt-4 flex items-center gap-2">
      <Button disabled={isLoading || page <= 1} onClick={() => onPageChange(page - 1)}>
        Anterior
      </Button>
      <p aria-live="polite" className="text-black">
        Página {page} de {totalPages}
      </p>
      <Button disabled={isLoading || page >= totalPages} onClick={() => onPageChange(page + 1)}>
        Siguiente
      </Button>
    </nav>
  )
}
