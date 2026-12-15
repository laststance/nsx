import type { ComponentProps } from 'react'
import type React from 'react'
import { memo } from 'react'

import type { PagenationState } from '../../redux/pagenationSlice'

interface Props {
  page: PagenationState['page']
  totalPage: PagenationState['totalPage']
}

const PageCount: React.FC<ComponentProps<'div'> & Props> = memo(
  ({ page, totalPage, ...rest }) => (
    <div {...rest}>
      {page} / {totalPage}
    </div>
  ),
)
PageCount.displayName = 'PageCounter'

export default PageCount
