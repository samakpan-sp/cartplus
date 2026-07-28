import { App } from '../App'
import { Link } from 'react-router'
import { Home } from './Home'
import { Shop } from './Shop'
import { Carts } from './Carts'

export const routes = [
  {
    path: '/',
    element: <App />,
    errorElement: <div>Something went wrong. <Link href="/">Go home</Link></div>,
    children: [
      { index: true, element: <Home /> },
      { path: 'shop', element: <Shop /> },
      { path: 'cart', element: <Carts /> },
    ],
  },
]