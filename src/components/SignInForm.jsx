import React, { useState } from "react";
import RemoveRedEyeIcon from "@mui/icons-material/RemoveRedEye";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "./global/Button";
import { auth } from "../assets/js/api/Auth";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export const SignInForm = () => {
  const [email, setEmail] = useState();
  const [password, setPassword] = useState();
  const [signStart, setsignStart] = useState(false);
  const [PasswordType, setPasswordType] = useState(false);

  const navigate = useNavigate();

  const notificationToUser = (message) => toast(message);

  return (
    <div className="p-5  w-[500px]">
      <ToastContainer />
      <h1 className="text-[#111926] text-[25px] mb-1 font-bold">
        Sign in to Ad Maker
      </h1>
      <p className="text-[#111926] text-[16px] mb-2">
        Welcome again to Ad Maker we would like to sign in and enjoy our Tool
      </p>
      <form
        onSubmit={async (e) => {
          e.preventDefault();
          setsignStart(true);
          await auth.userLogin(email, password, notificationToUser, navigate);
          setsignStart(false);
        }}
      >
        <div className="mt-4">
          <label
            htmlFor="#"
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
            htmlFor="#"
            className="text-[#111926] font-bold text-[17px] mb-2 block"
          >
            Password
          </label>
          <div className="flex  border-[#ddd]  w-full rounded-[12px] border-[1px]  h-[50px] items-center px-3 ">
            <input
              type={`${PasswordType ? "text" : "password"}`}
              className="bg-[transparent] text-[#111926] text-[16px] flex-1 w-full outline-none border-0"
              placeholder="Enter Password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
              }}
            />
            <RemoveRedEyeIcon
              onClick={(e) => {
                setPasswordType(!PasswordType);
              }}
            />
          </div>
        </div>
        <Button classname="mt-8">
          {signStart === false ? "Sign in" : <div className="loader"></div>}
        </Button>
      </form>
      <div className="flex items-center gap-3 mb-4 mt-5">
        <span className="flex-1 block h-[1px] border-[#ddd] border-[1px]"></span>
        <p className="text-[#111926] font-bold text-[17px]  block text-center">
          Or
        </p>
        <span className="flex-1 block h-[1px] border-[#ddd] border-[1px]"></span>
      </div>

      <p className="text-[#111926] text-center mt-5  text-[17px] mb-2 block">
        Dont have an account?{" "}
        <Link to="/signup" className="font-bold">
          Sign up
        </Link>
      </p>
    </div>
  );
};
