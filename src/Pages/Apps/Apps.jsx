import React from "react";
import { useLoaderData } from "react-router";
import AppCard from "../../Components/AppCard/AppCard";
const Apps = () => {
  const ALL_APP_DATA = useLoaderData();
  return (
    <main className="mx-auto max-w-7xl">
      <section className="pt-20 pb-10 text-center">
        <h1 className="mb-4 text-5xl font-bold text-[#001931]">
          Our All Applications
        </h1>
        <p className="text-xl text-[#627382]">
          Explore All Apps on the Market developed by us. We code for Millions
        </p>
      </section>
      <section className="flex items-center justify-between">
        <div>({ALL_APP_DATA.length}) Apps Found</div>
        <div>
          <label className="input">
            <svg
              className="h-[1em] opacity-50"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
            >
              <g
                strokeLinejoin="round"
                strokeLinecap="round"
                strokeWidth="2.5"
                fill="none"
                stroke="currentColor"
              >
                <circle cx="11" cy="11" r="8"></circle>
                <path d="m21 21-4.3-4.3"></path>
              </g>
            </svg>
            <input type="search" placeholder="Search Apps" />
          </label>
        </div>
      </section>
      <section className="my-4 grid grid-cols-1 place-items-center gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {ALL_APP_DATA.map((app) => (
          <AppCard key={app.id} app={app}></AppCard>
        ))}
      </section>
    </main>
  );
};

export default Apps;
