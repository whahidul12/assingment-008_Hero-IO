import React from "react";
import { removeFromLocalStorage } from "../../Utilities/LocalStorage/LocalStorage";
import { MdOutlineFileDownload } from "react-icons/md";
import { FaStar } from "react-icons/fa";

const InstalledAppCard = ({ app, onUninstall }) => {
  const { image, id, title, downloads, ratingAvg, size } = app;
  const downloads_modified = downloads / 1000000;

  const handleUninstall = () => {
    removeFromLocalStorage(id);
    onUninstall(id);
  };

  return (
    <div className="mb-4 flex flex-col items-start justify-between bg-white p-4 shadow-xl sm:flex-row sm:items-center">
      <div className="flex items-center">
        <img className="mr-4 w-20" src={image} alt={title} />
        <div>
          <h3 className="mb-4 text-xl font-medium">{title}</h3>
          <div className="flex gap-2 sm:gap-4">
            <span className="flex items-center px-0 py-1.5 text-[#00D390] sm:px-2.5">
              <MdOutlineFileDownload className="mr-0 sm:mr-1" />
              {downloads_modified}M
            </span>
            <span className="flex items-center px-0 py-1.5 text-[#FF8811] sm:px-2.5">
              <FaStar className="mr-0 sm:mr-1" />
              {ratingAvg}
            </span>
            <span className="flex items-center px-0 py-1.5 text-[#627382] sm:px-2.5">
              {size}MB
            </span>
          </div>
        </div>
      </div>
      <button
        onClick={handleUninstall}
        className="btn mt-4 bg-[#00D390] text-white sm:mt-0"
      >
        Uninstall
      </button>
    </div>
  );
};

export default InstalledAppCard;
