import type { RouteObject } from "react-router-dom";
import { PublicOnlyRoute } from "../components/PublicOnlyRoute";

import { LoginPage } from "../pages/LoginPage";
import { RegisterPage } from "../pages/RegisterPage";

export const authRoutes: RouteObject[] = [
	{
		element: <PublicOnlyRoute />,
		children: [
		{
			path: "login",
			element: <LoginPage />,
		},
		{
			path: "register",
    		element: <RegisterPage />,
		}
    ]
  }
];