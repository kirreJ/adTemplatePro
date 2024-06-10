import * as React from "react";
import * as ReactDOM from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import "./index.css";
import { Temp1 } from "./pages/Temp1";
import { Temp2 } from "./pages/Temp2";
import { Temp3 } from "./pages/Temp3";
import { Temp4 } from "./pages/Temp4";
import { Temp5 } from "./pages/Temp5";
import { Login } from "./pages/Login";
import { Signup } from "./pages/Signup";
import ProtectedRoute from "./components/ProtectedRoute";
import AnimationComponent from "./pages/AnimationComponent";

const router = createBrowserRouter([
  // {
  //   path: "/animation",
  //   element: <AnimationComponent />,
  // },
  // {
  //   path: "/",
  //   element: <Login />,
  // },
  // {
  //   path: "/signup",
  //   element: <Signup />,
  // },
  {
    path: "/",
    element: (
      // <ProtectedRoute>
      <Temp1 />
      // </ProtectedRoute>
    ),
  },
  {
    path: "/template1",
    element: (
      // <ProtectedRoute>
      <Temp1 />
      // </ProtectedRoute>
    ),
  },
  {
    path: "/template2",
    element: (
      // <ProtectedRoute>
      <Temp2 />
      // </ProtectedRoute>
    ),
  },
  {
    path: "/template3",
    element: (
      // <ProtectedRoute>
      <Temp3 />
      // </ProtectedRoute>
    ),
  },
  {
    path: "/template4",
    element: (
      // <ProtectedRoute>
      <Temp4 />
      // </ProtectedRoute>
    ),
  },
  {
    path: "/template5",
    element: (
      // <ProtectedRoute>
      <Temp5 />
      // </ProtectedRoute>
    ),
  },
]);

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
);
