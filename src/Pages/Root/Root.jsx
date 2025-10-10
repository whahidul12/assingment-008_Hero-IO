import React from "react";
import Navbar from "../../Components/Navbar/Navbar";
import Footer from "../../Components/Footer/Footer";
import { Outlet, useNavigation } from "react-router";
import LoadingScreen from "../../Components/LoadingScreen/LoadingScreen";

const Root = () => {
  const navigation = useNavigation();

  if (navigation.state === "loading") {
    return <LoadingScreen />;
  }
  return (
    <>
      <Navbar></Navbar>
      <Outlet></Outlet>
      <Footer></Footer>
    </>
  );
};

export default Root;
