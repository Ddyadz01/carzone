import { ChevronDown, CircleUser, Heart } from 'lucide-react'
import styles from './header.module.scss'
export const User = () => {
  return (
    <div className={styles.user}>
      <div className={styles.user_heart}>
        <Heart />
      </div>
      <div className={styles.user_account}>
        <CircleUser />
        <ChevronDown />
      </div>
    </div>
  )
}
