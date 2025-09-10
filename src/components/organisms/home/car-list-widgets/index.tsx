import { oldCarData } from "@/constants/old-car-data";
import React from "react";
import { Card } from "../../card";

export const CarListWidgets = () => {
  return (
    <section className="py-24 overflow-hidden">
      <div className="container px-4 mx-auto">
        <div className=" mb-3">
          <h2 className="font-heading text-3xl font-semibold text-cherry-red ">
            Trusted used cars by budget
          </h2>
        </div>
        <div className="grid grid-cols-3 gap-10">
          {oldCarData.map((item) => (
            <Card
              key={item.id}
              address={item.address}
              distance={item.distance}
              fuelType={item.fuelType}
              imageSrc={item.imageSrc}
              location={item.location}
              price={item.price}
              title={item.title}
            />
          ))}
        </div>
        <div className="text-center mt-10">
          <button className="bg-cherry-red text-off-white font-mono px-3 py-2 rounded-sm">
            View All Latest Cars
          </button>
        </div>
      </div>
    </section>
  );
};
