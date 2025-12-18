import SideBar from '../Components/SideBar'
import { Outlet } from 'react-router-dom'
const Dashboard = () => {
    return (
      <div className='flex min-h-screen'>
        {/* Fixed Sidebar  */}
        <div className='fixed z-50 left-0'><SideBar /></div>
        {/* Dashboard Page  */}
        <div className='flex-1 ml-70 p-8 bg-gray-100 min-h-screen rounded-xl border-2 border-emerald-200 shadow-lg'>
          <Outlet/>
        </div>
      </div>
    )
}
export default Dashboard

