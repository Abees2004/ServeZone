import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { Routes, Route } from "react-router-dom";
import RequireRole from "./ProtectedRoutes";
import { ToastContainer } from 'react-toastify';
import "react-toastify/dist/ReactToastify.css";
import ErrorBoundary from './Component/ErrorBoundary';

//UserPages



import Homepage from './Pages/PagesForUser/Home/Homepage'
import RegisterPage from './Pages/PagesForUser/Register/RegisterPage'
import LoginPage from './Pages/PagesForUser/Login/LoginPage'
import ServiceProviderDetails from './Pages/PagesForUser/ServiceProviderDetails/ServiceProviderDetails'
import BookingsList from './Pages/PagesForUser/BookingsList/BookingsList'
import BookingDetailsPage from './Pages/PagesForUser/BookingDetails/BookingDetailsPage'
import ProfilePage from './Pages/PagesForUser/ProfilePage/Profile';
import PartnerRegistration from './Pages/PagesForUser/PartnerRegister/PartnerRegistration';
import ServicesListing from './Pages/PagesForUser/Services/servicelisting';

//PartnerPages

import PartnerProfile from './Pages/PageForPartner/PartnerProfile/PartnerProfile';
import PartnerDashboard from './Pages/PageForPartner/PartnerDashboard/partnerdashboard';
import PartnerAddServicePage from './Pages/PageForPartner/AddServicePage/PartnerAddServicePage';
import PartnerApproveBookings from './Pages/PageForPartner/ApproveBookings/PartnerApproveBookings';
import PartnerBookings from './Pages/PageForPartner/BookingsPage/PartnerBookings';
import PartnerPendingOrders from './Pages/PageForPartner/PendingOrders/PartnerBookings';

//AdminPages

import AdminDashboard from './Pages/PagesForAdmin/AdminDashboard/Dashboard';
import AdminAddService from './Pages/PagesForAdmin/AddService/AdminAddService';
import AdminApprovePartner from './Pages/PagesForAdmin/ApprovePartners/AdminApprovePartner';
import AdminBookings from './Pages/PagesForAdmin/BookingsPage/AdminBookings';
import AdminManageUsers from './Pages/PagesForAdmin/ManageUsers/AdminManageUsers';
import AdminManagePartners from './Pages/PagesForAdmin/ManagePartners/AdminManagePartners';


function App() {

  return (

        <>
        <ToastContainer
      position="top-right"
      autoClose={2000}
      theme="colored"
    />
      <Routes>


            <Route path="/register" element={<ErrorBoundary><RegisterPage/></ErrorBoundary>}/> 
            <Route path="/" element={<ErrorBoundary><Homepage/></ErrorBoundary>}/>
            <Route path="/login" element={<ErrorBoundary><LoginPage/></ErrorBoundary>}/> 
            <Route path="/services" element={<ErrorBoundary><ServicesListing/></ErrorBoundary>}/>
            <Route path="/servicedetails/:id" element={<ErrorBoundary><ServiceProviderDetails/></ErrorBoundary>}/>
        

        {/* User Protected Routes */}
        <Route element={<RequireRole allowedRoles={["user"]} />}>
            <Route path="/partner/register" element={<ErrorBoundary><PartnerRegistration/></ErrorBoundary>}/>   
            <Route path="/bookings" element={<ErrorBoundary><BookingsList/></ErrorBoundary>}/>
            <Route path="/bookings/:id" element={<ErrorBoundary><BookingDetailsPage/></ErrorBoundary>}/>
            <Route path="/profile" element={<ErrorBoundary><ProfilePage/></ErrorBoundary>}/> 
        </Route>


        {/* Partner Protected Routes */}
        <Route element={<RequireRole allowedRoles={["partner"]} />}> 
            <Route path="/partner/profile" element={<ErrorBoundary><PartnerProfile/></ErrorBoundary>}/> 
            <Route path="/partner/dashboard" element={<ErrorBoundary><PartnerDashboard/></ErrorBoundary>}/> 
            <Route path="/partner/addservices" element={<ErrorBoundary><PartnerAddServicePage/></ErrorBoundary>}/>
            <Route path="/partner/requests" element={<ErrorBoundary><PartnerApproveBookings/></ErrorBoundary>}/>
            <Route path="/partner/bookings" element={<ErrorBoundary><PartnerBookings/></ErrorBoundary>}/>
            <Route path="/partner/pendingorders" element={<ErrorBoundary><PartnerPendingOrders/></ErrorBoundary>}/>
        </Route>

        {/* Admin Protected Routes */}
        <Route element={<RequireRole allowedRoles={["admin"]} />}>
            <Route path="/admin/dashboard" element={<ErrorBoundary><AdminDashboard/></ErrorBoundary>}/>
            <Route path="/admin/cateogories" element={<ErrorBoundary><AdminAddService/></ErrorBoundary>}/>
            <Route path="/admin/partnerapproval" element={<ErrorBoundary><AdminApprovePartner/></ErrorBoundary>}/> 
            <Route path="/admin/bookings" element={<ErrorBoundary><AdminBookings/></ErrorBoundary>}/>
            <Route path="/admin/users" element={<ErrorBoundary><AdminManageUsers/></ErrorBoundary>}/> 
            <Route path="/admin/partners" element={<ErrorBoundary><AdminManagePartners/></ErrorBoundary>}/>
        </Route>

      </Routes>
    </>
  )
}

export default App
