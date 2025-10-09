import React, { useState } from "react";
import { useLoaderData, useParams } from "react-router";
import icon_download from "../../assets/icon-downloads.png";
import icon_rating from "../../assets/icon-ratings.png";
import icon_review from "../../assets/icon-review.png";

import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { addToLocalStorage } from "../../Utilities/LocalStorage/LocalStorage";

const AppDetails = () => {
  const [isInstalled, setIsInstalled] = useState(false);

  const handleAddToInstallList = (id) => {
    setIsInstalled(true);
    addToLocalStorage(id);
  };

  const appId = useParams();
  const number_id = parseInt(appId.id);
  const ALL_APP_DATA = useLoaderData();
  const singleApp = ALL_APP_DATA.find((app) => app.id === number_id);
  const {
    image,
    title,
    companyName,
    id,
    description,
    size,
    reviews,
    ratingAvg,
    downloads,
  } = singleApp;

  const downloads_modified = downloads / 1000000;
  const reviews_modified = reviews / 1000;
  return (
    <section className="mx-auto max-w-7xl px-4">
      <section className="flex flex-col md:flex-row">
        <img
          className="mx-auto h-64 w-64 sm:max-h-[350px] md:mx-0 md:max-w-[350px]"
          src={image}
          alt={title}
        />
        <div className="ml-6 flex flex-col">
          <h1 className="mt-4 text-3xl font-bold">{title}</h1>
          <p className="text-lg text-[#627382]">
            Developed by <span className="text-[#632EE3]">{companyName}</span>
          </p>
          <div className="my-4 flex flex-wrap gap-6">
            <div className="flex flex-col">
              <img className="w-10" src={icon_download} alt="download" />
              <p className="text-base">Downloads</p>
              <h3 className="text-3xl font-extrabold md:text-4xl">
                {downloads_modified % 1 !== 0
                  ? downloads_modified.toFixed(1)
                  : downloads_modified}
                M
              </h3>
            </div>
            <div className="flex flex-col">
              <img className="w-10" src={icon_rating} alt="rating" />
              <p className="text-base">Average Ratings</p>
              <h3 className="text-3xl font-extrabold md:text-4xl">
                {ratingAvg}
              </h3>
            </div>
            <div className="flex flex-col">
              <img className="w-10" src={icon_review} alt="review" />
              <p className="text-base">Total Reviews</p>
              <h3 className="text-3xl font-extrabold md:text-4xl">
                {reviews_modified % 1 !== 0
                  ? reviews_modified.toFixed(2)
                  : reviews_modified}
                K
              </h3>
            </div>
          </div>
          <button
            onClick={() => handleAddToInstallList(id)}
            className="btn w-60 bg-[#00D390] text-[#f5f5f5] shadow-sm"
          >
            {isInstalled ? "installed" : `Install Now (${size} MB)`}
          </button>
        </div>
      </section>

      <section>
        <BarChart
          width={730}
          height={250}
          data={singleApp.ratings}
          layout="vertical"
        >
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="count" />
          <YAxis dataKey="name" />
          <Tooltip />
          <Legend />
          <Bar dataKey="count" fill="#8884d8" />
        </BarChart>
      </section>

      <section>
        <h2>Description</h2>
        <p className="mt-6 mb-20">{description}</p>
      </section>
    </section>
  );
};

export default AppDetails;
