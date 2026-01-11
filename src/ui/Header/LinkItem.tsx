import { Link } from 'react-router'
import type { TRoutes } from '../../types/routes.type'

type TLinkItemProps = {
  item: TRoutes
}
export const LinkItem = ({ item }: TLinkItemProps) => {
  return (
    <li>
      <Link to={item.path}>{item.title}</Link>
    </li>
  )
}
