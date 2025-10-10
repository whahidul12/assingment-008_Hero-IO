import React from "react";

const TrustedBanner = () => {
  return (
    <section className="bg-[linear-gradient(150deg,#632EE3_0%,#9F62F2_70%)] py-20 text-center text-white">
      <h1 className="px-4 pb-10 text-4xl font-bold md:text-5xl">
        Trusted by Millions, Built for You
      </h1>
      <div className="mx-auto flex flex-wrap items-center justify-center">
        <div className="mt-4 w-72 text-center sm:w-[342px] lg:mt-0">
          <h4 className="text-base font-extralight">Total Downloads</h4>
          <h4 className="my-4 text-5xl font-extrabold md:text-6xl">29.6M</h4>
          <h4 className="text-base font-extralight">
            21% more than last month
          </h4>
        </div>
        <div className="mt-4 w-72 text-center sm:w-[342px] lg:mt-0">
          <h4 className="text-base font-extralight">Total Reviews</h4>
          <h4 className="my-4 text-5xl font-extrabold md:text-6xl">906K</h4>
          <h4 className="text-base font-extralight">
            46% more than last month
          </h4>
        </div>
        <div className="mt-4 w-72 text-center sm:w-[342px] lg:mt-0">
          <h4 className="text-base font-extralight">Active Apps</h4>
          <h4 className="my-4 text-5xl font-extrabold md:text-6xl">132+</h4>
          <h4 className="text-base font-extralight">31 more will Launch</h4>
        </div>
      </div>
    </section>
  );
};

export default TrustedBanner;
