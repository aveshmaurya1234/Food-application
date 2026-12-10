import { createBrowserRouter, Navigate, RouterProvider } from "react-router-dom"
import Login from "./auth/Login"
import Signup from "./auth/Signup"
import ForgetPassword from "./auth/ForgetPassword"
import ResetPassword from "./auth/ResetPassword"
import VerifyEmail from "./auth/VerifyEmail"
import HeroSection from "./components/HeroSection"
import Home from "./home/Home"
import Profile from "./components/Profile"
import SearchPage from "./components/SearchPage"
import RestorentDetels from "./components/RestorentDetels"
import Cart from "./components/Cart"
import Restaurant from "./admin/Restaurant"
import AddMenu from "./admin/AddMenu"
import Orders from "./admin/Orders"
import OrderSuccess from "./components/OrderSuccess"
import { useUserStore } from "./store/userUserStore"
import { useEffect } from "react"
import Loading from "./components/Loading"
import { useThemeStore } from "./store/useThemeStore"


// 🔒 Protected route: Only for authenticated and verified users
const ProtectedRoutes = ({ children }) => {
  const { isAuthenticated, user } = useUserStore();
  if (isAuthenticated === false) {
    return <Navigate to="/login" replace />;
  }

  if (user?.isVerified === null) {
    return <Navigate to="/verify-email" replace />;
  }
  return children;
};

//  Authenticated users shouldn't access login/register pages
const AuthenticatedUser = ({ children }) => {
  const { isAuthenticated, user } = useUserStore();
  if(isAuthenticated && user?.isVerified){
    return <Navigate to="/" replace/>
  }
  return children;
};

//  Admin-only route
const AdminRoute = ({children}) => {
  const {user, isAuthenticated} = useUserStore();
  if(!isAuthenticated){
    return <Navigate to="/login" replace/>
  }
  if(!user?.admin){
    return <Navigate to="/" replace/>
  }

  return children;
}

const appRouter = createBrowserRouter([
  {
    path:"/",
    element:<ProtectedRoutes><Home/></ProtectedRoutes>,
    children:[
      {
        path:"/",
        element:<HeroSection/>
      },
      {
        path:"/profile",
        element:<Profile/>
      },
      {
        path:"/search/:text",
        element:<SearchPage/>
      },
      {
        path:"/restaurant/:id",
        element:<RestorentDetels/>
      },
      {
        path:"/cart",
        element:<Cart/>
      },
      {
        path:"/order/status",
        element:<OrderSuccess/>
      },
      // admin services from here
      {
        path:"/admin/restaurant",
        element:< AdminRoute><Restaurant/></AdminRoute>
      },
      {
        path:"/admin/menu",
        element:< AdminRoute><AddMenu/></AdminRoute>
      },
      {
        path:"/admin/orders",
        element:< AdminRoute><Orders/></AdminRoute>
      },
    ]
  },
  {
    path:"/login",
    element:<AuthenticatedUser><Login/></AuthenticatedUser>
  },
  {
    path:"/signup",
    element:<AuthenticatedUser><Signup/></AuthenticatedUser>
  },
  {
    path:"/forgot-password",
    element:<AuthenticatedUser><ForgetPassword/></AuthenticatedUser>
  },
  {
    path:"/reset-password",
    element:<ResetPassword/>
  },
  {
    path:"/verify-email",
    element:<VerifyEmail/>
  },
])


function App() {
  const initializeTheme = useThemeStore((state) => state.initializeTheme);
  const {checkAuthentication, isCheckingAuth} = useUserStore()
  // checking auth every time when page is loaded
  useEffect(() => {
    checkAuthentication()
    initializeTheme()
  },[checkAuthentication, initializeTheme])
  if(isCheckingAuth) return <Loading/>

  return (
    <div>
        <RouterProvider router={appRouter}>
        </RouterProvider>
    </div>
  )
}

export default App