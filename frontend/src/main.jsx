// // import React from "react";
// import ReactDOM from "react-dom/client";
// import "./index.css";

// import { createBrowserRouter, RouterProvider } from "react-router-dom";

// // Pages
// import Home from "./pages/Home";
// import Login from "./pages/Login";
// import Signup from "./pages/Signup";

// // Layout (Navbar common)
// import Navbar from "./components/Navbar";

// // 🔥 Layout Wrapper (common UI like header)
// function RootLayout({ children }) {
//   return (
//     <>
//       <Navbar />
//       {children}
//     </>
//   );
// }

// // 🔥 Router Configuration
// const router = createBrowserRouter([
//   {
//     path: "/",
//     element: (
//       <RootLayout>
//         <Home />
//       </RootLayout>
//     ),
//   },
//   {
//     path: "/login",
//     element: (
//       <RootLayout>
//         <Login />
//       </RootLayout>
//     ),
//   },
//   {
//     path: "/signup",
//     element: (
//       <RootLayout>
//         <Signup />
//       </RootLayout>
//     ),
//   },
// ]);

// // 🔥 Render App
// ReactDOM.createRoot(document.getElementById("root")).render(
//   <React.StrictMode>
//     <RouterProvider router={router} />
//   </React.StrictMode>
// );

import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";

import {
  createBrowserRouter,
  createRoutesFromElements,
  Route,
  RouterProvider,
} from "react-router-dom";

// Layout
import App from "./App";

// Pages
import Home from "./pages/Home";
// // import Login from "./pages/Login";
// import Signup from "./pages/Signup";
// import Dashboard from "./pages/Dashboard";
// import Profile from "./pages/Profile";
// import NotFound from "./pages/NotFound";

// (Optional) Context Providers (future backend/auth ready)
// import { AuthProvider } from "./context/AuthContext";
// import { ThemeProvider } from "./context/ThemeContext";

// 🔥 Router Structure (SkillSwap)
const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path="/" element={<App />}>
      
      {/* Public Routes */}
      <Route index element={<Home />} />
      {/* <Route path="login" element={<Login />} /> */}
      {/* <Route path="signup" element={<Signup />} /> */}

      {/* Protected / Main App Routes */}
      {/* <Route path="dashboard" element={<Dashboard />} /> */}
      {/* <Route path="profile/:userId" element={<Profile />} /> */}

      {/* Fallback */}
      {/* <Route path="*" element={<NotFound />} /> */}
      
    </Route>
  )
);

// 🔥 Render
ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    {/* <AuthProvider> */}
      {/* <ThemeProvider> */}
        {/* <RouterProvider router={router} /> */}
      {/* </ThemeProvider> */}
    {/* </AuthProvider> */}
   <RouterProvider router={router} /> 
  </React.StrictMode>
);