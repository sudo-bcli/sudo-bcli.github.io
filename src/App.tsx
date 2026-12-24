import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import Blog from './pages/Blog'
import Post from './pages/Post'
import { loadPost } from './data/posts'
import About from './pages/About'
import Papers from './pages/Papers'
import Projects, { NotFound } from './pages/Projects'
import Edit from './pages/Edit'
import { categories } from './data/site'

const router = createBrowserRouter([{
  element: <Layout />,
  hydrateFallbackElement: <div className="wrap subpage" role="status" aria-busy="true">…</div>,
  children: [
    { index: true, element: <Home /> },
    ...categories.map(type => ({ path: type + '/:id?', element: <Projects type={type} /> })),
    { path: 'papers', element: <Papers /> },
    { path: 'about', element: <About /> },
    { path: 'blog', element: <Blog /> },
    { path: 'blog/:slug', loader: loadPost, element: <Post /> },
    { path: 'edit', element: <Edit /> },
    { path: '*', element: <NotFound /> },
  ],
}])

export default function App() {
  return <RouterProvider router={router} />
}
