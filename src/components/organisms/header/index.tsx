import React from "react";
import { MdArrowDropDown, MdNotificationsNone } from "react-icons/md";
import { GoHeart } from "react-icons/go";
import { IoSearchOutline } from "react-icons/io5";
import { IoIosNotificationsOutline } from "react-icons/io";
import { SubHeader } from "./sub-header";
export const Header = () => {
  return (
    <>
      <nav className="pt-5 px-6 bg-white border-b">
        <div className="pb-5 container">
          <div className="relative flex items-center">
            <div className="flex items-center mr-auto">
              <button className="flex items-center">
                <span className="flex justify-center items-center mr-3 w-10 h-10 bg-cherry-red text-off-white  rounded-full">
                  CH
                </span>
                <p className="text-2xl mr-2">CarHub</p>
              </button>
            </div>
            <div className="flex justify-end lg:hidden">
              <button className="flex items-center">
                <svg
                  className="bg-cherry-red text-off-white  block h-8 w-8 p-2 rounded"
                  viewBox="0 0 20 20"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="currentColor"
                >
                  <title>Mobile menu</title>
                  <path d="M0 3h20v2H0V3zm0 6h20v2H0V9zm0 6h20v2H0v-2z"></path>
                </svg>
              </button>
            </div>
            <div className="hidden absolute top-1/2 left-1/2 transform -translate-y-1/2 -translate-x-1/2 lg:flex lg:w-auto lg:space-x-10 ">
              <div className="hidden lg:flex items-center mr-auto pl-4 border rounded-full">
                <button className="mr-2 text-gray-200 hover:text-gray-300">
                  <IoSearchOutline size={26} />
                </button>
                <input
                  className="pl-2 py-3 text-md text-gray-800 focus:outline-none rounded-full"
                  type="text"
                  placeholder="Type to search..."
                />
              </div>
            </div>
            <ul className="hidden lg:flex lg:justify-end mr-6 items-center  text-gray-400">
              <li className="mr-6">
                <GoHeart size={24} />
              </li>
              <li>
                <IoIosNotificationsOutline size={28} />
              </li>
            </ul>
            <div className="hidden lg:block">
              <button className="flex items-center">
                <img
                  className="w-10 h-10 mr-2 rounded-full object-cover object-right"
                  src="https://images.unsplash.com/photo-1568602471122-7832951cc4c5?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1050&q=80"
                  alt=""
                />
                <p className="text-sm ">Thomas Brown</p>
                <span>
                  <MdArrowDropDown size={23} />
                </span>
              </button>
            </div>
          </div>
        </div>
      </nav>
      <SubHeader />
    </>
  );
};
