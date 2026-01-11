import { Container } from '../index'

import styles from './header.module.scss'
import { Routes } from './Routes'
import { User } from './User'

export const Header = () => {
  return (
    <header className={styles.header}>
      <Container>
        <div className={styles.content}>
          <div className={styles.logo}>Carzone.</div>
          <Routes />
          <User />
        </div>
      </Container>
    </header>
  )
}
