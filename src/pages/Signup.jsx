import React from "react";
import { SignupForm } from "../components/SignupForm";

export const Signup = () => {
  return (
    <div className="grid grid-cols-2">
      <div className="h-[100vh] relative ">
        <img
          src="https://images.unsplash.com/photo-1595152772835-219674b2a8a6?q=80&w=2960&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
          alt=""
          className="h-full w-full object-cover brightness-50"
        />
        <div className="absolute z-20 bottom-5 p-5">
          <h1 className="text-[#fff] text-[25px] mb-3 font-bold">
            Creating the Ad?
          </h1>
          <p className="text-[#fff] text-[18px] w-[80%]">
            Now you can easily create you any add using our online tool in few
            click and in minutes.
          </p>
        </div>
      </div>

      <div className="h-[100vh] relative flex items-center justify-center">
        <SignupForm />
      </div>
    </div>
  );
};
