import Image from "next/image";
import React from "react";
import { MdArrowDropDown } from "react-icons/md";

export const ChooseCar = () => {
  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-4">
        <h2 className="mb-4 text-6xl md:text-7xl text-center  font-heading font-heading tracking-px-n leading-tight text-cherry-red">
          Know more to choose better
        </h2>
        <p className="mb-10 font-medium text-gray-600 text-center leading-relaxed md:max-w-lg mx-auto ">
          Choose Your Car Based on Your Budget and City
        </p>
        <div className="flex flex-wrap justify-center -m-4">
          <div className="w-full md:w-1/3 p-4">
            <div className="w-full">
              <section>
                <div className="container mx-auto">
                  <div className="p-8 bg-off-white rounded-xl h-full border-red-600 border shadow-xl">
                    <form>
                      <div className="flex flex-wrap items-center -mx-4 pb-8 mb-8 border-b border-red-600 border-opacity-20">
                        <div className="w-full sm:w-1/3 px-4 mb-4 sm:mb-0">
                          <span className="text-sm font-medium text-cherry-red">
                            Car Name
                          </span>
                        </div>
                        <div className="w-full sm:w-2/3 px-4">
                          <div className="max-w-xl">
                            <div className="w-full ">
                              <input
                                className="block py-4 px-3 w-full text-sm text-cherry-red  font-medium outline-none bg-transparent border border-red-600  rounded-lg"
                                id="formInput1-1"
                                type="text"
                                placeholder="Alto"
                              />
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="flex flex-wrap items-center -mx-4 pb-8 mb-8 border-b border-red-600 border-opacity-20">
                        <div className="w-full sm:w-1/3 px-4 mb-4 sm:mb-0">
                          <span className="text-sm font-medium text-cherry-red">
                            Select Budget
                          </span>
                        </div>
                        <div className="w-full sm:w-2/3 px-4">
                          <div className="max-w-xl">
                            <div className="relative block px-3 w-full text-sm text-cherry-red  font-medium border border-red-600 rounded-lg">
                              <span className="absolute top-1/2 right-0 mr-5 transform -translate-y-1/2">
                                <MdArrowDropDown size={23} />
                              </span>
                              <select
                                className="w-full py-4 appearance-none bg-transparent outline-none"
                                id="formInput1-6"
                                name=""
                              >
                                <option
                                  className="bg-offwhite text-cherry-red"
                                  value="1"
                                >
                                  32 lac
                                </option>
                                <option
                                  className="bg-offwhite text-cherry-red"
                                  value="1"
                                >
                                  12 lac
                                </option>
                                <option
                                  className="bg-offwhite text-cherry-red"
                                  value="1"
                                >
                                  12 lac
                                </option>
                              </select>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="flex flex-wrap items-center -mx-4 pb-8 mb-8 border-b border-red-600 border-opacity-20">
                        <div className="w-full sm:w-1/3 px-4 mb-4 sm:mb-0">
                          <span className="text-sm font-medium text-cherry-red">
                            Select City
                          </span>
                        </div>
                        <div className="w-full sm:w-2/3 px-4">
                          <div className="max-w-xl">
                            <div className="relative block px-3 w-full text-sm font-medium border border-red-600   rounded-lg">
                              <span className="absolute top-1/2 right-0 mr-5 transform -translate-y-1/2">
                                <MdArrowDropDown size={23} />
                              </span>
                              <select
                                className="w-full py-4 text-cherry-red  appearance-none bg-transparent outline-none"
                                id="formInput1-7"
                                name=""
                              >
                                <option
                                  className="bg-offwhite text-cherry-red"
                                  value="1"
                                >
                                  Mohali
                                </option>
                                <option
                                  className="bg-offwhite text-cherry-red"
                                  value="1"
                                >
                                  delhi
                                </option>
                                <option
                                  className="bg-offwhite text-cherry-red"
                                  value="1"
                                >
                                  sangrur
                                </option>
                              </select>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div>
                        <button className="text-off-white bg-cherry-red px-4 py-2 rounded-xl w-full">
                          Search Your Car
                        </button>
                      </div>
                    </form>
                  </div>
                </div>
                <div className="min-w-[100px] mt-8">
                  <Image
                    width={1000}
                    height={1000}
                    src={"/images/service1.webp"}
                    alt="car"
                    className="object-cover h-full w-full  rounded-xl border-red-600 border  shadow-xl"
                  />
                </div>
              </section>
            </div>
          </div>
          <div className="w-full md:flex-1 p-4 ">
            <div className=" border-red-600 border  shadow-lg relatxle flex flex-col justify-center items-center p-8 h-full text-center bg-off-white overflow-hidden rounded-3xl">
              <div className="absolute bottom-0 left-1/2 min-w-max transform -translate-x-1/2">
                <div className="absolute bg-gradient-radial-gray w-full h-full"></div>
                <img
                  src="zanrly-assets/images/headers/pattern-grid-white.svg"
                  alt=""
                />
              </div>
              <div className="relative max-w-lg">
                <span className="inline-block mb-3 text-sm text-cherry-red font-bold uppercase tracking-widest">
                  Best caption here
                </span>
                <h1 className="font-heading mb-6 text-5xl text-gray-900 font-black  font-serif">
                  <span>Delivery better Car</span>
                  <span className="text-cherry-red mx-2">faster</span>
                  <span>than ever.</span>
                </h1>
                <p className="mb-8 text-xl font-bold">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis
                  venenatis volutpat velit, quis iaculis velit bibendum a.
                  Maecenas accumsan fermentum nisl.
                </p>
                <div className="flex flex-wrap justify-center -m-2">
                  <div className="w-full md:w-auto p-2">
                    <a
                      className="block w-full px-4 py-2.5 text-sm text-center text-off-white font-bold bg-cherry-red   rounded-full"
                      href="#"
                    >
                      Get Started
                    </a>
                  </div>
                  <div className="w-full md:w-auto p-2">
                    <a
                      className="block w-full px-4 py-2.5 text-sm text-center text-off-white font-bold bg-cherry-red rounded-full"
                      href="#"
                    >
                      Watch Video
                    </a>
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
