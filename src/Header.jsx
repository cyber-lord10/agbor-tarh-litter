import React from "react";

const Header = () => {
  return (
    <header className="bg-gradient-to-r from-green-600 to-lime-500 p-6 shadow-md rounded-b-3xl">
      <div className="max-w-7xl mx-auto text-center">
        <h1 className="text-4xl font-bold text-white tracking-wide drop-shadow-md">
          Litter Risk Predictor
        </h1>
        <p className="text-white text-lg mt-2 font-light">
          Predicting litter zones using data mining and machine learning
        </p>
      </div>
    </header>
  );
};

export default Header;
