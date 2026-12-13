import React, { useState } from "react";
import "flowbite";
import { modelUrl } from "./modelAsset.js";

const toggleClassName =
  "mr-2 rounded-lg border border-slate-500 bg-slate-800 px-5 py-2.5 text-sm font-medium text-cyan-100 hover:bg-slate-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-300";
const linkClassName =
  "flex items-center rounded-lg p-2 text-base font-normal text-slate-200 hover:bg-slate-700 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-300";

const Sidebar = () => {
  const [showSidebar, setShowSidebar] = useState(true);

  const handleToggleSidebar = () => {
    setShowSidebar((prevState) => !prevState);
  };

  return (
    <>
      <div className="fixed bottom-0 right-0 max-[460px]:bottom-28">
        <button
          onClick={handleToggleSidebar}
          className={toggleClassName}
          type="button"
          data-drawer-target="drawer-navigation"
          data-drawer-show="drawer-navigation"
          aria-controls="drawer-navigation"
          data-drawer-backdrop="false"
        >
          {showSidebar ? "Close Sidebar" : "Open Sidebar"}
        </button>
      </div>
      {showSidebar && (
        <div>
          <div className="fixed bottom-0 right-0">
            <button
              onClick={handleToggleSidebar}
              className={toggleClassName}
              type="button"
              data-drawer-target="drawer-navigation"
              data-drawer-show="drawer-navigation"
              aria-controls="drawer-navigation"
              data-drawer-backdrop="false"
            >
              {showSidebar ? "Close Sidebar" : "Open Sidebar"}
            </button>
          </div>

          <div
            id="drawer-navigation"
            className="fixed inset-y-0 left-0 z-40 w-96 max-sm:w-full max-md:top-24 p-4 overflow-y-auto border-r border-slate-700 bg-[#222430] text-slate-200"
            tabIndex="-1"
            aria-labelledby="drawer-navigation-label"
          >
            <h5
              id="drawer-navigation-label"
              className="text-base font-semibold text-slate-300 uppercase"
            >
              Winterhold 3D Model
            </h5>
            <button
              onClick={handleToggleSidebar}
              type="button"
              data-drawer-hide="drawer-navigation"
              aria-controls="drawer-navigation"
              className="absolute top-2.5 right-2.5 inline-flex items-center rounded-lg p-1.5 text-sm text-slate-300 hover:bg-slate-700 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-300"
            >
              <svg
                aria-hidden="true"
                className="w-5 h-5"
                fill="currentColor"
                viewBox="0 0 20 20"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  fillRule="evenodd"
                  d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                  clipRule="evenodd"
                ></path>
              </svg>
              <span className="sr-only">Close menu</span>
            </button>
            <div className="py-4 overflow-y-auto">
              <h1 className="font-bold text-3xl text-slate-50">About</h1>
              <p className="py-2">
                This 3D model was created using Blender for a System Design and
                Implementation class.{" "}
                <a
                  href="https://github.com/KevinThomasNY/Winterhold-University"
                  target="_blank"
                  className="rounded-sm text-cyan-300 underline hover:text-cyan-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-300"
                >
                  Github Link <br />
                </a>{" "}
                Use the Animation menu in the upper right to play the fans,
                data flow, and ambient light signals. You can download the
                model as a free-to-use GLB file below.
              </p>
            </div>
            <div className=" overflow-y-auto">
              <ul className="space-y-2">
                <li>
                  <a
                    href={modelUrl}
                    download
                    className={linkClassName}
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth="1.5"
                      stroke="currentColor"
                      className="w-6 h-6"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3"
                      />
                    </svg>

                    <span className="flex-1 ml-3 whitespace-nowrap">
                      Download Model
                    </span>
                  </a>
                </li>
                <li>
                  <a
                    href="https://github.com/KevinThomasNY/Winterhold-3D-Model"
                    target="_blank"
                    className={linkClassName}
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth="1.5"
                      stroke="currentColor"
                      className="w-6 h-6"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M6.75 7.5l3 2.25-3 2.25m4.5 0h3m-9 8.25h13.5A2.25 2.25 0 0021 18V6a2.25 2.25 0 00-2.25-2.25H5.25A2.25 2.25 0 003 6v12a2.25 2.25 0 002.25 2.25z"
                      />
                    </svg>

                    <span className="flex-1 ml-3 whitespace-nowrap">
                      Github Repository
                    </span>
                  </a>
                </li>
                <li>
                  <a
                    href="https://kevinthomas.vercel.app/"
                    target="_blank"
                    className={linkClassName}
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth="1.5"
                      stroke="currentColor"
                      className="w-6 h-6"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M15.75 9V5.25A2.25 2.25 0 0013.5 3h-6a2.25 2.25 0 00-2.25 2.25v13.5A2.25 2.25 0 007.5 21h6a2.25 2.25 0 002.25-2.25V15m3 0l3-3m0 0l-3-3m3 3H9"
                      />
                    </svg>

                    <span className="flex-1 ml-3 whitespace-nowrap">
                      Portfolio Website
                    </span>
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <button className="text-slate-200" onClick={handleToggleSidebar}>Toggle Sidebar</button>
        </div>
      )}
    </>
  );
};

export default Sidebar;
