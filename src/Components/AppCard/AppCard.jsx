import React from "react";
import { FaStar } from "react-icons/fa";
import { MdOutlineFileDownload } from "react-icons/md";

const AppCard = ({ app }) => {
  const { image, title, downloads, ratingAvg } = app;
  return (
    <div className="w-[300px] p-4 shadow-[0_0_12px_rgba(0,0,0,0.25)] duration-300 hover:translate-y-[-12px] hover:cursor-pointer">
      <img className="w-full" src={image} alt={title} />
      <h3 className="text-xl font-medium text-[#001931]">{title}</h3>
      <div className="flex items-center justify-between">
        <span className="flex items-center">
          <MdOutlineFileDownload /> {downloads / 1000000}M
        </span>
        <span className="flex items-center">
          <FaStar /> {ratingAvg}
        </span>
      </div>
    </div>
  );
};

export default AppCard;
