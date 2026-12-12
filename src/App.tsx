import React from 'react'
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate
} from 'react-router-dom'
import Home from './views/Home/Home.component'
import Until from './views/Until/Until.component'
import { routes } from './common/routes'
import { ThemeProvider } from './common/ThemeContext'
import dayjs from 'dayjs'
import relativeTime from 'dayjs/plugin/relativeTime'
import localizedFormat from 'dayjs/plugin/localizedFormat'

dayjs.extend(relativeTime)
dayjs.extend(localizedFormat)

function App (): JSX.Element {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <Routes>
          <Route path={routes.HOME} element={<Home/>}/>
          <Route path={routes.UNTIL} element={<Until/>}/>
          <Route path="*" element={ <Navigate to={routes.HOME} replace />} />
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  )
}
export default App
