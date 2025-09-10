import React from "react";
import { IoCarSport } from "react-icons/io5";
import { TbTargetArrow } from "react-icons/tb";

export const Stats = () => {
  return (
    <section className="py-20 md:pb-24 overflow-hidden bg-cherry-red">
      <div className="container px-4 mx-auto">
        <div className="max-w-lg lg:max-w-7xl mx-auto">
          <div className="flex flex-wrap -mx-4 items-center">
            <div className="w-full lg:w-1/2 px-4 mb-16 lg:mb-0">
              <div>
                <span className="inline-block py-2 px-3 mb-5 text-xs font-semibold bg-off-white text-cherry-red rounded-full">
                  👋 MEET CARHUB ACHEIVEMENT
                </span>
                <h1 className="font-heading text-4xl xs:text-6xl xl:text-7xl font-bold text-off-white">
                  <span className="block">Achievements</span>
                  <span>This</span>
                  <span className="font-serif italic pb-3 pl-3">Month</span>
                </h1>
              </div>
            </div>
            <div className="w-full lg:w-1/2 px-4">
              <div className="max-w-md lg:ml-auto">
                <div className="flex flex-wrap items-center justify-between -mx-4">
                  <div className="w-full sm:w-auto mb-12 sm:mb-0 text-center px-4">
                    <div className="flex mx-auto mb-5 items-center justify-center w-20 h-20 rounded-full bg-off-white">
                      <IoCarSport size={44}  className="  text-cherry-red "/>
                    </div>
                    <div>
                      <h5 className="text-6xl font-bold mb-2 text-off-white">
                        320+
                      </h5>
                      <span className="text-lg text-off-white">Car Sale</span>
                    </div>
                  </div>
                  <div className="w-full sm:w-auto text-center px-4">
                    <div className="flex mx-auto mb-5 items-center justify-center w-20 h-20 rounded-full bg-off-white">
                      <TbTargetArrow size={55} className="  text-cherry-red "/>
                    </div>
                    <div>
                      <h5 className="text-6xl font-bold mb-2 text-off-white">
                        875+
                      </h5>
                      <span className="text-lg text-off-white">Stock</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
