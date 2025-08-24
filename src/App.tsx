import Layout from '@components/layout/Layout'
import './App.css'
import { BrowserRouter, Route, Routes } from 'react-router'
import Landing from '@pages/Landing'
import NotFound from '@pages/NotFound'
import { css } from '@emotion/react'

function App() {

  return (
    <BrowserRouter>
      <Layout.header/>
      <Layout.main>
        <Routes>
          <Route>
            <Route path='/' element={<Landing />}/>
            <Route path='*' element={<NotFound />}/>
          </Route>
        </Routes>
      </Layout.main>
      <Layout.footer/>
    </BrowserRouter>
  )
}

const glbCss = css`

`

export default App
