import type React from 'react'
import { memo } from 'react'

const ArrowRight: React.FC = memo(
  () => (
    <svg
      data-testid="arrow-right"
      xmlns="http://www.w3.org/2000/svg"
      className="h-6 w-6"
      fill="none"
      viewBox="0 0 24 24"
      stroke="black"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M17 8l4 4m0 0l-4 4m4-4H3"
      />
    </svg>
  ),
  () => true,
)
ArrowRight.displayName = 'ArrowRight'

export default ArrowRight
