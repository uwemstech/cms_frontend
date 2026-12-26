import { createBrowserRouter } from "react-router-dom";
import App from "./App.jsx";
import Home from "./components/pages/Home.jsx";
import About from "./components/pages/About.jsx";
import Contact from "./components/pages/Contact.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />, 
    children: [
      {
        path: "/", // Default landing page shows your books
        element: <Home />, 
      },
      {
        path: "/about", 
        element: <About />, 
      },
      {
        path: "/contact",
        element: <Contact />, 
      },
    ],
  },
]);

export default router;