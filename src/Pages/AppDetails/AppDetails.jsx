import React, { useState } from "react";
import { useLoaderData, useParams } from "react-router";
import icon_download from "../../assets/icon-downloads.png";
import icon_rating from "../../assets/icon-ratings.png";
import icon_review from "../../assets/icon-review.png";
import {
  addToLocalStorage,
  getLocalStorage,
} from "../../Utilities/LocalStorage/LocalStorage";
import {
  Bar,
  BarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import Swal from "sweetalert2";

const AppDetails = () => {
  const [isInstalled, setIsInstalled] = useState(false);
  const stringFromLocalStorage = getLocalStorage();
  const dataFromLocalStorage = stringFromLocalStorage.map((id) => parseInt(id));

  const handleAddToInstallList = (id) => {
    setIsInstalled(true);
    addToLocalStorage(id);
    //sweet alert
    let timerInterval;
    Swal.fire({
      title: "Thanks for installing our App",
      html: "Installation will be complete in <b></b> milliseconds.",
      timer: 2000,
      timerProgressBar: true,
      didOpen: () => {
        Swal.showLoading();
        const timer = Swal.getPopup().querySelector("b");
        timerInterval = setInterval(() => {
          timer.textContent = `${Swal.getTimerLeft()}`;
        }, 100);
      },
      willClose: () => {
        clearInterval(timerInterval);
      },
    }).then((result) => {
      /* Read more about handling dismissals below */
      if (result.dismiss === Swal.DismissReason.timer) {
        console.log("I was closed by the timer");
      }
    });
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
  const ratingData = [...singleApp.ratings].reverse();

  const downloads_modified = downloads / 1000000;
  const reviews_modified = reviews / 1000;
  return (
    <section className="mx-auto mt-20 max-w-7xl px-4">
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
          {
            <button
              onClick={() => handleAddToInstallList(id)}
              className={`btn w-60 bg-[#00D390] text-[#f5f5f5] shadow-sm ${dataFromLocalStorage.find((appId) => appId === id) ? "btn-disabled text-gray-600" : ""}`}
            >
              {dataFromLocalStorage.find((appId) => appId === id)
                ? "installed"
                : `Install Now (${size} MB)`}
            </button>
          }
        </div>
      </section>

      <section className="my-20 px-4">
        <h2 className="mb-6 text-2xl font-semibold text-[#001931]">Ratings</h2>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={ratingData} layout="vertical">
            <XAxis tickLine={false} axisLine={false} type="number" />
            <YAxis
              tickLine={false}
              axisLine={false}
              type="category"
              dataKey="name"
            />
            <Tooltip
              contentStyle={{
                backgroundColor: "#f5f5f5",
                border: "none",
                borderRadius: "8px",
                color: "#333",
                boxShadow: "0 0 9px #333",
              }}
              cursor={{ fill: "#00000011" }}
            />
            <Bar dataKey="count" fill="#FF8811" />
          </BarChart>
        </ResponsiveContainer>
      </section>

      <section>
        <h2 className="mb-6 text-2xl font-semibold text-[#001931]">
          Description
        </h2>
        <p className="mb-20">{description}</p>
      </section>
    </section>
  );
};

export default AppDetails;
