import { MotionConfig } from 'framer-motion'
import { ThemeProvider } from 'styled-components'
import { HelmetProvider } from 'react-helmet-async'

import { GlobalStyle } from './styles/global'
import { darkTheme } from './styles/themes/dark'
import { Home } from './pages/Home'
import { SEOHead } from './components/SEOHead'

export function App() {
  return (
    <HelmetProvider>
      <ThemeProvider theme={darkTheme}>
        <MotionConfig reducedMotion="user">
          <SEOHead />
          <Home />
          <GlobalStyle />
        </MotionConfig>
      </ThemeProvider>
    </HelmetProvider>
  )
}
