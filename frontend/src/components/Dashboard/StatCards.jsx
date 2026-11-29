import React from "react";
import { FiTrendingDown, FiTrendingUp } from "react-icons/fi";

const StatCards = () => {
  return (
    <>
      <Card
        title="Gross Revenue"
        value="$120,054.24"
        pillText="2.75%"
        trend="Up"
        period="From Jan 1st - Jul 31st"
      />
      <Card
        title="Avg Order"
        value="$27.97"
        pillText="1.01%"
        trend="Down"
        period="From Jan 1st - Jul 31st"
      />
      <Card
        title="Trailing Year"
        value="$278,054.24"
        pillText="60.75%"
        trend="Up"
        period="Previous 365 days"
      />
    </>
  );
};

export default StatCards;

const Card = ({
  title,
  value,
  pillText,
  trend,
  period,
}) => {
  return (
    <div className="p-4 col-span-4 rounded-lg border border-stone-300">
      <div className="flex mb-8 items-start justify-between">
        <div>
          <h3 className="text-stone-500 mb-2 text-sm">{title}</h3>
          <p className="text-3xl font-semibold">{value}</p>
        </div>

        <span
          className={`text-sx flex items-center gap-1 font-medium px-2 py-1 rounded ${trend === "Up" ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}
        >
          {trend === "Up" ? <FiTrendingUp /> : <FiTrendingDown />}
          {pillText}
        </span>
      </div>
      <p className="text-xs text-stone-500">{period}</p>
    </div>
  );
};
