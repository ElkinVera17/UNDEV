import { Outlet, createBrowserRouter } from "react-router-dom"
import { AppLayout } from "../components/shared/AppLayout"
import { HomePage } from "../pages/HomePage"
import { UiKitPage } from "../pages/UiKitPage"

export const router = createBrowserRouter([
  {
    element: <AppLayout />,
    children: [
      { path: "/", element: <HomePage /> },
      { path: "/ui-kit", element: <UiKitPage /> },
      { path: "*", element: <Outlet /> },
    ],
  },
])
