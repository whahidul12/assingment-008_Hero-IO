import React from "react";
import appNotFoundImg from "../../assets/App-Error.png";
import { Link } from "react-router";

const Has = () => {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-4">
      <div className="text-center">
        <img className="mx-auto" src={appNotFoundImg} alt="error image" />
        <h2 className="my-4 text-3xl font-bold text-[#001931] sm:text-4xl">
          OPPS!! APP NOT FOUND
        </h2>
        <p className="mb-8 text-xl text-[#627382]">
          The App you are requesting is not found on our system. please try
          another apps
        </p>
        <Link to={-1}>
          <button className="btn bg-[linear-gradient(150deg,#632EE3_0%,#9F62F2_70%)] text-white">
            Go Back!
          </button>
        </Link>
      </div>
    </div>
  );
};

export default Has;
