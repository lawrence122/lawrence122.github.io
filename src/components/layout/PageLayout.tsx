import Header from './Header'
import { Outlet } from 'react-router'
import CustomCursor from './CustomCursor'

export default function PageLayout() {
  return (
    <>
      <CustomCursor />
      <Header />
      <main className="min-h-svh pt-14">
        <Outlet />
      </main>
    </>
  )
}