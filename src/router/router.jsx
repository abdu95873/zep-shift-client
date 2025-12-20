import { createBrowserRouter } from "react-router";
import RootLayout from "../layouts/RootLayout";
import Home from "../pages/Home/Home/Home";
import AuthLayout from "../layouts/AuthLayout";
import Login from "../pages/Authentication/Login/Login";
import Register from "../pages/Authentication/Register/Register";
import ForgotPassword from '../pages/Authentication/ForgotPassword/ForgotPassword';
import EnterCode from '../pages/Authentication/ForgotPassword/EnterCode';
import ResetPassword from "../pages/Authentication/ForgotPassword/ResetPassword";
import BeARider from "../pages/BeARider/BeARider";
import PricingCalculator from "../pages/PricingCalculator/PricingCalculator";
import AboutUs from "../pages/About Us/AboutUs";
import TrackConsignment from "../pages/TrackConsignment/TrackConsignment";
import SendParcelSection from "../pages/SendParcelSection/SendParcelSection";
import MapSection from "../pages/MapSection/MapSection";
import Error404 from "../pages/ErrorSection/Error404";
import PrivetRoute from "../routes/PrivetRoute";
import DashboardLayout from "../layouts/DashboardLayout";
import MyParcels from "../pages/Dashboard/MyParcels/MyParcels";
import DashboardHome from "../pages/Dashboard/DashboardHome/DashboardHome";
import Payment from "../pages/Dashboard/Payment/Payment";
import PaymentHistory from "../pages/Dashboard/PaymentHistory/PaymentHistory";
import AdminTracking from "../pages/Dashboard/AdminTracking/AdminTracking";

const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    errorElement: <Error404 />,
    children: [
      {
        index: true,
        Component: Home,
      },
      {
        path: 'beARider',
        Component: BeARider,
      },
      {
        path: 'pricingCalculator',
        Component: PricingCalculator,
      },
      {
        path: 'aboutUs',
        Component: AboutUs,
      },
      {
        path: 'trackConsignment',
        Component: TrackConsignment,
      },
      {
        path: 'sendParcelSection',
        element: <PrivetRoute>
          <SendParcelSection></SendParcelSection>
        </PrivetRoute>,

      },
      {
        path: 'mapSection',
        Component: MapSection,
        loader: () => fetch('/serviceCenters.json').then(res => res.json())

      },
    ]
  },
  {
    path: "/",
    Component: AuthLayout,
    errorElement: <Error404 />, // <-- Also handle errors in auth layout
    children: [
      {
        path: 'login',
        Component: Login,
      },
      {
        path: 'register',
        Component: Register,
      },
      {
        path: 'forgotPassword',
        Component: ForgotPassword,
      },
      {
        path: 'forgotPassword/enterCode',
        Component: EnterCode,
      },
      {
        path: 'forgotPassword/resetPassword',
        Component: ResetPassword,
      },
    ]
  },
  {

    path: '/dashboard',
    element: <PrivetRoute>
      <DashboardLayout></DashboardLayout>
    </PrivetRoute>,
    errorElement: <Error404 />,
    children: [
      {
        index: true,
        Component: DashboardHome,

      },
      {
        path: 'myParcels',
        Component: MyParcels,

      },
      {
        path: 'payment/:parcelId',
        Component: Payment,
      },
      {
        path: 'paymentHistory',
        Component: PaymentHistory
      },
      {
        path: 'tracking-list',
        Component: AdminTracking,
      }

    ]

  },

  // Optional: catch all unmatched routes outside layouts
  {
    path: "*",
    Component: Error404,
  },
]);

export default router;
