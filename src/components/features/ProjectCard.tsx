import { Link } from 'react-router-dom'
import { Photo } from '@/components/features/Photo'
import type { CaseStudy } from '@/types'
import { cn } from '@/utils/cn'

interface ProjectCardProps {
  study: CaseStudy
  className?: string
}

/** Case study teaser used on the Work page and at the end of a project. */
export function ProjectCard({ study, className }: ProjectCardProps) {
  return (
    <Link to={`/work/${study.slug}`} className={cn('group block', className)}>
      <Photo slot={study.photo} zoom className="aspect-[16/11] rounded-4xl" />
      <p className="mt-5 text-sm text-taupe">
        {study.year}, {study.role}
      </p>
      <h3 className="mt-1 font-display text-display-sm">{study.title}</h3>
      <p className="mt-2 max-w-md text-taupe">{study.summary}</p>
    </Link>
  )
}
