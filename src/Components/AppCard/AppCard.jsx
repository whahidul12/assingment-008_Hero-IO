import React from "react";
import { FaStar } from "react-icons/fa";
import { MdOutlineFileDownload } from "react-icons/md";
import { Link } from "react-router";

const AppCard = ({ app }) => {
  const { image, id, title, downloads, ratingAvg } = app;

  const downloads_modified = downloads / 1000000;
  return (
    <Link to={`/app-details/${id}`}>
      <div className="w-[300px] p-4 shadow-[0_0_12px_rgba(0,0,0,0.25)] duration-300 hover:translate-y-[-12px] hover:cursor-pointer">
        <img className="w-full" src={image} alt={title} />
        <h3 className="mt-4 text-xl font-medium text-[#001931]">{title}</h3>
        <div className="flex items-center justify-between">
          <span className="flex items-center">
            <MdOutlineFileDownload className="mr-1" />
            {downloads_modified % 1 !== 0
              ? downloads_modified.toFixed(1)
              : downloads_modified}
            M
          </span>
          <span className="flex items-center">
            <FaStar className="mr-1" /> {ratingAvg}
          </span>
        </div>
      </div>
    </Link>
  );
};

export default AppCard;
