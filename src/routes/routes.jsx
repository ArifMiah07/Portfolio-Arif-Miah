import { createBrowserRouter } from "react-router-dom";
// import Main from "../layouts/Mian/Main";
// import Home from "../pages/Home/Home";
// import Terminal from "../Version/Version2/Terminal";
// import Portfolio3 from "../Version/version3/Portfolio3";
// import Home3 from "../Version/version3/pages/Home/Home";
// import Skills3 from "../Version/version3/pages/Skills/Skills";
// import Contact3 from "../Version/version3/pages/Contact/Contact";
// import BlurGradientBackground from "../Version/version3/components/BlurGadBg/BlurGradientBackground";
// import Register from "../Version/version4/pages/auth/register";
// import Login from "../Version/version4/pages/auth/login";
// import UserProfile from "../Version/version4/pages/auth/UserProfile";
import About3 from "../Version/version3/pages/About/About";
import Blogs3 from "../Version/version3/pages/Blogs/Blogs";
import Projects3 from "../Version/version3/pages/Projects/Projects";
import Portfolio4 from "../Version/version4/Portfolio4";
import HomePage4 from "../Version/version4/pages/home/Home";
import LandingPage from "../Version/version4/pages/landingPage/LandingPage";
import Preloader from "../Version/version4/components/Preloader";

const router = createBrowserRouter([
  {
    path: "/",
    children: [
      {
        index: true,
        element: (
          <Preloader>
            <LandingPage />
          </Preloader>
        ),
      },
      {
        element: <Portfolio4 />,
        children: [
          {
            path: "home", // matches /home
            element: <HomePage4 />,
          },
          {
            path: "about", // matches /about
            element: <About3 />,
          },
          {
            path: "blogs", // matches /blogs
            element: <Blogs3 />,
          },
          {
            path: "projects", // matches /projects
            element: <Projects3 />,
          },
        ],
      },
      // {
      //   path: "register", // matches /register
      //   element: <Register />,
      // },
      // {
      //   path: "login", // matches /login
      //   element: <Login />,
      // },
      // {
      //   path: "user-profile", // matches /user-profile
      //   element: <UserProfile />,
      // },
    ],
  },
  // {
  //   path: "/v2",
  //   element: <Main />,
  //   children: [
  //     {
  //       index: true,
  //       element: <Terminal />,
  //     },
  //   ],
  // },
  // {
  //   path: "/v3",
  //   element: <Portfolio3 />,
  //   children: [
  //     {
  //       index: true, // matches /v3
  //       element: <Home3 />,
  //     },
  //     {
  //       path: "about", // matches /v3/about
  //       element: <About3 />,
  //     },
  //     {
  //       path: "blogs",
  //       element: <Blogs3 />,
  //     },
  //     {
  //       path: "skills",
  //       element: <Skills3 />,
  //     },
  //     {
  //       path: "projects",
  //       element: <Projects3 />,
  //     },
  //     {
  //       path: "contact",
  //       element: <Contact3 />,
  //     },
  //     {
  //       path: "blur-bg",
  //       element: <BlurGradientBackground />,
  //     },
  //   ],
  // },
]);

export default router;
