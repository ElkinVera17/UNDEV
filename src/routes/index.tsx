import { Outlet, createBrowserRouter } from "react-router-dom"
import { AppLayout } from "../components/shared/AppLayout"
import { LearnPage } from "../features/learning/pages/LearnPage"
import { LessonPage } from "../features/learning/pages/LessonPage"
import { HomePage } from "../pages/HomePage"
import { UiKitPage } from "../pages/UiKitPage"

export const router = createBrowserRouter([
  {
    element: <AppLayout />,
    children: [
      { path: "/", element: <HomePage /> },
      { path: "/aprender", element: <LearnPage /> },
      { path: "/aprender/:lessonId", element: <LessonPage /> },
      { path: "/ui-kit", element: <UiKitPage /> },
      { path: "*", element: <Outlet /> },
    ],
  },
])
