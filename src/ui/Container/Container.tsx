import type { TChildrenProps } from '../../types/children.type'
import styles from './container.module.scss'

export const Container = ({ children }: TChildrenProps) => {
  return <div className={styles.container}>{children}</div>
}
