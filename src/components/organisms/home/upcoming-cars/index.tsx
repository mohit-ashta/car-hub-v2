import { oldCarData } from "@/constants/old-car-data";
import React from "react";
import { Card } from "../../card";

import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/swiper-bundle.css";
import "swiper/swiper-bundle.css";
import "swiper/css";
import "swiper/css/pagination";
import { Navigation } from "swiper/modules";

export const UpcomingCars = () => {
  return (
    <section className="pb-24 overflow-hidden">
      <div className="container px-4 mx-auto">
        <div className=" mb-3">
          <h2 className="font-heading text-3xl font-semibold text-cherry-red">Upcoming Cars</h2>
        </div>
        <Swiper
          direction={"horizontal"}
          pagination={{
            clickable: true,
          }}
          modules={[Navigation]}
          spaceBetween={30}
          slidesPerView={4}
          navigation={true}
          autoplay={true}
          className="mySwiper"
        >
          {oldCarData.map((item) => (
            <SwiperSlide key={item.id}>
              <Card
                address={item.address}
                distance={item.distance}
                fuelType={item.fuelType}
                imageSrc={item.imageSrc}
                location={item.location}
                price={item.price}
                title={item.title}
              />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};
