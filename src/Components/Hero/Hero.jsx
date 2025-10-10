import React from "react";
import hero_img from "../../assets/hero.png";
import playStore_img from "../../assets/palyStore-Icon.png";
import appStore_img from "../../assets/appStore-icon.png";
import { Link } from "react-router";

const Hero = () => {
  return (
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
        <Link to={"https://play.google.com/store/games"}>
          <button className="btn mr-12 p-6 shadow-lg">
            <img className="w-8" src={playStore_img} alt="play store icon" />
            <span className="text-xl font-semibold">Google Play</span>
          </button>
        </Link>
        <Link to={"https://www.apple.com/app-store/"}>
          <button className="btn p-6 shadow-lg">
            <img className="w-8" src={appStore_img} alt="app store icon" />
            <span className="text-xl font-semibold">App Store</span>
          </button>
        </Link>
      </div>
      <img
        className="mx-auto h-fit w-4/5 xl:h-[50vh] xl:w-fit"
        src={hero_img}
        alt="hero"
      />
    </section>
  );
};

export default Hero;
