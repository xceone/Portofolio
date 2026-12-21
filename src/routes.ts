import { createBrowserRouter } from 'react-router'
import Root from '@/components/layout/Root'
import Home from '@/pages/Home'
import ProjectCase from '@/pages/ProjectCase'
import DesignSystem from '@/pages/DesignSystem'
import NotFound from '@/pages/NotFound'

export const router = createBrowserRouter(
  [
    {
      path: '/',
      Component: Root,
      children: [
        { index: true, Component: Home },
        { path: 'projects/:slug', Component: ProjectCase },
        { path: 'design-system', Component: DesignSystem },
        { path: '*', Component: NotFound },
      ],
    },
  ],
  { basename: import.meta.env.BASE_URL.replace(/\/$/, '') || '/' },
)
