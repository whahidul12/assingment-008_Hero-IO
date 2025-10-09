import React, { Suspense } from "react";
import { createBrowserRouter } from "react-router";
import Home from "../Pages/Home/Home";
import Apps from "../Pages/Apps/Apps";
import Installation from "../Pages/Installation/Installation";
import Root from "../Pages/Root/Root";
import AppDetails from "../Pages/AppDetails/AppDetails";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      {
        index: true,
        path: "/",
        loader: () => fetch("/AllAppData.json"),
        Component: Home,
      },
      {
        path: "/apps",
        loader: () => fetch("/AllAppData.json"),
        Component: Apps,
      },
      {
        path: "/installation",
        loader: () => fetch("/AllAppData.json"),
        Component: Installation,
      },
      {
        path: "/app-details/:id",
        loader: () => fetch("/AllAppData.json"),
        Component: AppDetails,
      },
    ],
  },
]);
