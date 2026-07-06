import { createBrowserRouter } from "react-router";
import Root from "./Root";
import HomePage from "./pages/HomePage";
import MenuPage from "./pages/MenuPage";
import ReservePage from "./pages/ReservePage";
import SavedPage from "./pages/SavedPage";
import ProfilePage from "./pages/ProfilePage";
import LocationsPage from "./pages/LocationsPage";
import ReviewsPage from "./pages/ReviewsPage";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      { index: true, Component: HomePage },
      { path: "menu", Component: MenuPage },
      { path: "reserve", Component: ReservePage },
      { path: "saved", Component: SavedPage },
      { path: "profile", Component: ProfilePage },
      { path: "locations", Component: LocationsPage },
      { path: "reviews", Component: ReviewsPage },
    ],
  },
]);
