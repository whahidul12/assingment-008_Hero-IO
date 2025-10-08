import React from "react";
import { useLoaderData } from "react-router";
import AppCard from "../AppCard/AppCard";

const Appss = () => {
  const ALL_APP_DATA = useLoaderData();
  const HERO_SECTION_ALL_APP_DATA = ALL_APP_DATA.slice(0, 8);
  return (
    <section className="mx-auto grid max-w-7xl grid-cols-1 place-items-center gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {HERO_SECTION_ALL_APP_DATA.map((app) => (
        <AppCard key={app.id} app={app}></AppCard>
      ))}
    </section>
  );
};

export default Appss;
