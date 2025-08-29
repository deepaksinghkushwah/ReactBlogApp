import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'
import MainLayout from './components/layouts/MainLayout'
import HomePage from './pages/HomePage'
import AboutPage from './pages/AboutPage'
import BlogsPage from './pages/blogs/BlogsPage'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import BlogPage from './pages/blogs/BlogPage'

function App() {
  return (
    <>
      <QueryClientProvider client={new QueryClient()}>
      <BrowserRouter>
        <Routes>
          <Route element={<MainLayout/>}>
            <Route path='/' element={<HomePage/>}/>
            <Route path='/about' element={<AboutPage/>}/>
            <Route path='/blogs' element={<BlogsPage/>}/>
            <Route path='/blog/:id' element={<BlogPage/>}/>
          </Route>
        </Routes>
      </BrowserRouter>
        </QueryClientProvider>
    </>
  )
}

export default App
