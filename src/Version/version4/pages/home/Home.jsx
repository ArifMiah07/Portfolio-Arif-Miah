import { useEffect, useState } from "react";
// import LandingPageNavbar from "./LandingPageNavbar";
import image4 from "/assets/image4.png";
import LandingPageNavbar from "../landingPage/LandingPageNavbar";

// import gsap from 'gsap';

export default function Home4() {
  // states
  const [scrollPositionY, setScrollPositionY] = useState(0);
  // const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  // const [countProgress, setCountProgress] = useState(0);

  useEffect(() => {
    // const maxScrollY =
    //   document.documentElement.scrollHeight - window.innerHeight;
    // const progress = window.scrollY / maxScrollY;
    // setCountProgress(progress);
    const handleScrollPosition = () => {
      setScrollPositionY(window.scrollY);
    };
    window.addEventListener("scroll", handleScrollPosition);

    //
    return () => window.removeEventListener("scroll", handleScrollPosition);
  }, []);

  // useEffect(() => {
  //   const handleMouseMove = (event) => {
  //     setMousePos({ x: event.clientX, y: event.clientY });
  //   };

  //   window.addEventListener("mousemove", handleMouseMove);

  //   // Clean up the listener when the component unmounts
  //   return () => {
  //     window.removeEventListener("mousemove", handleMouseMove);
  //   };
  // }, []);
  // console.log(mousePos.x, mousePos.y);

  // console.log(typeof countProgress);
  // functionalities

  return (
    // this is the landing page
    /**
     * landing page will shown up in the root url
     * features
     * add animation
     *
     */
    <div className="z-1 landingPageBg box-border w-full  ">
      {/* header section */}
      <header className="relative w-full flex items-center px-6 py-2 mb-4 ">
        {/* nav section*/}
        <nav
          className={`w-full z-2 fixed flex items-center justify-center  ${
            scrollPositionY >= 100
              ? " transition-all delay-75 ease-in duration-150 w-full top-0 right-0 items-center justify-center"
              : " transition-all delay-75 ease-out duration-200 top-0 right-0 border-b drop-shadow-md w-full h-fit   "
          }`}>
          {/* nav component */}
          <LandingPageNavbar scrollPositionY={scrollPositionY} />
        </nav>
      </header>
      <main className=" w-full flex flex-col items-center justify-center  ">
        <section className="  w-full flex flex-col items-center justify-center  ">
          <div className="flex flex-col ">
            <img src={image4} className="w-full  p-12 " alt="" />
          </div>

          {/* <div
            style={{
              position: "fixed",
              bottom: 20,
              right: 20,
              background: "#fff",
              padding: 10,
            }}>
            Global Viewport: X: {mousePos.x}, Y: {mousePos.y}
          </div> */}
          {/* this is the heading of landing page */}
          <div className="w-full min-h-screen flex flex-col items-center justify-center ">
            <h1 className=" gradientName uppercase text-center font-black text-7xl  ">
              {/* <span>Junior</span> */}
              <span> Full Stack</span>
              <span> Developer</span>
            </h1>
            <p className="textShadow text- capitalize text-center font-medium text-md my-4  p-3 text-black ">
              I build exceptional digital experiences that are fast, accessible,
              and <br />
              visually appealing. Let&apos;s bring your ideas to life with
              modern <br />
              web technologies.
            </p>
            {/* CTA btns */}
            <div className="w-full h-full flex flex-row items-center justify-evenly gap-6 mb-12  ">
              <button
                className={` text-lg font-semibold landingPageCTA px-5 py-2  `}>
                My Resume
              </button>
              <button
                className={` text-lg font-semibold landingPageCTA px-5 py-2   `}>
                View Projects
              </button>
              <button
                className={` text-lg font-semibold landingPageCTA px-5 py-2  `}>
                Latest Blogs
              </button>
            </div>
          </div>
          {/* just a div */}
          {/* <div className=" w-full h-full flex flex-col items-center mt-6 ">
            <div
              className={`blockquote bg-white w-[90vw] h-[70vh] border border-gray-50  ${
                scrollPositionY >= 200 ? "" : ""
              } `}>
              <span>{countProgress}</span>
              <span>{scrollPositionY}</span>
            </div>
          </div> */}
        </section>
      </main>
    </div>
  );
}
