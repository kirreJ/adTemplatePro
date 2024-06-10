import React from "react";

export const Button = ({ children, classname, onClick = null }) => {
  return (
    <button
      onClick={
        onClick != null
          ? onClick
          : (e) => {
              return;
            }
      }
      className={`text-[#FFFFFF] tect-[16px] w-full h-[49px]
      rounded-[12px] transition-all hover:shadow-[rgba(13,_38,_76,_0.19)_0px_9px_20px]   flex items-center justify-center gap-2 bg-[#111926] ${classname}`}
    >
      {children}
    </button>
  );
};
