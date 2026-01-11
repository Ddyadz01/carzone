import { routes } from '../../data/routes'
import styles from './header.module.scss'
import { LinkItem } from './LinkItem'

export const Routes = () => {
  return (
    <div className={styles.routes}>
      <ul>
        {routes.map((route) => (
          <LinkItem key={route.id} item={route} />
        ))}
      </ul>
    </div>
  )
}
