import { NotFoundPage } from "@/shared/ui/pages/NotFoundPage";
import { createBrowserRouter, RouterProvider } from "react-router-dom";

import { authRoutes } from "@/features/auth";

const router = createBrowserRouter([
    ...authRoutes,
    {
        path: "*",
        element: <NotFoundPage/>
    }
]);

export const AppRouter = () => {
  return <RouterProvider router={router} />;
}
