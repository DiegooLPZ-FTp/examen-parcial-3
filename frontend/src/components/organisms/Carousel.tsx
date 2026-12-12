import { Button } from '../atoms/Button'

interface CarouselSlide {
  id: number
  imageUrl?: string
  title: string
  description?: string
}

interface CarouselProps {
  slides: CarouselSlide[]
  onSelect?: (id: number) => void
}

export function Carousel({ slides, onSelect }: CarouselProps) {
  if (slides.length === 0) return null

  return (
    <section
      tabIndex={slides.length > 1 ? 0 : undefined}
      className="mb-4 flex snap-x snap-mandatory overflow-x-auto border-2 border-black bg-gray-100"
    >
      {slides.map(({ id, imageUrl, title, description }) => (
        <div key={id} className={`grid w-full shrink-0 snap-start snap-always ${imageUrl ? "sm:grid-cols-2" : ""}`}>
          {imageUrl && <img src={imageUrl} alt="" loading="lazy" className="h-44 w-full object-contain" />}
          <div className="flex min-w-0 flex-col items-start justify-center gap-2 p-3">
            <h2 className="break-words text-xl font-bold">{title}</h2>
            {description && <p className="break-words text-black">{description}</p>}
            {onSelect && <Button onClick={() => onSelect(id)}>Ver</Button>}
          </div>
        </div>
      ))}
    </section>
  )
}
