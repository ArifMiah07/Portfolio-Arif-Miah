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

import Projects4 from "../Version/version4/pages/project/Projects4";
import Blogs4 from "../Version/version4/pages/blog/Blogs4";
import About4 from "../Version/version4/pages/about/About4";
import Home4 from "../Version/version4/pages/home/Home";
import Main from "../layouts/Mian/Main";
import ErrorPage4 from "../Version/version4/pages/shared/ErrorPage/ErrorPage4";

const router = createBrowserRouter([
  {
    path: "/",
    errorElement: <ErrorPage4 />,
    element: <Main />,
    children: [
      {
        path: "",
        element: <Home4 />,
      },
      {
        path: "about",
        element: <About4 />,
      },
      {
        path: "blogs",
        element: <Blogs4 />,
      },
      {
        path: "projects",
        element: <Projects4 />,
      },
    ],
  },
]);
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

export default router;
