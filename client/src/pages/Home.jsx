import React from "react";
import Navbar from "../Component/Navbar";
import Hero from "./Hero";

import { useSearch } from "../Context/SearchContext";


const Home = () => {
  const { searchTerm } = useSearch();

  return (
    <>
     <Navbar />
      <Hero />
    </>
  );
};

export default Home;
