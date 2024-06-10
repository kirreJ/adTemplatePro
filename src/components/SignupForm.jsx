import React, { useState } from "react";
import RemoveRedEyeIcon from "@mui/icons-material/RemoveRedEye";
import { Link } from "react-router-dom";
import { Button } from "./global/Button";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { auth } from "../assets/js/api/Auth";

export const SignupForm = () => {
  const [fullname, setFullname] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [signStart, setsignStart] = useState(false);

  const notificationToUser = (message) => toast(message);
  return (
    <form
      className="p-5  w-[500px]"
      onSubmit={async (e) => {
        e.preventDefault();
        setsignStart(true);
        await auth.userRegister(fullname, email, password, notificationToUser);
        setsignStart(false);
      }}
    >
      <ToastContainer />
      <h1 className="text-[#111926] text-[25px] mb-1 font-bold">
        Sign up to Ad Maker
      </h1>
      <p className="text-[#111926] text-[16px] mb-2">
        Welcome again to Ad Maker we would like to sign in and enjoy our Tool
      </p>

      <div className="mt-4">
        <label
          for="#"
          className="text-[#111926] font-bold text-[17px] mb-2 block"
        >
          Email
        </label>
        <div className="flex  border-[#ddd]  w-full rounded-[12px] border-[1px]  h-[50px] items-center px-3 ">
          <input
            type="email"
            className="bg-[transparent] text-[#111926] text-[16px] flex-1 w-full outline-none border-0"
            placeholder="Enter Email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
            }}
          />
        </div>
      </div>
      <div className="mt-4">
        <label
          for="#"
          className="text-[#111926] font-bold text-[17px] mb-2 block"
        >
          Password
        </label>
        <div className="flex  border-[#ddd]  w-full rounded-[12px] border-[1px]  h-[50px] items-center px-3 ">
          <input
            type="password"
            className="bg-[transparent] text-[#111926] text-[16px] flex-1 w-full outline-none border-0"
            placeholder="Enter Password"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
            }}
          />
          <RemoveRedEyeIcon />
        </div>

        <Button classname="mt-8">
          {signStart === false ? "Sign up" : <div className="loader"></div>}
        </Button>

        <p className="text-[#111926] text-center mt-5  text-[17px] mb-2 block">
          Already have an account?{" "}
          <Link to="/" className="font-bold">
            Sign in
          </Link>
        </p>
      </div>
    </form>
  );
};
