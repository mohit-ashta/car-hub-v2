import { CarListWidgets } from "@/components/organisms/home/car-list-widgets/index";
import { Banner } from "@/components/organisms/home/banner";
import { UpcomingCars } from "@/components/organisms/home/upcoming-cars";
import { Layout } from "@/components/organisms/layout";
import React from "react";
import { CarService } from "@/components/organisms/home/car-services";
import { Blog } from "@/components/organisms/home/blog";
import { ChooseCar } from "@/components/organisms/home/choose-car";
import { Stats } from "@/components/organisms/home/stats";

export const HomeTemplate = () => {
  return (
    <Layout>
      <Banner />
      <CarListWidgets />
      <UpcomingCars />
      <CarService />
      <Blog />
      <ChooseCar />
      <Stats />
    </Layout>
  );
};
