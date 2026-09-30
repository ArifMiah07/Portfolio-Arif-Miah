/**
 * I forgot what was done here since my last coding hour. So I have to document the thinking process and
 * decision making idea while also mention what problem we are solving.
 */

import MainLayout from "./layouts/MainLayout";

// Do : This page is root page of version 4. In the root page we are showing a landing page

export default function Portfolio4() {
  // FUNCTIONS
  return (
    // COMPONENT
    <div className=" w-full h-full   " style={{ width: "calc(100vw - 10)" }}>
      {/* Main Layout*/}
      <MainLayout />
    </div>
  );
}
