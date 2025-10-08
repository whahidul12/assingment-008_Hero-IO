import React from "react";
import hero_img from "../../assets/hero.png";
import playStore_img from "../../assets/palyStore-Icon.png";
import appStore_img from "../../assets/appStore-icon.png";

const Hero = () => {
  return (
    <>
      <section className="mx-auto max-w-7xl">
        <div className="pt-20 pb-10 text-center">
          <h1 className="text-7xl font-bold text-[#001931]">
            We Build <br />
            <span className="text-[#9F62F2]">Productive</span> Apps
          </h1>
          <p className="mx-auto max-w-3xl pt-4 pb-10 text-[#627382]">
            HERO.IO, we craft innovative apps designed to make everyday life
            simpler, smarter, and more exciting. Our goal is to turn your ideas
            into digital experiences that truly make an impact.
          </p>
          <button className="btn mr-12 p-6 shadow-lg">
            <img className="w-8" src={playStore_img} alt="play store icon" />
            <span className="text-xl font-semibold">Google Play</span>
          </button>
          <button className="btn p-6 shadow-lg">
            <img className="w-8" src={appStore_img} alt="app store icon" />
            <span className="text-xl font-semibold">App Store</span>
          </button>
        </div>
        <img
          className="mx-auto h-fit w-4/5 xl:h-[50vh] xl:w-fit"
          src={hero_img}
          alt="hero"
        />
      </section>
      <section className="bg-[linear-gradient(150deg,#632EE3_0%,#9F62F2_70%)] py-20 text-center text-white">
        <h1 className="px-4 pb-10 text-5xl font-bold">
          Trusted by Millions, Built for You
        </h1>
        <div className="mx-auto flex flex-wrap items-center justify-center">
          <div className="mt-4 w-72 text-center sm:w-[342px] lg:mt-0">
            <h4 className="text-base font-extralight">Total Downloads</h4>
            <h4 className="my-4 text-6xl font-extrabold">29.6M</h4>
            <h4 className="text-base font-extralight">
              21% more than last month
            </h4>
          </div>
          <div className="mt-4 w-72 text-center sm:w-[342px] lg:mt-0">
            <h4 className="text-base font-extralight">Total Reviews</h4>
            <h4 className="my-4 text-6xl font-extrabold">906K</h4>
            <h4 className="text-base font-extralight">
              46% more than last month
            </h4>
          </div>
          <div className="mt-4 w-72 text-center sm:w-[342px] lg:mt-0">
            <h4 className="text-base font-extralight">Active Apps</h4>
            <h4 className="my-4 text-6xl font-extrabold">132+</h4>
            <h4 className="text-base font-extralight">31 more will Launch</h4>
          </div>
        </div>
      </section>
    </>
  );
};

export default Hero;
