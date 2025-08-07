import React from "react";
import { CheckCircle, AlertCircle, Flame } from "lucide-react";

const RiskBadge = ({ risk }) => {
  const colors = {
    Low: "text-green-700 bg-white border-2 border-green-700",
    Medium: "text-red-600 bg-red-50 border-2 border-red-600",
    High: "text-white bg-red-600 border-2 border-red-600",
  };

  const icons = {
    Low: <CheckCircle className="w-5 h-5 mr-1" />,
    Medium: <AlertCircle className="w-5 h-5 mr-1" />,
    High: <Flame className="w-5 h-5 mr-1" />,
  };

  return (
    <span
      className={`inline-flex items-center px-3 py-1 rounded-full font-semibold text-sm ${colors[risk]}`}
    >
      {icons[risk]}
      {risk}
    </span>
  );
};

const ResultCard = ({ result }) => {
  if (!result) return null;

  const { month, latitude, longitude, prediction } = result;

  return (
    <div className="mt-8 max-w-xl mx-auto bg-white p-6 rounded-2xl shadow-md border border-red-100">
      <h2 className="text-xl font-bold text-red-700 mb-4 text-center">
        📊 Prediction Result
      </h2>

      <div className="text-sm text-gray-600 mb-2">
        <p>
          <strong>Month:</strong> {month}
        </p>
        <p>
          <strong>Location:</strong> {latitude}, {longitude}
        </p>
      </div>

      <div className="mt-4 text-center">
        <p className="text-md text-red-700 mb-2">Predicted Risk Level:</p>
        <RiskBadge risk={prediction} />
      </div>
    </div>
  );
};

export default ResultCard;