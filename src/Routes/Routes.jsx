import React, { Suspense, lazy } from "react";
import { createBrowserRouter } from "react-router";
import Root from "../Pages/Root/Root";
import LoadingScreen from "../Components/LoadingScreen/LoadingScreen";

// Lazy load components
const Home = lazy(() => import("../Pages/Home/Home"));
const Apps = lazy(() => import("../Pages/Apps/Apps"));
const Installation = lazy(() => import("../Pages/Installation/Installation"));
const AppDetails = lazy(() => import("../Pages/AppDetails/AppDetails"));
import ErrorPage from "../Pages/ErrorPage/ErrorPage";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    errorElement: <ErrorPage />,
    children: [
      {
        index: true,
        path: "/",
        loader: () => fetch("/AllAppData.json"),
        element: (
          <Suspense fallback={<LoadingScreen />}>
            <Home />
          </Suspense>
        ),
      },
      {
        path: "/apps",
        loader: () => fetch("/AllAppData.json"),
        element: (
          <Suspense fallback={<LoadingScreen />}>
            <Apps />
          </Suspense>
        ),
      },
      {
        path: "/installation",
        loader: () => fetch("/AllAppData.json"),
        element: (
          <Suspense fallback={<LoadingScreen />}>
            <Installation />
          </Suspense>
        ),
      },
      {
        path: "/app-details/:id",
        loader: () => fetch("/AllAppData.json"),
        element: (
          <Suspense fallback={<LoadingScreen />}>
            <AppDetails />
          </Suspense>
        ),
      },
    ],
  },
]);
