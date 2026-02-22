import { Routes, Route } from 'react-router-dom'
import Loginpage from './components/adminModules/Loginpage'
import RestaurantHomePage from './components/restarantPage/RestaurantHomePage'
import RestaurantRegistration from './components/restarantPage/RestaurantRegistration'
import RestaurantDashboard from './components/restarantPage/RestaurantDashboard'
import AddNewProduct from './components/restarantPage/AddNewProduct'
import RestaurantCategories from './components/restarantPage/RestaurantCategories'
import RestaurantPromotions from './components/restarantPage/RestaurantPromotions'
import RestaurantAdvertisement from './components/restarantPage/RestaurantAdvertisement'
import Dashboard from './components/adminModules/Dashboard'
import SelectionPage from './components/adminModules/SelectionPage'
import Approval from './components/adminModules/Approval'
import RestaurantSettings from './components/restarantPage/RestaurantSettings'
import PartnerLogin from './components/restarantPage/PartnerLogin'
import { useEffect } from 'react'

const App = () => {
  useEffect(() => {
    const theme = localStorage.getItem('theme');
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, []);

  return (
    <Routes>
      <Route path="/" element={<RestaurantHomePage />} />
      <Route path="/restaurant-home" element={<RestaurantHomePage />} />
      <Route path="/register" element={<RestaurantRegistration />} />
      <Route path="/partner-login" element={<PartnerLogin />} />
      <Route path="/admin" element={<Loginpage />} />
      <Route path="/selection" element={<SelectionPage />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/approvals" element={<Approval />} />
      <Route path="/restaurant-dashboard" element={<RestaurantDashboard />} />
      <Route path="/add-new-product" element={<AddNewProduct />} />
      <Route path="/restaurant-categories" element={<RestaurantCategories />} />
      <Route path="/restaurant-promotions" element={<RestaurantPromotions />} />
      <Route path="/restaurant-advertisement" element={<RestaurantAdvertisement />} />
      <Route path="/restaurant-settings" element={<RestaurantSettings />} />
    </Routes>
  )
}

export default App
