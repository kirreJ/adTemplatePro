import React, { useEffect } from "react";
import header from "../assets/img/header.png";
import product from "../assets/img/product.png";
import { temp3Logic } from "../assets/js/temp3";
import Draggable from "react-draggable";
import { Link } from "react-router-dom";
export const Temp3 = () => {
  useEffect(() => {
    temp3Logic();
  }, []);

  return (
    <div className="grid overflow-hidden grid-cols-2">
      <div className="h-[100vh] py-20 overflow-auto no-scrollbar">
        <div className="auth-shadow trigger trigger1 w-[90%] mx-auto">
          <form className="form-login">
            <div className="flex items-center gap-2 mb-5">
              <Link
                to="/"
                className="bg-[#F1A462] p-2 flex-1 font-bold rounded text-center"
              >
                Template One
              </Link>
              <Link
                to="/template2"
                className="border-[1px] border-[#F1A462] text-[#F1A462]  p-2  flex-1  font-bold rounded text-center hover:bg-[#F1A462] hover:text-[#000]"
              >
                Template Two
              </Link>
              <Link
                to="/template3"
                className="border-[1px] border-[#F1A462] text-[#F1A462]  p-2  flex-1  font-bold rounded text-center hover:bg-[#F1A462] hover:text-[#000]"
              >
                Template Three
              </Link>
              <Link
                to="/template4"
                className="border-[1px] border-[#F1A462] text-[#F1A462]  p-2 flex-1  font-bold rounded text-center hover:bg-[#F1A462] hover:text-[#000]"
              >
                Template Four
              </Link>
              <Link
                to="/template5"
                className="border-[1px] border-[#F1A462] text-[#F1A462]  p-2 flex-1  font-bold rounded text-center hover:bg-[#F1A462] hover:text-[#000]"
              >
                Template Five
              </Link>
            </div>

            <h1 className="text-[40px] font-bold mb-1">Realtime Ad Maker</h1>
            <p className="text-[20px] mb-10">
              Now You can make your own add in realtime and can edit according
              to your needs.
            </p>
            <div className="first input-wrapper">
              <h1 className="text-[30px] font-bold mb-4">First Product</h1>
              <div className="mb-5">
                <label for="Email" className="text-[18px] text-[#555555]">
                  Product Name
                </label>
                <input
                  get-type-name="name"
                  type="text"
                  placeholder="Enter Product Name"
                  className="bg-[transparent] border-[1px] border-[#ddd] text-[#000] h-[50px] w-full rounded-full text-[16px] outline-none px-4 mt-2"
                />
              </div>
              <div className="mb-5">
                <label for="desc" className="text-[18px] text-[#555555]">
                  Product Description
                </label>
                <input
                  get-type-name="desc"
                  type="text"
                  placeholder="Enter Product Description"
                  className="bg-[transparent] border-[1px] border-[#ddd] text-[#000] h-[50px] w-full rounded-full text-[16px] outline-none px-4 mt-2"
                />
              </div>

              <div className="mb-5">
                <label for="Email" className="text-[18px] text-[#555555]">
                  Product Price
                </label>
                <input
                  get-type-name="price"
                  type="text"
                  placeholder="Enter Product Price"
                  className="bg-[transparent] border-[1px] border-[#ddd] text-[#000] h-[50px] w-full rounded-full text-[16px] outline-none px-4 mt-2"
                />
              </div>

              <div className="mb-5">
                <label for="Email" className="text-[18px] text-[#555555]">
                  Extra Text (Sale,Discount etc)
                </label>
                <input
                  type="text"
                  placeholder="Extra Text"
                  className="bg-[transparent] border-[1px] border-[#ddd] text-[#000] h-[50px] w-full rounded-full text-[16px] outline-none px-4 mt-2"
                />
              </div>

              <div className="mb-5">
                <input type="file" id="file1" className="hidden" />
                <label
                  for="file1"
                  className="h-[100px] w-full flex items-center justify-center bg-[#F4EFEE] border-[1px] text-[#F1A462] cursor-pointer font-bold border-dashed border-[#F1A462] rounded-lg"
                >
                  Upload Product Picture
                </label>
              </div>
            </div>
            <div className="second input-wrapper">
              <h1 className="text-[30px] font-bold mb-4">Second Product</h1>
              <div className="mb-5">
                <label for="Email" className="text-[18px] text-[#555555]">
                  Product Name
                </label>
                <input
                  get-type-name="name"
                  type="text"
                  placeholder="Enter Product Name"
                  className="bg-[transparent] border-[1px] border-[#ddd] text-[#000] h-[50px] w-full rounded-full text-[16px] outline-none px-4 mt-2"
                />
              </div>

              <div className="mb-5">
                <label for="desc" className="text-[18px] text-[#555555]">
                  Product Description
                </label>
                <input
                  get-type-name="desc"
                  type="text"
                  placeholder="Enter Product Description"
                  className="bg-[transparent] border-[1px] border-[#ddd] text-[#000] h-[50px] w-full rounded-full text-[16px] outline-none px-4 mt-2"
                />
              </div>

              <div className="mb-5">
                <label for="Email" className="text-[18px] text-[#555555]">
                  Product Price
                </label>
                <input
                  get-type-name="price"
                  type="text"
                  placeholder="Enter Product Price"
                  className="bg-[transparent] border-[1px] border-[#ddd] text-[#000] h-[50px] w-full rounded-full text-[16px] outline-none px-4 mt-2"
                />
              </div>
              <div className="mb-5">
                <label for="Email" className="text-[18px] text-[#555555]">
                  Extra Text (Sale,Discount etc)
                </label>
                <input
                  type="text"
                  placeholder="Extra Text"
                  className="bg-[transparent] border-[1px] border-[#ddd] text-[#000] h-[50px] w-full rounded-full text-[16px] outline-none px-4 mt-2"
                />
              </div>
              <div className="mb-5">
                <input type="file" id="file2" className="hidden" />
                <label
                  for="file2"
                  className="h-[100px] w-full flex items-center justify-center bg-[#F4EFEE] border-[1px] text-[#F1A462] cursor-pointer font-bold border-dashed border-[#F1A462] rounded-lg"
                >
                  Upload Product Picture
                </label>
              </div>
            </div>
            <div className="third input-wrapper">
              <h1 className="text-[30px] font-bold mb-4">Third Product</h1>
              <div className="mb-5">
                <label for="Email" className="text-[18px] text-[#555555]">
                  Product Name
                </label>
                <input
                  get-type-name="name"
                  type="text"
                  placeholder="Enter Product Name"
                  className="bg-[transparent] border-[1px] border-[#ddd] text-[#000] h-[50px] w-full rounded-full text-[16px] outline-none px-4 mt-2"
                />
              </div>
              <div className="mb-5">
                <label for="desc" className="text-[18px] text-[#555555]">
                  Product Description
                </label>
                <input
                  get-type-name="desc"
                  type="text"
                  placeholder="Enter Product Description"
                  className="bg-[transparent] border-[1px] border-[#ddd] text-[#000] h-[50px] w-full rounded-full text-[16px] outline-none px-4 mt-2"
                />
              </div>
              <div className="mb-5">
                <label for="Email" className="text-[18px] text-[#555555]">
                  Product Price
                </label>
                <input
                  type="text"
                  get-type-name="price"
                  placeholder="Enter Product Price"
                  className="bg-[transparent] border-[1px] border-[#ddd] text-[#000] h-[50px] w-full rounded-full text-[16px] outline-none px-4 mt-2"
                />
              </div>
              <div className="mb-5">
                <label for="Email" className="text-[18px] text-[#555555]">
                  Extra Text (Sale,Discount etc)
                </label>
                <input
                  type="text"
                  placeholder="Extra Text"
                  className="bg-[transparent] border-[1px] border-[#ddd] text-[#000] h-[50px] w-full rounded-full text-[16px] outline-none px-4 mt-2"
                />
              </div>

              <div className="mb-5">
                <input type="file" id="file3" className="hidden" />
                <label
                  for="file3"
                  className="h-[100px] w-full flex items-center justify-center bg-[#F4EFEE] border-[1px] text-[#F1A462] cursor-pointer font-bold border-dashed border-[#F1A462] rounded-lg"
                >
                  Upload Product Picture
                </label>
              </div>
            </div>
            <div className="fourth input-wrapper">
              <h1 className="text-[30px] font-bold mb-4">Fourth Product</h1>
              <div className="mb-5">
                <label for="Email" className="text-[18px] text-[#555555]">
                  Product Name
                </label>
                <input
                  get-type-name="name"
                  type="text"
                  placeholder="Enter Product Name"
                  className="bg-[transparent] border-[1px] border-[#ddd] text-[#000] h-[50px] w-full rounded-full text-[16px] outline-none px-4 mt-2"
                />
              </div>
              <div className="mb-5">
                <label for="desc" className="text-[18px] text-[#555555]">
                  Product Description
                </label>
                <input
                  get-type-name="desc"
                  type="text"
                  placeholder="Enter Product Description"
                  className="bg-[transparent] border-[1px] border-[#ddd] text-[#000] h-[50px] w-full rounded-full text-[16px] outline-none px-4 mt-2"
                />
              </div>
              <div className="mb-5">
                <label for="Email" className="text-[18px] text-[#555555]">
                  Product Price
                </label>
                <input
                  get-type-name="price"
                  type="text"
                  placeholder="Enter Product Price"
                  className="bg-[transparent] border-[1px] border-[#ddd] text-[#000] h-[50px] w-full rounded-full text-[16px] outline-none px-4 mt-2"
                />
              </div>
              <div className="mb-5">
                <label for="Email" className="text-[18px] text-[#555555]">
                  Extra Text (Sale,Discount etc)
                </label>
                <input
                  type="text"
                  placeholder="Extra Text"
                  className="bg-[transparent] border-[1px] border-[#ddd] text-[#000] h-[50px] w-full rounded-full text-[16px] outline-none px-4 mt-2"
                />
              </div>
              <div className="mb-5">
                <input type="file" id="file4" className="hidden" />
                <label
                  for="file4"
                  className="h-[100px] w-full flex items-center justify-center bg-[#F4EFEE] border-[1px] text-[#F1A462] cursor-pointer font-bold border-dashed border-[#F1A462] rounded-lg"
                >
                  Upload Product Picture
                </label>
              </div>
            </div>
            <div className="fifth input-wrapper">
              <h1 className="text-[30px] font-bold mb-4">Fifth Product</h1>
              <div className="mb-5">
                <label for="Email" className="text-[18px] text-[#555555]">
                  Product Name
                </label>
                <input
                  get-type-name="name"
                  type="text"
                  placeholder="Enter Product Name"
                  className="bg-[transparent] border-[1px] border-[#ddd] text-[#000] h-[50px] w-full rounded-full text-[16px] outline-none px-4 mt-2"
                />
              </div>
              <div className="mb-5">
                <label for="desc" className="text-[18px] text-[#555555]">
                  Product Description
                </label>
                <input
                  get-type-name="desc"
                  type="text"
                  placeholder="Enter Product Description"
                  className="bg-[transparent] border-[1px] border-[#ddd] text-[#000] h-[50px] w-full rounded-full text-[16px] outline-none px-4 mt-2"
                />
              </div>
              <div className="mb-5">
                <label for="Email" className="text-[18px] text-[#555555]">
                  Product Price
                </label>
                <input
                  get-type-name="price"
                  type="text"
                  placeholder="Enter Product Price"
                  className="bg-[transparent] border-[1px] border-[#ddd] text-[#000] h-[50px] w-full rounded-full text-[16px] outline-none px-4 mt-2"
                />
              </div>
              <div className="mb-5">
                <label for="Email" className="text-[18px] text-[#555555]">
                  Extra Text (Sale,Discount etc)
                </label>
                <input
                  type="text"
                  placeholder="Extra Text"
                  className="bg-[transparent] border-[1px] border-[#ddd] text-[#000] h-[50px] w-full rounded-full text-[16px] outline-none px-4 mt-2"
                />
              </div>
              <div className="mb-5">
                <input type="file" id="file5" className="hidden" />
                <label
                  for="file5"
                  className="h-[100px] w-full flex items-center justify-center bg-[#F4EFEE] border-[1px] text-[#F1A462] cursor-pointer font-bold border-dashed border-[#F1A462] rounded-lg"
                >
                  Upload Product Picture
                </label>
              </div>
            </div>

            <div className="sixth input-wrapper">
              <h1 className="text-[30px] font-bold mb-4">Sixth Product</h1>
              <div className="mb-5">
                <label for="Email" className="text-[18px] text-[#555555]">
                  Product Name
                </label>
                <input
                  get-type-name="name"
                  type="text"
                  placeholder="Enter Product Name"
                  className="bg-[transparent] border-[1px] border-[#ddd] text-[#000] h-[50px] w-full rounded-full text-[16px] outline-none px-4 mt-2"
                />
              </div>
              <div className="mb-5">
                <label for="desc" className="text-[18px] text-[#555555]">
                  Product Description
                </label>
                <input
                  get-type-name="desc"
                  type="text"
                  placeholder="Enter Product Description"
                  className="bg-[transparent] border-[1px] border-[#ddd] text-[#000] h-[50px] w-full rounded-full text-[16px] outline-none px-4 mt-2"
                />
              </div>
              <div className="mb-5">
                <label for="Email" className="text-[18px] text-[#555555]">
                  Product Price
                </label>
                <input
                  get-type-name="price"
                  type="text"
                  placeholder="Enter Product Price"
                  className="bg-[transparent] border-[1px] border-[#ddd] text-[#000] h-[50px] w-full rounded-full text-[16px] outline-none px-4 mt-2"
                />
              </div>
              <div className="mb-5">
                <label for="Email" className="text-[18px] text-[#555555]">
                  Extra Text (Sale,Discount etc)
                </label>
                <input
                  type="text"
                  placeholder="Extra Text"
                  className="bg-[transparent] border-[1px] border-[#ddd] text-[#000] h-[50px] w-full rounded-full text-[16px] outline-none px-4 mt-2"
                />
              </div>
              <div className="mb-5">
                <input type="file" id="file6" className="hidden" />
                <label
                  for="file6"
                  className="h-[100px] w-full flex items-center justify-center bg-[#F4EFEE] border-[1px] text-[#F1A462] cursor-pointer font-bold border-dashed border-[#F1A462] rounded-lg"
                >
                  Upload Product Picture
                </label>
              </div>
            </div>

            <div>
              <h1 className="text-[30px] font-bold mb-2">Footer</h1>
              <div className="mb-5">
                <label for="Email" className="text-[18px] text-[#555555]">
                  Enter Footer Text
                </label>
                <input
                  type="text"
                  placeholder="Enter Footer Text"
                  className="bg-[transparent] border-[1px] border-[#ddd] text-[#000] h-[50px] w-full rounded-full text-[16px] outline-none px-4 mt-2 footer-text"
                />
              </div>
            </div>

            <button className="flex items-center justify-center text-[#000] h-[45px] bg-[#F1A462] rounded-full w-[140px] font-bold mt-4">
              Download PDF
            </button>
          </form>
        </div>
      </div>
      <div className="bg-[#F3F3F3] h-[100vh] overflow-auto py-10 no-scrollbar">
        <div className="bg-[#fff] mx-auto w-[594px] h-[841px] box-shadow-ad flex flex-col">
          <img src={header} alt="" />
          <div className="ad-img-area flex-1">
            <div className="grid grid-cols-6 gap-1">
              <div className="h-[230px] col-span-2 first-display relative">
                <img
                  src={product}
                  alt=""
                  className="w-full h-[230px] object-cover"
                />
                <div className="absolute bottom-3 left-3">
                  <Draggable>
                    <h1 className="text-[#fff] font-bold">Product Name</h1>
                  </Draggable>
                  <Draggable>
                    <p className="text-[#fff]">Product Description</p>
                  </Draggable>
                </div>
                <Draggable>
                  <span className="absolute bg-[#D83339] border-[2px] border-[#fff] top-20 right-0 px-3 py-1 rounded-tr-none rounded-br-none text-shadow text-[#fff] font-bold text-[30px] rounded-lg">
                    240$
                  </span>
                </Draggable>
                <Draggable>
                  <div className="absolute !bg-[#dde459] border-[2px] border-[#fff] top-5 left-0 px-3 py-1 text-shadow text-[#fff] font-bold text-[25px] rounded-lg  extra-text ">
                    <p>Extra Text</p>
                  </div>
                </Draggable>
              </div>
              <div className="h-[230px] col-span-2 second-display relative">
                <img
                  src={product}
                  alt=""
                  className="w-full h-[230px] object-cover"
                />
                <div className="absolute bottom-3 left-3">
                  <Draggable>
                    <h1 className="text-[#fff] font-bold">Product Name</h1>
                  </Draggable>
                  <Draggable>
                    <p className="text-[#fff]">Product Description</p>
                  </Draggable>
                </div>
                <Draggable>
                  <span className="absolute bg-[#D83339] border-[2px] border-[#fff] top-20 right-0 px-3 py-1 rounded-tr-none rounded-br-none text-shadow text-[#fff] font-bold text-[30px] rounded-lg">
                    240$
                  </span>
                </Draggable>

                <Draggable>
                  <div className="absolute !bg-[#dde459] border-[2px] border-[#fff] top-5 left-0 px-3 py-1 text-shadow text-[#fff] font-bold text-[25px] rounded-lg  extra-text ">
                    <p>Extra Text</p>
                  </div>
                </Draggable>
              </div>
              <div className="h-[230px] col-span-2 third-display relative">
                <img
                  src={product}
                  alt=""
                  className="w-full h-[230px] object-cover"
                />
                <div className="absolute bottom-3 left-3">
                  <Draggable>
                    <h1 className="text-[#fff] font-bold">Product Name</h1>
                  </Draggable>
                  <Draggable>
                    <p className="text-[#fff]">Product Description</p>
                  </Draggable>
                </div>
                <Draggable>
                  <span className="absolute bg-[#D83339] border-[2px] border-[#fff] top-20 right-0 px-3 py-1 rounded-tr-none rounded-br-none text-shadow text-[#fff] font-bold text-[30px] rounded-lg">
                    240$
                  </span>
                </Draggable>
                <Draggable>
                  <div className="absolute !bg-[#dde459] border-[2px] border-[#fff] top-5 left-0 px-3 py-1 text-shadow text-[#fff] font-bold text-[25px] rounded-lg  extra-text ">
                    <p>Extra Text</p>
                  </div>
                </Draggable>
              </div>
            </div>
            <div className="grid grid-cols-6 mt-1 fourth-display gap-1">
              <div className="h-[230px] col-span-3 relative">
                <img
                  src={product}
                  alt=""
                  className="w-full h-[230px] object-cover"
                />
                <div className="absolute bottom-3 left-3">
                  <Draggable>
                    <h1 className="text-[#fff] font-bold">Product Name</h1>
                  </Draggable>

                  <Draggable>
                    <p className="text-[#fff]">Product Description</p>
                  </Draggable>
                </div>
                <Draggable>
                  <span className="absolute bg-[#D83339] border-[2px] border-[#fff] top-5 right-0 px-3 py-1 rounded-tr-none rounded-br-none text-shadow text-[#fff] font-bold text-[30px] rounded-lg">
                    240$
                  </span>
                </Draggable>
                <Draggable>
                  <div className="absolute !bg-[#dde459] border-[2px] border-[#fff] top-5 left-0 px-3 py-1 text-shadow text-[#fff] font-bold text-[25px] rounded-lg  extra-text ">
                    <p>Extra Text</p>
                  </div>
                </Draggable>
              </div>
              <div className="h-[230px] col-span-3 fifth-display relative">
                <img
                  src={product}
                  alt=""
                  className="w-full h-[230px] object-cover"
                />
                <div className="absolute bottom-3 left-3">
                  <Draggable>
                    <h1 className="text-[#fff] font-bold">Product Name</h1>
                  </Draggable>

                  <Draggable>
                    <p className="text-[#fff]">Product Description</p>
                  </Draggable>
                </div>
                <Draggable>
                  <span className="absolute bg-[#D83339] border-[2px] border-[#fff] top-5 right-0 px-3 py-1 rounded-tr-none rounded-br-none text-shadow text-[#fff] font-bold text-[30px] rounded-lg">
                    240$
                  </span>
                </Draggable>
                <Draggable>
                  <div className="absolute !bg-[#dde459] border-[2px] border-[#fff] top-5 left-0 px-3 py-1 text-shadow text-[#fff] font-bold text-[25px] rounded-lg  extra-text ">
                    <p>Extra Text</p>
                  </div>
                </Draggable>
              </div>

              <div className="h-[200px] col-span-6 sixth-display relative">
                <img
                  src={product}
                  alt=""
                  className="w-full h-[200px] object-cover"
                />
                <div className="absolute bottom-3 left-3">
                  <Draggable>
                    <h1 className="text-[#fff] font-bold">Product Name</h1>
                  </Draggable>
                  <Draggable>
                    <p className="text-[#fff]">Product Description</p>
                  </Draggable>
                </div>
                <Draggable>
                  <span className="absolute bg-[#D83339] border-[2px] border-[#fff] top-5 right-0 px-3 py-1 rounded-tr-none rounded-br-none text-shadow text-[#fff] font-bold text-[30px] rounded-lg">
                    240$
                  </span>
                </Draggable>
                <Draggable>
                  <div className="absolute !bg-[#dde459] border-[2px] border-[#fff] top-5 left-0 px-3 py-1 text-shadow text-[#fff] font-bold text-[25px] rounded-lg  extra-text ">
                    <p>Extra Text</p>
                  </div>
                </Draggable>
              </div>
            </div>
          </div>
          <h1 className="w-full py-2 footer-content font-bold bg-[#D83339] text-[#fff] text-center">
            This is the footer text
          </h1>
        </div>
      </div>
    </div>
  );
};
