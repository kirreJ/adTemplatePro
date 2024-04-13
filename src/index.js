import * as React from "react";
import * as ReactDOM from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import "./index.css";
import { Temp1 } from "./pages/Temp1";
import { Temp2 } from "./pages/Temp2";
import { Temp3 } from "./pages/Temp3";
import { Temp4 } from "./pages/Temp4";
import { Temp5 } from "./pages/Temp5";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Temp1 />,
  },
  {
    path: "/template2",
    element: <Temp2 />,
  },
  {
    path: "/template3",
    element: <Temp3 />,
  },
  {
    path: "/template4",
    element: <Temp4 />,
  },
  {
    path: "/template5",
    element: <Temp5 />,
  },
]);

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
);
