import { Outlet, createBrowserRouter } from "react-router-dom"
import { AppLayout } from "../components/shared/AppLayout"
import { LoginPage, ProtectedRoute, RegisterPage } from "../features/auth"
import { ExplainPage } from "../features/explain"
import { LearnPage } from "../features/learning/pages/LearnPage"
import { LessonPage } from "../features/learning/pages/LessonPage"
import { HomePage } from "../pages/HomePage"
import { UiKitPage } from "../pages/UiKitPage"

export const router = createBrowserRouter([
  { path: "/login", element: <LoginPage /> },
  { path: "/register", element: <RegisterPage /> },
  {
    element: (
      <ProtectedRoute>
        <AppLayout />
      </ProtectedRoute>
    ),
    children: [
      { path: "/", element: <HomePage /> },
      { path: "/aprender", element: <LearnPage /> },
      { path: "/aprender/:lessonId", element: <LessonPage /> },
      { path: "/explicar", element: <ExplainPage /> },
      { path: "/ui-kit", element: <UiKitPage /> },
      { path: "*", element: <Outlet /> },
    ],
  },
])
