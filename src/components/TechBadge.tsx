import { tech } from '../data/tech'
import { cn } from '../lib/utils'

interface TechBadgeProps {
  name: string
  size?: 'sm' | 'md'
}

/** Etiqueta de tecnología con su logo (si existe en src/data/tech.ts). */
export function TechBadge({ name, size = 'sm' }: TechBadgeProps) {
  const info = tech[name]
  const Icon = info?.icon
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-lg border border-border bg-surface-2 font-medium text-fg',
        size === 'sm' ? 'px-2.5 py-1 text-xs' : 'px-3 py-2 text-sm',
      )}
    >
      {Icon && (
        <Icon
          aria-hidden
          className={size === 'sm' ? 'size-3.5 shrink-0' : 'size-4.5 shrink-0'}
          style={info.color ? { color: info.color } : undefined}
        />
      )}
      {name}
    </span>
  )
}
