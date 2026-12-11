import { createBrowserRouter, RouterProvider } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap";
import MoviesContextProvider from "./contexts/MoviesContextProvider";
import NavBar from "./components/NavBar";
import Home from "./pages/Home";
import AboutPage from "./pages/AboutPage";
import ContactUs from "./pages/ContactUs";
import AddMovie from "./pages/AddMovie";
import Details from "./pages/Details";
import NotFound from "./pages/NotFound";

const router = createBrowserRouter([
  {
    path: "/",
    element: <NavBar />,
    children: [
      { index: true, element: <Home /> },
      { path: "about", element: <AboutPage /> },
      { path: "contactus", element: <ContactUs /> },
      { path: "add", element: <AddMovie /> },
      { path: "details/:id", element: <Details /> },
      { path: "*", element: <NotFound /> },
    ],
  },
]);

function App() {
  return (
    <div className="container">
      <MoviesContextProvider>
        <RouterProvider router={router} />
      </MoviesContextProvider>
    </div>
  );
}

export default App;
