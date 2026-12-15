import { HomeIcon } from '@heroicons/react/24/outline'
import type React from 'react'
import { memo } from 'react'
import { Link } from 'react-router'

import { onCloseHander } from './onCloseHander'

const DashboardLink: React.FC = memo(
  () => {
    return (
      <Link
        onClick={onCloseHander}
        to="/dashboard"
        data-testid="dashboard-link"
        className="group flex items-center rounded-md bg-gray-900 px-2 py-2 text-base font-medium text-white"
      >
        <HomeIcon className="mr-4 h-6 w-6 shrink-0 text-gray-300" />
        Dashboard
      </Link>
    )
  },
  () => true,
)
DashboardLink.displayName = 'DashboardLink'

export default DashboardLink
