import React, { useState } from "react";
import { useLoaderData } from "react-router";
import AppCard from "../../Components/AppCard/AppCard";
import AppNotFound from "../AppNotFound/AppNotFound";

const Apps = () => {
  const ALL_APP_DATA = useLoaderData();
  const [search, setSearch] = useState("");

  const totalAppFound = ALL_APP_DATA.filter((app) =>
    app.title.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <>
      {totalAppFound.length > 0 ? (
        <main className="mx-auto max-w-7xl px-4">
          <section className="pt-20 pb-10 text-center">
            <h1 className="mb-4 text-4xl font-bold text-[#001931] md:text-5xl">
              Our All Applications
            </h1>
            <p className="text-lg text-[#627382] sm:text-xl">
              Explore All Apps on the Market developed by us. We code for
              Millions
            </p>
          </section>
          <section className="flex flex-col items-center justify-between px-4 md:flex-row">
            <div>({totalAppFound.length}) Apps Found</div>
            <div className="mt-4 w-[300px]">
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
                <input
                  onChange={(e) => setSearch(e.target.value)}
                  type="search"
                  placeholder="Search Apps"
                />
              </label>
            </div>
          </section>
          <section className="my-4 grid grid-cols-1 place-items-center gap-4 px-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {ALL_APP_DATA.filter((app) =>
              app.title.toLowerCase().includes(search.toLowerCase()),
            ).map((app) => {
              return <AppCard key={app.id} app={app}></AppCard>;
            })}
          </section>
        </main>
      ) : (
        <AppNotFound />
      )}
    </>
  );
};

export default Apps;
