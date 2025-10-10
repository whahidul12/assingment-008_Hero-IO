import React, { useState } from "react";
import { useLoaderData } from "react-router";
import { getLocalStorage } from "../../Utilities/LocalStorage/LocalStorage";
import { FaCaretDown } from "react-icons/fa";
import InstalledAppCard from "../../Components/installedAppCard/installedAppCard";
import {
  TbSortAscendingNumbers,
  TbSortDescendingNumbers,
} from "react-icons/tb";

const Installation = () => {
  const ALL_APP_DATA = useLoaderData();
  const stringFromLocalStorage = getLocalStorage();
  const dataFromLocalStorage = stringFromLocalStorage.map((id) => parseInt(id));
  const [typeOrder, setTypeOrder] = useState("");

  const [installedApps, setInstalledApps] = useState(
    ALL_APP_DATA.filter((app) => dataFromLocalStorage.includes(app.id)),
  );

  const handleSort = (type) => {
    setTypeOrder(type);
    const sortedApps = [...installedApps].sort((a, b) => {
      return type === "descending" ? b.size - a.size : a.size - b.size;
    });

    setInstalledApps(sortedApps);
  };

  const onUninstall = (id) => {
    setInstalledApps(installedApps.filter((app) => app.id !== id));
  };

  return (
    <>
      <section className="mt-20 mb-10 py-4 text-center">
        <h1 className="mb-4 text-5xl font-bold text-[#001931]">
          Your Installed Apps
        </h1>
        <p className="text-xl text-[#627382]">
          Explore All Trending Apps on the Market developed by us
        </p>
      </section>
      <section className="flex flex-col items-center justify-between px-4 md:flex-row">
        <span>({installedApps.length}) Apps Found</span>
        <div className="dropdown dropdown-end">
          <div tabIndex={0} role="button" className="btn m-1">
            Sort By Downloads
            {typeOrder === "descending" ? (
              <TbSortDescendingNumbers className="text-2xl" />
            ) : typeOrder === "ascending" ? (
              <TbSortAscendingNumbers className="text-2xl" />
            ) : (
              ""
            )}
            <FaCaretDown className="animate-bounce" />
          </div>
          <ul
            tabIndex={0}
            className="dropdown-content menu bg-base-100 rounded-box z-1 w-52 p-2 shadow-sm"
          >
            <li>
              <a onClick={() => handleSort("descending")}>
                High to Low
                <TbSortDescendingNumbers className="text-2xl" />
              </a>
            </li>
            <li>
              <a onClick={() => handleSort("ascending")}>
                Low to High
                <TbSortAscendingNumbers className="text-2xl" />
              </a>
            </li>
          </ul>
        </div>
      </section>
      <section className="px-4">
        {installedApps.map((app) => (
          <InstalledAppCard
            key={app.id}
            app={app}
            onUninstall={onUninstall}
          ></InstalledAppCard>
        ))}
      </section>
    </>
  );
};

export default Installation;
