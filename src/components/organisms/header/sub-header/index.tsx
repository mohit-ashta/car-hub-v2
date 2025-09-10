import React from "react";
import { CiLocationOn } from "react-icons/ci";
import { MdArrowDropDown } from "react-icons/md";

export const SubHeader = () => {
  return (
    <section className="py-4 border-b shadow">
      <div className="flex justify-between container">
        <ul className="flex gap-8 container text-lg m-0 text-[18px]">
          <li className="relative group cursor-pointer flex items-center">
            NEW CARS <MdArrowDropDown size={22} />
            <div className="hidden gap-3  text-lg m-0 absolute group-hover:block bg-off-white min-w-[250px] p-3 top-full z-10 bg-cherry-red text-cherry-red ">
              <ul className="flex flex-col gap-4 text-[18px]">
                <li>Explore New Cars</li>
                <li>Electric Cars</li>
                <li>Upcoming Cars</li>
                <li>New Launches </li>
              </ul>
            </div>
          </li>
          <li>Buy & Sell Used cars </li>
          <li>Buy Used Cars</li>
          <li>Car Services </li>
        </ul>
        <div className="flex gap-2 items-center">
          <CiLocationOn size={20} />
          <select className="focus:outline-none bg-transparent pr-3">
            <option hidden value="">
              Select City
            </option>
            <option>hello</option>
            <option>hello</option>
          </select>
        </div>
      </div>
    </section>
  );
};
