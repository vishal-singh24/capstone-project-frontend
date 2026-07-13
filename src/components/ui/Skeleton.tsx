import { memo } from 'react'

type SkeletonProps = {
  className?: string
}

function SkeletonComponent({ className = '' }: SkeletonProps) {
  return <div className={['animate-pulse rounded bg-slate-200', className].join(' ')} />
}

export const Skeleton = memo(SkeletonComponent)
