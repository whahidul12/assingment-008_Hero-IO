import React from "react";
import { Link, useRouteError } from "react-router";
import Navbar from "../../Components/Navbar/Navbar";
import Footer from "../../Components/Footer/Footer";

const ErrorPageWithLayout = () => {
  const error = useRouteError();
  console.log(error);

  return (
    <>
      <Navbar />
      <div className="flex min-h-screen flex-col items-center justify-center px-4">
        <div className="text-center">
          <h1 className="mb-4 text-9xl font-bold text-[#632EE3]">404</h1>
          <h2 className="mb-4 text-4xl font-bold text-[#001931]">
            Oops! Page Not Found
          </h2>
          <p className="mb-8 text-xl text-[#627382]">
            The page you're looking for doesn't exist or has been moved.
          </p>
          <p>Error Says: {error.data}</p>

          <div className="flex flex-wrap justify-center gap-4">
            <Link to={-1}>
              <button className="btn bg-[linear-gradient(150deg,#632EE3_0%,#9F62F2_70%)] text-white">
                Go Back Home
              </button>
            </Link>
            <Link to="/apps">
              <button className="btn bg-[#00D390] text-white">
                Browse Apps
              </button>
            </Link>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default ErrorPageWithLayout;
