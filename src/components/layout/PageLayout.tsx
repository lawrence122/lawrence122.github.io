import Header from './Header'
import { Outlet } from 'react-router-dom'
import CustomCursor from './CustomCursor'

export default function PageLayout() {
  return (
    <div className="h-full w-full overflow-scroll" >
      <CustomCursor />
      <Header />
      <div className='pt-10'>
        <Outlet />
      </div>
    </div>
  )
}