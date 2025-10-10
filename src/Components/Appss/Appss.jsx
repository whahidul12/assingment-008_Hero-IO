import React from "react";
import { Link, useLoaderData } from "react-router";
import AppCard from "../AppCard/AppCard";

const Appss = () => {
  const ALL_APP_DATA = useLoaderData();
  const HERO_SECTION_ALL_APP_DATA = ALL_APP_DATA.slice(0, 8);
  return (
    <section className="my-20">
      <div className="text-center">
        <h2 className="mb-4 text-4xl font-bold text-[#001931] md:text-5xl">
          Trending Apps
        </h2>
        <p className="px-4 text-xl text-[#627382]">
          Explore All Trending Apps on the Market developed by us
        </p>
      </div>
      <div className="mx-auto my-10 grid max-w-7xl grid-cols-1 place-items-center gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {HERO_SECTION_ALL_APP_DATA.map((app) => (
          <AppCard key={app.id} app={app}></AppCard>
        ))}
      </div>
      <div className="text-center">
        <Link to={"/apps"}>
          <button className="btn mx-auto w-36 bg-[linear-gradient(150deg,#632EE3_0%,#9F62F2_70%)] text-white">
            Show All
          </button>
        </Link>
      </div>
    </section>
  );
};

export default Appss;
