import React from "react";
import icon_download from "../../assets/icon-downloads.png";
import icon_rating from "../../assets/icon-ratings.png";
import { removeFromLocalStorage } from "../../Utilities/LocalStorage/LocalStorage";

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
          <div className="flex gap-4">
            <div className="flex items-center">
              <img
                className="mr-1 h-4 w-4"
                src={icon_download}
                alt="download"
              />
              <span>{downloads_modified}M</span>
            </div>
            <div className="flex items-center">
              <img className="mr-1 h-4 w-4" src={icon_rating} alt="review" />
              <span>{ratingAvg}</span>
            </div>
            <div>
              <span className="text-[#627382]">{size}MB</span>
            </div>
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
