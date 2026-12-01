import React from "react";
import { LuCalendarClock, LuWashingMachine, LuTruck } from "react-icons/lu";

const StatCards = () => {
  return (
    <>
      {/* <Card
        title="Active Washes"
        value="$120,054.24"
        pillText="2.75%"
        trend="Up"
        period="From Jan 1st - Jul 31st"
      />
      <Card
        title="Awaiting Pickup"
        value="$27.97"
        pillText="1.01%"
        trend="Down"
        period="From Jan 1st - Jul 31st"
      /> */}
      <Card title="Awaiting Pickup" value="4" Icon={LuCalendarClock} />
      <Card title="In Progress" value="5" Icon={LuWashingMachine} />
      <Card title="Ready for Delivery" value="1" Icon={LuTruck} />
    </>
  );
};

export default StatCards;

const Card = ({ title, value, Icon }) => {
  return (
    <div className="p-4 col-span-4 rounded-lg border border-stone-300">
      <div className="flex items-center gap-2">
        <span className="text-xl flex items-center font-medium px-2 py-1 rounded">
          <Icon size={25} />
        </span>

        <div>
          <h3 className="text-stone-500 text-sm font-medium">{title}</h3>
          <p className="text-2xl font-semibold">{value}</p>
        </div>
      </div>
    </div>
  );
};
