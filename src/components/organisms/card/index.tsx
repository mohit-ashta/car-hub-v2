import Image from "next/image";
import Link from "next/link";
import React from "react";
import { CiLocationOn } from "react-icons/ci";

interface cardProps {
  title: string;
  distance: string;
  fuelType: string;
  location: string;
  price: string;
  address: string;
  link?: string;
  imageSrc: string;
}
export const Card: React.FC<cardProps> = ({
  title,
  distance,
  fuelType,
  location,
  address,
  price,
  imageSrc,
  link,
}) => {
  return (
    <div className="w-full">
      <Link className="block bg-white border  rounded-xl" href={link || "#"}>
        <div className="h-[257px]">
          <Image
            width={1000}
            height={1000}
            className="w-full h-full object-cover object-center rounded-lg"
            src={imageSrc}
            alt=""
          />
        </div>
        <div className="p-6">
          <p className="mb-3 text-xl font-medium text-cherry-red">{title}</p>
          <p className="mb-3 text-sm gap-3 flex">
            <span>{distance}</span>
            <span>{fuelType}</span>
            <span>{location}</span>
          </p>
          <p className="mb-3 text-xl font-medium text-cherry-red">{price}</p>
          <div className="flex flex-wrap items-center justify-between -m-2  border-t border-dashed">
            <div className="mt-3">
              <p className="text-neutral-500 flex items-center gap-2">
                <CiLocationOn className="text-cherry-red" size={22} />
                {address}
              </p>
            </div>
          </div>
        </div>
      </Link>
    </div>
  );
};
