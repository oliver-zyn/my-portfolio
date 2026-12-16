import { MotionConfig } from 'framer-motion'
import { ThemeProvider } from 'styled-components'

import { GlobalStyle } from './styles/global'
import { darkTheme } from './styles/themes/dark'
import { Home } from './pages/Home'

export function App() {
  return (
    <ThemeProvider theme={darkTheme}>
      <MotionConfig reducedMotion="user">
        <Home />
        <GlobalStyle />
      </MotionConfig>
    </ThemeProvider>
  )
}
