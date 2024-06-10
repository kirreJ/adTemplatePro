import React from "react";
import { Link } from "react-router-dom";

export const Tabs = ({ active }) => {
  return (
    <div className="grid grid-cols-3 gap-2 mb-5">
      <Link
        to="/template1"
        className={`border-[1px] border-[#F1A462] text-[#F1A462]  p-2  flex-1  font-bold rounded text-center hover:bg-[#F1A462] hover:text-[#000]
        ${active == 1 && "!bg-[#F1A462] !text-[#000]"}  `}
      >
        Template One
      </Link>
      <Link
        to="/template2"
        className={`border-[1px] border-[#F1A462] text-[#F1A462]  p-2  flex-1  font-bold rounded text-center hover:bg-[#F1A462] hover:text-[#000]
        ${active == 2 && "!bg-[#F1A462] !text-[#000]"}  `}
      >
        Template Two
      </Link>
      <Link
        to="/template3"
        className={`border-[1px] border-[#F1A462] text-[#F1A462]  p-2  flex-1  font-bold rounded text-center hover:bg-[#F1A462] hover:text-[#000]
        ${active == 3 && "!bg-[#F1A462] !text-[#000]"}  `}
      >
        Template Three
      </Link>
      <Link
        to="/template4"
        className={`border-[1px] border-[#F1A462] text-[#F1A462]  p-2  flex-1  font-bold rounded text-center hover:bg-[#F1A462] hover:text-[#000]
        ${active == 4 && "!bg-[#F1A462] !text-[#000]"}  `}
      >
        Template Four
      </Link>
      <Link
        to="/template5"
        className={`border-[1px] border-[#F1A462] text-[#F1A462]  p-2  flex-1  font-bold rounded text-center hover:bg-[#F1A462] hover:text-[#000]
        ${active == 5 && "!bg-[#F1A462] !text-[#000]"}  `}
      >
        Template Five
      </Link>
    </div>
  );
};
