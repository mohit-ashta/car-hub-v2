import Image from "next/image";
import React from "react";
import { LiaLongArrowAltRightSolid } from "react-icons/lia";

export const Banner = () => {
  return (
    <section>
      <div className="flex min-h-[640px] bg-cherry-red items-center">
        <div className="flex-initial min-w-[1000px] bg-black h-full">
          <Image
            src={"/images/car1.webp"}
            alt="car"
            width={1000}
            height={1000}
            className="object-cover w-full h-full"
          />
        </div>
        <div className="flex-1 bg-cherry-red p-20">
          <div className="max-w-2xl ">
            <h1 className="font-heading text-5xl xs:text-6xl md:text-8xl xl:text-10xl font-bold text-off-white mb-8 sm:mb-14">
              <span>World Best Car Sale</span>
              <span className="font-serif italic pl-3">Ever</span>
            </h1>
          </div>
          <div className="md:text-xl text-off-white font-semibold  mb-14 s">
            The next new nameplate coming from Tata Motors is the Curvv, which
            is set to be offered in both internal combustion engine (ICE) and EV
            guises. While the Tata Curvv EV will go on sale first on August 7,
            the Tata Curvv ICE will likely be launched in the following month
          </div>
          <div className="md:flex max-w-xs sm:max-w-sm md:max-w-none cursor-pointer">
            <div className="mb-6 md:mb-0 md:mr-8 pt-3 text-off-white hover:pl-4 transition-all transition-duration-[200]">
              <LiaLongArrowAltRightSolid size={42} />
            </div>

            <div className="max-w-md">
              <p className="md:text-xl text-off-white font-semibold">
                Not Sure, Which car to buy? <br />
                Click here
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
