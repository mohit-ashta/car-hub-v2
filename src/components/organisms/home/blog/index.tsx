import { blogdata } from "@/constants/blogData";
import Image from "next/image";
import React from "react";

export const Blog = () => {
  return (
    <section className="pb-24 bg-off-white overflow-hidden">
      <div className="container px-4 mx-auto py-14">
        <h2 className="mb-4 text-6xl md:text-6xl text-center font-bold font-heading font-heading tracking-px-n leading-tight text-cherry-red ">
          News to help choose your car
        </h2>
        <p className="mb-24 font-medium text-gray-600 text-center leading-relaxed md:max-w-lg mx-auto">
          Lorem ipsum dolor sit amet, to the consectr adipiscing elit. Volutpat
          tempor to the condimentum vitae vel purus.
        </p>
        <div className="flex flex-wrap -m-8">
          {blogdata.map((blog) => (
            <div key={blog.id} className="w-full md:w-1/2 p-8">
              <div className="flex flex-wrap lg:items-center -m-4 shadow-md rounded-lg bg-white">
                <div className="w-auto p-4 ">
                  <div className="overflow-hidden rounded-xl w-[200px] h-[200px]">
                    <Image
                      width={1000}
                      height={1000}
                      className="transform hover:scale-105 transition ease-in-out duration-1000 h-full w-full object-cover object-center"
                      src={blog.image}
                      alt={blog.title}
                    />
                  </div>
                </div>
                <div className="flex-1 p-4">
                  <div className="md:max-w-xs">
                    <div className="flex flex-col justify-between h-full">
                      <div className="mb-6">
                        <p className="mb-1.5 text-sm text-gray-500 font-medium uppercase tracking-px">
                          {blog.title}
                        </p>
                        <a
                          className="inline-block hover:text-gray-800 hover:underline"
                          href="#"
                        >
                          <h3 className="text-md font-bold leading-normal">
                            {blog.description}
                          </h3>
                        </a>
                      </div>
                      <div className="flex flex-wrap items-center -m-1">
                        <div className="w-auto p-1">
                          <p className="text-sm font-semibold leading-relaxed">
                            {blog.author}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
