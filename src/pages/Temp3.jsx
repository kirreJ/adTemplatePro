import React, { useEffect, useState } from "react";
import header from "../assets/img/header.png";
import product from "../assets/img/product.png";
import { temp2Logic } from "../assets/js/temp2";
import Draggable from "react-draggable";
import { usePDF } from "react-to-pdf";
import { Link } from "react-router-dom";
export const Temp3 = () => {
  const [priceBGone, setpriceBGone] = useState("#D83339");
  const [extraBGone, setextraBGone] = useState("#dde459");
  const [priceBGtwo, setpriceBGtwo] = useState("#D83339");
  const [extraBGtwo, setextraBGtwo] = useState("#dde459");

  const [priceBGthird, setpriceBGthird] = useState("#D83339");
  const [extraBGthird, setextraBGthird] = useState("#dde459");

  const [priceBGfourth, setpriceBGfourth] = useState("#D83339");
  const [extraBGfourth, setextraBGfourth] = useState("#dde459");

  const [priceBGfive, setpriceBGfive] = useState("#D83339");
  const [extraBGfive, setextraBGfive] = useState("#dde459");

  const [priceBGsix, setpriceBGsix] = useState("#D83339");
  const [extraBGsix, setextraBGsix] = useState("#dde459");

  const [AdPageColor, setAdPageColor] = useState("#fff");

  const [colorcodeproductpriceone, setcolorcodeproductpriceone] = useState("");
  const [colorcodeproductextraone, setcolorcodeproductextraone] = useState("");

  const [colorcodeproductpricetwo, setcolorcodeproductpricetwo] = useState("");
  const [colorcodeproductextratwo, setcolorcodeproductextratwo] = useState("");

  const [colorcodeproductpricethird, setcolorcodeproductpricethird] =
    useState("");
  const [colorcodeproductextrathird, setcolorcodeproductextrathird] =
    useState("");

  const [colorcodeproductpricefourth, setcolorcodeproductpricefourth] =
    useState("");
  const [colorcodeproductextrafourth, setcolorcodeproductextrafourth] =
    useState("");

  const [colorcodeproductpricefive, setcolorcodeproductpricefive] =
    useState("");
  const [colorcodeproductextrafive, setcolorcodeproductextrafive] =
    useState("");

  const [colorcodeproductpricesix, setcolorcodeproductpricesix] = useState("");
  const [colorcodeproductextrasix, setcolorcodeproductextrasix] = useState("");

  // sizes area

  const [pricesizeone, setpricesizeone] = useState("");
  const [extrasizeone, setextrasizeone] = useState("");

  const [pricesizetwo, setpricesizetwo] = useState("");
  const [extrasizetwo, setextrasizetwo] = useState("");

  const [pricesizethird, setpricesizethird] = useState("");
  const [extrasizethird, setextrasizethird] = useState("");

  const [pricesizefourth, setpricesizefourth] = useState("");
  const [extrasizefourth, setextrasizefourth] = useState("");

  const [pricesizefive, setpricesizefive] = useState("");
  const [extrasizefive, setextrasizefive] = useState("");

  const [pricesizesix, setpricesizesix] = useState("");
  const [extrasizesix, setextrasizesix] = useState("");

  const [clippathextraone, setclippathextraone] = useState(
    "polygon(0% 0%, 100% 0%, 100% 75%, 100% 100%, 77% 100%, 50% 100%, 0px 100%)"
  );
  const [clippathextratwo, setclippathextratwo] = useState(
    "polygon(0% 0%, 100% 0%, 100% 75%, 100% 100%, 77% 100%, 50% 100%, 0px 100%)"
  );

  const [clippathextrathird, setclippathextrathird] = useState(
    "polygon(0% 0%, 100% 0%, 100% 75%, 100% 100%, 77% 100%, 50% 100%, 0px 100%)"
  );

  const [clippathextrafourth, setclippathextrafourth] = useState(
    "polygon(0% 0%, 100% 0%, 100% 75%, 100% 100%, 77% 100%, 50% 100%, 0px 100%)"
  );

  const [clippathextrafive, setclippathextrafive] = useState(
    "polygon(0% 0%, 100% 0%, 100% 75%, 100% 100%, 77% 100%, 50% 100%, 0px 100%)"
  );

  const [clippathextrasix, setclippathextrasix] = useState(
    "polygon(0% 0%, 100% 0%, 100% 75%, 100% 100%, 77% 100%, 50% 100%, 0px 100%)"
  );

  const [clippathpriceone, setclippathpriceone] = useState(
    "polygon(0% 0%, 100% 0%, 100% 75%, 100% 100%, 77% 100%, 50% 100%, 0px 100%)"
  );
  const [clippathpricetwo, setclippathpricetwo] = useState(
    "polygon(0% 0%, 100% 0%, 100% 75%, 100% 100%, 77% 100%, 50% 100%, 0px 100%)"
  );
  const [clippathpricethird, setclippathpricethird] = useState(
    "polygon(0% 0%, 100% 0%, 100% 75%, 100% 100%, 77% 100%, 50% 100%, 0px 100%)"
  );

  const [clippathpricefourth, setclippathpricefourth] = useState(
    "polygon(0% 0%, 100% 0%, 100% 75%, 100% 100%, 77% 100%, 50% 100%, 0px 100%)"
  );

  const [clippathpricefive, setclippathpricefive] = useState(
    "polygon(0% 0%, 100% 0%, 100% 75%, 100% 100%, 77% 100%, 50% 100%, 0px 100%)"
  );
  const [clippathpricesix, setclippathpricesix] = useState(
    "polygon(0% 0%, 100% 0%, 100% 75%, 100% 100%, 77% 100%, 50% 100%, 0px 100%)"
  );

  useEffect(() => {
    temp2Logic();
  }, []);

  var colorsSlider = [
    [255, 0, 0],
    [255, 245, 0],
    [5, 255, 0],
    [0, 255, 240],
    [0, 0, 255],
    [250, 0, 255],
    [255, 0, 0],
  ];

  return (
    <div className="grid overflow-hidden grid-cols-[1fr_793.7007874px] print_me_grid">
      <div className="h-[100vh] py-14 overflow-auto no-scrollbar left-area-temp1">
        <div className="auth-shadow trigger trigger1 w-[90%] mx-auto">
          <form className="form-login">
            <div className="grid grid-cols-3 gap-2 mb-5">
              <Link
                to="/"
                className="border-[1px] border-[#F1A462] text-[#F1A462]  p-2  flex-1  font-bold rounded text-center hover:bg-[#F1A462] hover:text-[#000]"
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
                className="bg-[#F1A462] p-2 flex-1 font-bold rounded text-center"
              >
                Template Three
              </Link>
              <Link
                to="/template4"
                className="border-[1px] border-[#F1A462] text-[#F1A462]  p-2  flex-1  font-bold rounded text-center hover:bg-[#F1A462] hover:text-[#000]"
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

                <div className="grid grid-cols-[1fr_200px] gap-3">
                  <input
                    get-type-name="name"
                    type="text"
                    placeholder="Enter Product Name"
                    className="bg-[transparent] border-[1px] border-[#ddd] text-[#000] h-[50px] w-full rounded-full text-[16px] outline-none px-4 mt-2"
                  />
                  <input
                    type="text"
                    placeholder="Font Size"
                    get-type-name="font"
                    className="bg-[transparent] border-[1px] border-[#ddd] text-[#000] h-[50px] w-full rounded-full text-[16px] outline-none px-4 mt-2"
                  />
                </div>
              </div>
              <div className="mb-5">
                <label for="desc" className="text-[18px] text-[#555555]">
                  Product Description
                </label>
                <div className="grid grid-cols-[1fr_200px] gap-3">
                  <input
                    get-type-name="desc"
                    type="text"
                    placeholder="Enter Product Description"
                    className="bg-[transparent] border-[1px] border-[#ddd] text-[#000] h-[50px] w-full rounded-full text-[16px] outline-none px-4 mt-2"
                  />
                  <input
                    get-type-name="font"
                    type="text"
                    placeholder="Font Size"
                    className="bg-[transparent] border-[1px] border-[#ddd] text-[#000] h-[50px] w-full rounded-full text-[16px] outline-none px-4 mt-2"
                  />
                </div>
              </div>

              <div className="mb-5">
                <label for="Email" className="text-[18px] text-[#555555]">
                  Product Price
                </label>

                <div className="grid grid-cols-[1fr_200px_200px] gap-3">
                  <input
                    get-type-name="price"
                    type="text"
                    placeholder="Enter Product Price"
                    className="bg-[transparent] border-[1px] border-[#ddd] text-[#000] h-[50px] w-full rounded-full text-[16px] outline-none px-4 mt-2"
                  />
                  <input
                    type="text"
                    value={colorcodeproductpriceone}
                    placeholder="Color Code"
                    className="bg-[transparent] border-[1px] border-[#ddd] text-[#000] h-[50px] w-full rounded-full text-[16px] outline-none px-4 mt-2"
                  />

                  <input
                    type="text"
                    placeholder="Price Size"
                    value={pricesizeone}
                    onChange={(e) => {
                      setpricesizeone(e.target.value);
                    }}
                    className="bg-[transparent] border-[1px] border-[#ddd] text-[#000] h-[50px] w-full rounded-full text-[16px] outline-none px-4 mt-2"
                  />
                </div>
                <div className="flex items-center mt-3 mb-2 gap-3">
                  <div
                    onClick={(e) => {
                      setclippathpriceone(
                        `polygon(79.9% 90.08%,50.38% 80%,21.12% 90.82%,21.59% 59.63%,2.26% 35.15%,32.06% 25.95%,49.37% 0%,67.33% 25.51%,97.35% 33.95%,78.65% 58.91%)`
                      );
                    }}
                    className="w-[45px] h-[45px] bg-[#F1A462]"
                    style={{
                      clipPath: `polygon(79.9% 90.08%,50.38% 80%,21.12% 90.82%,21.59% 59.63%,2.26% 35.15%,32.06% 25.95%,49.37% 0%,67.33% 25.51%,97.35% 33.95%,78.65% 58.91%)`,
                    }}
                  ></div>
                  <div
                    onClick={(e) => {
                      setclippathpriceone(
                        `polygon(0% 0%, 100% 0%, 100% 75%, 75% 75%, 75% 100%, 50% 75%, 0% 75%)`
                      );
                    }}
                    className="w-[40px] h-[40px] bg-[#F1A462]"
                    style={{
                      clipPath: `polygon(0% 0%, 100% 0%, 100% 75%, 75% 75%, 75% 100%, 50% 75%, 0% 75%)`,
                    }}
                  ></div>
                  <div
                    onClick={(e) => {
                      setclippathpriceone(
                        `polygon(0% 0%, 100% 0%, 100% 75%, 100% 100%, 77% 100%, 50% 100%, 0 100%)`
                      );
                    }}
                    className="w-[45px] h-[35px] bg-[#F1A462]"
                    style={{
                      clipPath: `polygon(0% 0%, 100% 0%, 100% 75%, 100% 100%, 77% 100%, 50% 100%, 0 100%)`,
                    }}
                  ></div>
                </div>
                <div class="slider-custom tint-range">
                  <input
                    className="w-full mt-2"
                    type="range"
                    min="0"
                    max="255"
                    onChange={(event) => {
                      // Derive lookup index from input element attributes
                      var max = event.target.max;
                      var min = event.target.min;
                      var range = max - min;

                      // Calculate current lookup index to fetch current and next colour
                      var frac = event.target.value / event.target.max;
                      var offset = (colorsSlider.length - 1) * frac;
                      var index = Math.min(
                        Math.floor(offset),
                        colorsSlider.length - 2
                      );

                      // Extract current and next colour from current slider position
                      var colorNext = colorsSlider[index + 1];
                      var colorCurr = colorsSlider[index];
                      var colorFrac = offset - index;

                      // Linear interpolation utility used to compute blend between current and next colour
                      function mix(from, to, frac) {
                        return parseInt((to - from) * frac + from);
                      }

                      // Compute colour values for each channel
                      var r = mix(colorCurr[0], colorNext[1], colorFrac);
                      var g = mix(colorCurr[1], colorNext[1], colorFrac);
                      var b = mix(colorCurr[2], colorNext[2], colorFrac);

                      setpriceBGone("rgb(" + r + "," + g + "," + b + ")");

                      setcolorcodeproductpriceone(
                        "rgb(" + r + "," + g + "," + b + ")"
                      );
                    }}
                  />
                </div>
              </div>

              <div className="mb-5">
                <label for="Email" className="text-[18px] text-[#555555]">
                  Extra Text (Sale,Discount etc)
                </label>
                <div className="grid grid-cols-[1fr_200px_200px] gap-3">
                  <input
                    type="text"
                    placeholder="Extra Text"
                    get-type-name="extra"
                    className="bg-[transparent] border-[1px] border-[#ddd] text-[#000] h-[50px] w-full rounded-full text-[16px] outline-none px-4 mt-2"
                  />
                  <input
                    type="text"
                    placeholder="Color Code"
                    value={colorcodeproductextraone}
                    className="bg-[transparent] border-[1px] border-[#ddd] text-[#000] h-[50px] w-full rounded-full text-[16px] outline-none px-4 mt-2"
                  />
                  <input
                    type="text"
                    placeholder="Extra Size"
                    value={extrasizeone}
                    onChange={(e) => {
                      setextrasizeone(e.target.value);
                    }}
                    className="bg-[transparent] border-[1px] border-[#ddd] text-[#000] h-[50px] w-full rounded-full text-[16px] outline-none px-4 mt-2"
                  />
                </div>{" "}
                <div className="flex items-center mt-3 mb-2 gap-3">
                  <div
                    onClick={(e) => {
                      setclippathextraone(
                        `polygon(79.9% 90.08%,50.38% 80%,21.12% 90.82%,21.59% 59.63%,2.26% 35.15%,32.06% 25.95%,49.37% 0%,67.33% 25.51%,97.35% 33.95%,78.65% 58.91%)`
                      );
                    }}
                    className="w-[45px] h-[45px] bg-[#F1A462]"
                    style={{
                      clipPath: `polygon(79.9% 90.08%,50.38% 80%,21.12% 90.82%,21.59% 59.63%,2.26% 35.15%,32.06% 25.95%,49.37% 0%,67.33% 25.51%,97.35% 33.95%,78.65% 58.91%)`,
                    }}
                  ></div>
                  <div
                    onClick={(e) => {
                      setclippathextraone(
                        `polygon(0% 0%, 100% 0%, 100% 75%, 75% 75%, 75% 100%, 50% 75%, 0% 75%)`
                      );
                    }}
                    className="w-[40px] h-[40px] bg-[#F1A462]"
                    style={{
                      clipPath: `polygon(0% 0%, 100% 0%, 100% 75%, 75% 75%, 75% 100%, 50% 75%, 0% 75%)`,
                    }}
                  ></div>
                  <div
                    onClick={(e) => {
                      setclippathextraone(
                        `polygon(0% 0%, 100% 0%, 100% 75%, 100% 100%, 77% 100%, 50% 100%, 0 100%)`
                      );
                    }}
                    className="w-[45px] h-[35px] bg-[#F1A462]"
                    style={{
                      clipPath: `polygon(0% 0%, 100% 0%, 100% 75%, 100% 100%, 77% 100%, 50% 100%, 0 100%)`,
                    }}
                  ></div>
                </div>
                <div class="slider-custom tint-range">
                  <input
                    className="w-full mt-2"
                    type="range"
                    min="0"
                    max="255"
                    onChange={(event) => {
                      // Derive lookup index from input element attributes
                      var max = event.target.max;
                      var min = event.target.min;
                      var range = max - min;

                      // Calculate current lookup index to fetch current and next colour
                      var frac = event.target.value / event.target.max;
                      var offset = (colorsSlider.length - 1) * frac;
                      var index = Math.min(
                        Math.floor(offset),
                        colorsSlider.length - 2
                      );

                      // Extract current and next colour from current slider position
                      var colorNext = colorsSlider[index + 1];
                      var colorCurr = colorsSlider[index];
                      var colorFrac = offset - index;

                      // Linear interpolation utility used to compute blend between current and next colour
                      function mix(from, to, frac) {
                        return parseInt((to - from) * frac + from);
                      }

                      // Compute colour values for each channel
                      var r = mix(colorCurr[0], colorNext[1], colorFrac);
                      var g = mix(colorCurr[1], colorNext[1], colorFrac);
                      var b = mix(colorCurr[2], colorNext[2], colorFrac);

                      setextraBGone("rgb(" + r + "," + g + "," + b + ")");

                      setcolorcodeproductextraone(
                        "rgb(" + r + "," + g + "," + b + ")"
                      );
                    }}
                  />
                </div>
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

                <div className="grid grid-cols-[1fr_200px] gap-3">
                  <input
                    get-type-name="name"
                    type="text"
                    placeholder="Enter Product Name"
                    className="bg-[transparent] border-[1px] border-[#ddd] text-[#000] h-[50px] w-full rounded-full text-[16px] outline-none px-4 mt-2"
                  />

                  <input
                    type="text"
                    placeholder="Font Size"
                    get-type-name="font"
                    className="bg-[transparent] border-[1px] border-[#ddd] text-[#000] h-[50px] w-full rounded-full text-[16px] outline-none px-4 mt-2"
                  />
                </div>
              </div>

              <div className="mb-5">
                <label for="desc" className="text-[18px] text-[#555555]">
                  Product Description
                </label>

                <div className="grid grid-cols-[1fr_200px] gap-3">
                  <input
                    get-type-name="desc"
                    type="text"
                    placeholder="Enter Product Description"
                    className="bg-[transparent] border-[1px] border-[#ddd] text-[#000] h-[50px] w-full rounded-full text-[16px] outline-none px-4 mt-2"
                  />
                  <input
                    type="text"
                    placeholder="Font Size"
                    get-type-name="font"
                    className="bg-[transparent] border-[1px] border-[#ddd] text-[#000] h-[50px] w-full rounded-full text-[16px] outline-none px-4 mt-2"
                  />
                </div>
              </div>

              <div className="mb-5">
                <label for="Email" className="text-[18px] text-[#555555]">
                  Product Price
                </label>

                <div className="grid grid-cols-[1fr_200px_200px] gap-3">
                  <input
                    get-type-name="price"
                    type="text"
                    placeholder="Enter Product Price"
                    className="bg-[transparent] border-[1px] border-[#ddd] text-[#000] h-[50px] w-full rounded-full text-[16px] outline-none px-4 mt-2"
                  />
                  <input
                    type="text"
                    value={colorcodeproductpricetwo}
                    placeholder="Color Code"
                    className="bg-[transparent] border-[1px] border-[#ddd] text-[#000] h-[50px] w-full rounded-full text-[16px] outline-none px-4 mt-2"
                  />

                  <input
                    type="text"
                    placeholder="Price Size"
                    value={pricesizetwo}
                    onChange={(e) => {
                      setpricesizetwo(e.target.value);
                    }}
                    className="bg-[transparent] border-[1px] border-[#ddd] text-[#000] h-[50px] w-full rounded-full text-[16px] outline-none px-4 mt-2"
                  />
                </div>
                <div className="flex items-center mt-3 mb-2 gap-3">
                  <div
                    onClick={(e) => {
                      setclippathpricetwo(
                        `polygon(79.9% 90.08%,50.38% 80%,21.12% 90.82%,21.59% 59.63%,2.26% 35.15%,32.06% 25.95%,49.37% 0%,67.33% 25.51%,97.35% 33.95%,78.65% 58.91%)`
                      );
                    }}
                    className="w-[45px] h-[45px] bg-[#F1A462]"
                    style={{
                      clipPath: `polygon(79.9% 90.08%,50.38% 80%,21.12% 90.82%,21.59% 59.63%,2.26% 35.15%,32.06% 25.95%,49.37% 0%,67.33% 25.51%,97.35% 33.95%,78.65% 58.91%)`,
                    }}
                  ></div>
                  <div
                    onClick={(e) => {
                      setclippathpricetwo(
                        `polygon(0% 0%, 100% 0%, 100% 75%, 75% 75%, 75% 100%, 50% 75%, 0% 75%)`
                      );
                    }}
                    className="w-[40px] h-[40px] bg-[#F1A462]"
                    style={{
                      clipPath: `polygon(0% 0%, 100% 0%, 100% 75%, 75% 75%, 75% 100%, 50% 75%, 0% 75%)`,
                    }}
                  ></div>
                  <div
                    onClick={(e) => {
                      setclippathpricetwo(
                        `polygon(0% 0%, 100% 0%, 100% 75%, 100% 100%, 77% 100%, 50% 100%, 0 100%)`
                      );
                    }}
                    className="w-[45px] h-[35px] bg-[#F1A462]"
                    style={{
                      clipPath: `polygon(0% 0%, 100% 0%, 100% 75%, 100% 100%, 77% 100%, 50% 100%, 0 100%)`,
                    }}
                  ></div>
                </div>
                <div class="slider-custom tint-range">
                  <input
                    className="w-full mt-2"
                    type="range"
                    min="0"
                    max="255"
                    onChange={(event) => {
                      // Derive lookup index from input element attributes
                      var max = event.target.max;
                      var min = event.target.min;
                      var range = max - min;

                      // Calculate current lookup index to fetch current and next colour
                      var frac = event.target.value / event.target.max;
                      var offset = (colorsSlider.length - 1) * frac;
                      var index = Math.min(
                        Math.floor(offset),
                        colorsSlider.length - 2
                      );

                      // Extract current and next colour from current slider position
                      var colorNext = colorsSlider[index + 1];
                      var colorCurr = colorsSlider[index];
                      var colorFrac = offset - index;

                      // Linear interpolation utility used to compute blend between current and next colour
                      function mix(from, to, frac) {
                        return parseInt((to - from) * frac + from);
                      }

                      // Compute colour values for each channel
                      var r = mix(colorCurr[0], colorNext[1], colorFrac);
                      var g = mix(colorCurr[1], colorNext[1], colorFrac);
                      var b = mix(colorCurr[2], colorNext[2], colorFrac);

                      setpriceBGtwo("rgb(" + r + "," + g + "," + b + ")");

                      setcolorcodeproductpricetwo(
                        "rgb(" + r + "," + g + "," + b + ")"
                      );
                    }}
                  />
                </div>
              </div>
              <div className="mb-5">
                <label for="Email" className="text-[18px] text-[#555555]">
                  Extra Text (Sale,Discount etc)
                </label>
                <div className="grid grid-cols-[1fr_200px_200px] gap-3">
                  <input
                    type="text"
                    placeholder="Extra Text"
                    get-type-name="extra"
                    className="bg-[transparent] border-[1px] border-[#ddd] text-[#000] h-[50px] w-full rounded-full text-[16px] outline-none px-4 mt-2"
                  />
                  <input
                    type="text"
                    placeholder="Color Code"
                    value={colorcodeproductextratwo}
                    className="bg-[transparent] border-[1px] border-[#ddd] text-[#000] h-[50px] w-full rounded-full text-[16px] outline-none px-4 mt-2"
                  />
                  <input
                    type="text"
                    placeholder="Extra Size"
                    value={extrasizetwo}
                    onChange={(e) => {
                      setextrasizetwo(e.target.value);
                    }}
                    className="bg-[transparent] border-[1px] border-[#ddd] text-[#000] h-[50px] w-full rounded-full text-[16px] outline-none px-4 mt-2"
                  />
                </div>{" "}
                <div className="flex items-center mt-3 mb-2 gap-3">
                  <div
                    onClick={(e) => {
                      setclippathextratwo(
                        `polygon(79.9% 90.08%,50.38% 80%,21.12% 90.82%,21.59% 59.63%,2.26% 35.15%,32.06% 25.95%,49.37% 0%,67.33% 25.51%,97.35% 33.95%,78.65% 58.91%)`
                      );
                    }}
                    className="w-[45px] h-[45px] bg-[#F1A462]"
                    style={{
                      clipPath: `polygon(79.9% 90.08%,50.38% 80%,21.12% 90.82%,21.59% 59.63%,2.26% 35.15%,32.06% 25.95%,49.37% 0%,67.33% 25.51%,97.35% 33.95%,78.65% 58.91%)`,
                    }}
                  ></div>
                  <div
                    onClick={(e) => {
                      setclippathextratwo(
                        `polygon(0% 0%, 100% 0%, 100% 75%, 75% 75%, 75% 100%, 50% 75%, 0% 75%)`
                      );
                    }}
                    className="w-[40px] h-[40px] bg-[#F1A462]"
                    style={{
                      clipPath: `polygon(0% 0%, 100% 0%, 100% 75%, 75% 75%, 75% 100%, 50% 75%, 0% 75%)`,
                    }}
                  ></div>
                  <div
                    onClick={(e) => {
                      setclippathextratwo(
                        `polygon(0% 0%, 100% 0%, 100% 75%, 100% 100%, 77% 100%, 50% 100%, 0 100%)`
                      );
                    }}
                    className="w-[45px] h-[35px] bg-[#F1A462]"
                    style={{
                      clipPath: `polygon(0% 0%, 100% 0%, 100% 75%, 100% 100%, 77% 100%, 50% 100%, 0 100%)`,
                    }}
                  ></div>
                </div>
                <div class="slider-custom tint-range">
                  <input
                    className="w-full mt-2"
                    type="range"
                    min="0"
                    max="255"
                    onChange={(event) => {
                      // Derive lookup index from input element attributes
                      var max = event.target.max;
                      var min = event.target.min;
                      var range = max - min;

                      // Calculate current lookup index to fetch current and next colour
                      var frac = event.target.value / event.target.max;
                      var offset = (colorsSlider.length - 1) * frac;
                      var index = Math.min(
                        Math.floor(offset),
                        colorsSlider.length - 2
                      );

                      // Extract current and next colour from current slider position
                      var colorNext = colorsSlider[index + 1];
                      var colorCurr = colorsSlider[index];
                      var colorFrac = offset - index;

                      // Linear interpolation utility used to compute blend between current and next colour
                      function mix(from, to, frac) {
                        return parseInt((to - from) * frac + from);
                      }

                      // Compute colour values for each channel
                      var r = mix(colorCurr[0], colorNext[1], colorFrac);
                      var g = mix(colorCurr[1], colorNext[1], colorFrac);
                      var b = mix(colorCurr[2], colorNext[2], colorFrac);

                      setextraBGtwo("rgb(" + r + "," + g + "," + b + ")");

                      setcolorcodeproductextratwo(
                        "rgb(" + r + "," + g + "," + b + ")"
                      );
                    }}
                  />
                </div>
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
                <div className="grid grid-cols-[1fr_200px] gap-3">
                  <input
                    get-type-name="name"
                    type="text"
                    placeholder="Enter Product Name"
                    className="bg-[transparent] border-[1px] border-[#ddd] text-[#000] h-[50px] w-full rounded-full text-[16px] outline-none px-4 mt-2"
                  />

                  <input
                    type="text"
                    placeholder="Font Size"
                    get-type-name="font"
                    className="bg-[transparent] border-[1px] border-[#ddd] text-[#000] h-[50px] w-full rounded-full text-[16px] outline-none px-4 mt-2"
                  />
                </div>
              </div>

              <div className="mb-5">
                <label for="desc" className="text-[18px] text-[#555555]">
                  Product Description
                </label>
                <div className="grid grid-cols-[1fr_200px] gap-3">
                  <input
                    get-type-name="desc"
                    type="text"
                    placeholder="Enter Product Description"
                    className="bg-[transparent] border-[1px] border-[#ddd] text-[#000] h-[50px] w-full rounded-full text-[16px] outline-none px-4 mt-2"
                  />
                  <input
                    type="text"
                    placeholder="Font Size"
                    get-type-name="font"
                    className="bg-[transparent] border-[1px] border-[#ddd] text-[#000] h-[50px] w-full rounded-full text-[16px] outline-none px-4 mt-2"
                  />
                </div>
              </div>
              <div className="mb-5">
                <label for="Email" className="text-[18px] text-[#555555]">
                  Product Price
                </label>

                <div className="grid grid-cols-[1fr_200px_200px] gap-3">
                  <input
                    get-type-name="price"
                    type="text"
                    placeholder="Enter Product Price"
                    className="bg-[transparent] border-[1px] border-[#ddd] text-[#000] h-[50px] w-full rounded-full text-[16px] outline-none px-4 mt-2"
                  />
                  <input
                    type="text"
                    value={colorcodeproductpricethird}
                    placeholder="Color Code"
                    className="bg-[transparent] border-[1px] border-[#ddd] text-[#000] h-[50px] w-full rounded-full text-[16px] outline-none px-4 mt-2"
                  />

                  <input
                    type="text"
                    placeholder="Price Size"
                    value={pricesizethird}
                    onChange={(e) => {
                      setpricesizethird(e.target.value);
                    }}
                    className="bg-[transparent] border-[1px] border-[#ddd] text-[#000] h-[50px] w-full rounded-full text-[16px] outline-none px-4 mt-2"
                  />
                </div>
                <div className="flex items-center mt-3 mb-2 gap-3">
                  <div
                    onClick={(e) => {
                      setclippathpricethird(
                        `polygon(79.9% 90.08%,50.38% 80%,21.12% 90.82%,21.59% 59.63%,2.26% 35.15%,32.06% 25.95%,49.37% 0%,67.33% 25.51%,97.35% 33.95%,78.65% 58.91%)`
                      );
                    }}
                    className="w-[45px] h-[45px] bg-[#F1A462]"
                    style={{
                      clipPath: `polygon(79.9% 90.08%,50.38% 80%,21.12% 90.82%,21.59% 59.63%,2.26% 35.15%,32.06% 25.95%,49.37% 0%,67.33% 25.51%,97.35% 33.95%,78.65% 58.91%)`,
                    }}
                  ></div>
                  <div
                    onClick={(e) => {
                      setclippathpricethird(
                        `polygon(0% 0%, 100% 0%, 100% 75%, 75% 75%, 75% 100%, 50% 75%, 0% 75%)`
                      );
                    }}
                    className="w-[40px] h-[40px] bg-[#F1A462]"
                    style={{
                      clipPath: `polygon(0% 0%, 100% 0%, 100% 75%, 75% 75%, 75% 100%, 50% 75%, 0% 75%)`,
                    }}
                  ></div>
                  <div
                    onClick={(e) => {
                      setclippathpricethird(
                        `polygon(0% 0%, 100% 0%, 100% 75%, 100% 100%, 77% 100%, 50% 100%, 0 100%)`
                      );
                    }}
                    className="w-[45px] h-[35px] bg-[#F1A462]"
                    style={{
                      clipPath: `polygon(0% 0%, 100% 0%, 100% 75%, 100% 100%, 77% 100%, 50% 100%, 0 100%)`,
                    }}
                  ></div>
                </div>
                <div class="slider-custom tint-range">
                  <input
                    className="w-full mt-2"
                    type="range"
                    min="0"
                    max="255"
                    onChange={(event) => {
                      // Derive lookup index from input element attributes
                      var max = event.target.max;
                      var min = event.target.min;
                      var range = max - min;

                      // Calculate current lookup index to fetch current and next colour
                      var frac = event.target.value / event.target.max;
                      var offset = (colorsSlider.length - 1) * frac;
                      var index = Math.min(
                        Math.floor(offset),
                        colorsSlider.length - 2
                      );

                      // Extract current and next colour from current slider position
                      var colorNext = colorsSlider[index + 1];
                      var colorCurr = colorsSlider[index];
                      var colorFrac = offset - index;

                      // Linear interpolation utility used to compute blend between current and next colour
                      function mix(from, to, frac) {
                        return parseInt((to - from) * frac + from);
                      }

                      // Compute colour values for each channel
                      var r = mix(colorCurr[0], colorNext[1], colorFrac);
                      var g = mix(colorCurr[1], colorNext[1], colorFrac);
                      var b = mix(colorCurr[2], colorNext[2], colorFrac);

                      setpriceBGthird("rgb(" + r + "," + g + "," + b + ")");

                      setcolorcodeproductpricethird(
                        "rgb(" + r + "," + g + "," + b + ")"
                      );
                    }}
                  />
                </div>
              </div>
              <div className="mb-5">
                <label for="Email" className="text-[18px] text-[#555555]">
                  Extra Text (Sale,Discount etc)
                </label>
                <div className="grid grid-cols-[1fr_200px_200px] gap-3">
                  <input
                    type="text"
                    placeholder="Extra Text"
                    get-type-name="extra"
                    className="bg-[transparent] border-[1px] border-[#ddd] text-[#000] h-[50px] w-full rounded-full text-[16px] outline-none px-4 mt-2"
                  />
                  <input
                    type="text"
                    placeholder="Color Code"
                    value={colorcodeproductextrathird}
                    className="bg-[transparent] border-[1px] border-[#ddd] text-[#000] h-[50px] w-full rounded-full text-[16px] outline-none px-4 mt-2"
                  />
                  <input
                    type="text"
                    placeholder="Extra Size"
                    value={extrasizethird}
                    onChange={(e) => {
                      setextrasizethird(e.target.value);
                    }}
                    className="bg-[transparent] border-[1px] border-[#ddd] text-[#000] h-[50px] w-full rounded-full text-[16px] outline-none px-4 mt-2"
                  />
                </div>{" "}
                <div className="flex items-center mt-3 mb-2 gap-3">
                  <div
                    onClick={(e) => {
                      setclippathextrathird(
                        `polygon(79.9% 90.08%,50.38% 80%,21.12% 90.82%,21.59% 59.63%,2.26% 35.15%,32.06% 25.95%,49.37% 0%,67.33% 25.51%,97.35% 33.95%,78.65% 58.91%)`
                      );
                    }}
                    className="w-[45px] h-[45px] bg-[#F1A462]"
                    style={{
                      clipPath: `polygon(79.9% 90.08%,50.38% 80%,21.12% 90.82%,21.59% 59.63%,2.26% 35.15%,32.06% 25.95%,49.37% 0%,67.33% 25.51%,97.35% 33.95%,78.65% 58.91%)`,
                    }}
                  ></div>
                  <div
                    onClick={(e) => {
                      setclippathextrathird(
                        `polygon(0% 0%, 100% 0%, 100% 75%, 75% 75%, 75% 100%, 50% 75%, 0% 75%)`
                      );
                    }}
                    className="w-[40px] h-[40px] bg-[#F1A462]"
                    style={{
                      clipPath: `polygon(0% 0%, 100% 0%, 100% 75%, 75% 75%, 75% 100%, 50% 75%, 0% 75%)`,
                    }}
                  ></div>
                  <div
                    onClick={(e) => {
                      setclippathextrathird(
                        `polygon(0% 0%, 100% 0%, 100% 75%, 100% 100%, 77% 100%, 50% 100%, 0 100%)`
                      );
                    }}
                    className="w-[45px] h-[35px] bg-[#F1A462]"
                    style={{
                      clipPath: `polygon(0% 0%, 100% 0%, 100% 75%, 100% 100%, 77% 100%, 50% 100%, 0 100%)`,
                    }}
                  ></div>
                </div>
                <div class="slider-custom tint-range">
                  <input
                    className="w-full mt-2"
                    type="range"
                    min="0"
                    max="255"
                    onChange={(event) => {
                      // Derive lookup index from input element attributes
                      var max = event.target.max;
                      var min = event.target.min;
                      var range = max - min;

                      // Calculate current lookup index to fetch current and next colour
                      var frac = event.target.value / event.target.max;
                      var offset = (colorsSlider.length - 1) * frac;
                      var index = Math.min(
                        Math.floor(offset),
                        colorsSlider.length - 2
                      );

                      // Extract current and next colour from current slider position
                      var colorNext = colorsSlider[index + 1];
                      var colorCurr = colorsSlider[index];
                      var colorFrac = offset - index;

                      // Linear interpolation utility used to compute blend between current and next colour
                      function mix(from, to, frac) {
                        return parseInt((to - from) * frac + from);
                      }

                      // Compute colour values for each channel
                      var r = mix(colorCurr[0], colorNext[1], colorFrac);
                      var g = mix(colorCurr[1], colorNext[1], colorFrac);
                      var b = mix(colorCurr[2], colorNext[2], colorFrac);

                      setextraBGthird("rgb(" + r + "," + g + "," + b + ")");

                      setcolorcodeproductextrathird(
                        "rgb(" + r + "," + g + "," + b + ")"
                      );
                    }}
                  />
                </div>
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
            <div className="fourth  input-wrapper">
              <h1 className="text-[30px] font-bold mb-4">Fourth Product</h1>
              <div className="mb-5">
                <label for="Email" className="text-[18px] text-[#555555]">
                  Product Name
                </label>
                <div className="grid grid-cols-[1fr_200px] gap-3">
                  <input
                    get-type-name="name"
                    type="text"
                    placeholder="Enter Product Name"
                    className="bg-[transparent] border-[1px] border-[#ddd] text-[#000] h-[50px] w-full rounded-full text-[16px] outline-none px-4 mt-2"
                  />

                  <input
                    type="text"
                    placeholder="Font Size"
                    get-type-name="font"
                    className="bg-[transparent] border-[1px] border-[#ddd] text-[#000] h-[50px] w-full rounded-full text-[16px] outline-none px-4 mt-2"
                  />
                </div>
              </div>

              <div className="mb-5">
                <label for="desc" className="text-[18px] text-[#555555]">
                  Product Description
                </label>
                <div className="grid grid-cols-[1fr_200px] gap-3">
                  <input
                    get-type-name="desc"
                    type="text"
                    placeholder="Enter Product Description"
                    className="bg-[transparent] border-[1px] border-[#ddd] text-[#000] h-[50px] w-full rounded-full text-[16px] outline-none px-4 mt-2"
                  />
                  <input
                    type="text"
                    placeholder="Font Size"
                    get-type-name="font"
                    className="bg-[transparent] border-[1px] border-[#ddd] text-[#000] h-[50px] w-full rounded-full text-[16px] outline-none px-4 mt-2"
                  />
                </div>
              </div>
              <div className="mb-5">
                <label for="Email" className="text-[18px] text-[#555555]">
                  Product Price
                </label>

                <div className="grid grid-cols-[1fr_200px_200px] gap-3">
                  <input
                    get-type-name="price"
                    type="text"
                    placeholder="Enter Product Price"
                    className="bg-[transparent] border-[1px] border-[#ddd] text-[#000] h-[50px] w-full rounded-full text-[16px] outline-none px-4 mt-2"
                  />
                  <input
                    type="text"
                    value={colorcodeproductpricefourth}
                    placeholder="Color Code"
                    className="bg-[transparent] border-[1px] border-[#ddd] text-[#000] h-[50px] w-full rounded-full text-[16px] outline-none px-4 mt-2"
                  />

                  <input
                    type="text"
                    placeholder="Price Size"
                    value={pricesizefourth}
                    onChange={(e) => {
                      setpricesizefourth(e.target.value);
                    }}
                    className="bg-[transparent] border-[1px] border-[#ddd] text-[#000] h-[50px] w-full rounded-full text-[16px] outline-none px-4 mt-2"
                  />
                </div>
                <div className="flex items-center mt-3 mb-2 gap-3">
                  <div
                    onClick={(e) => {
                      setclippathpricefourth(
                        `polygon(79.9% 90.08%,50.38% 80%,21.12% 90.82%,21.59% 59.63%,2.26% 35.15%,32.06% 25.95%,49.37% 0%,67.33% 25.51%,97.35% 33.95%,78.65% 58.91%)`
                      );
                    }}
                    className="w-[45px] h-[45px] bg-[#F1A462]"
                    style={{
                      clipPath: `polygon(79.9% 90.08%,50.38% 80%,21.12% 90.82%,21.59% 59.63%,2.26% 35.15%,32.06% 25.95%,49.37% 0%,67.33% 25.51%,97.35% 33.95%,78.65% 58.91%)`,
                    }}
                  ></div>
                  <div
                    onClick={(e) => {
                      setclippathpricefourth(
                        `polygon(0% 0%, 100% 0%, 100% 75%, 75% 75%, 75% 100%, 50% 75%, 0% 75%)`
                      );
                    }}
                    className="w-[40px] h-[40px] bg-[#F1A462]"
                    style={{
                      clipPath: `polygon(0% 0%, 100% 0%, 100% 75%, 75% 75%, 75% 100%, 50% 75%, 0% 75%)`,
                    }}
                  ></div>
                  <div
                    onClick={(e) => {
                      setclippathpricefourth(
                        `polygon(0% 0%, 100% 0%, 100% 75%, 100% 100%, 77% 100%, 50% 100%, 0 100%)`
                      );
                    }}
                    className="w-[45px] h-[35px] bg-[#F1A462]"
                    style={{
                      clipPath: `polygon(0% 0%, 100% 0%, 100% 75%, 100% 100%, 77% 100%, 50% 100%, 0 100%)`,
                    }}
                  ></div>
                </div>
                <div class="slider-custom tint-range">
                  <input
                    className="w-full mt-2"
                    type="range"
                    min="0"
                    max="255"
                    onChange={(event) => {
                      // Derive lookup index from input element attributes
                      var max = event.target.max;
                      var min = event.target.min;
                      var range = max - min;

                      // Calculate current lookup index to fetch current and next colour
                      var frac = event.target.value / event.target.max;
                      var offset = (colorsSlider.length - 1) * frac;
                      var index = Math.min(
                        Math.floor(offset),
                        colorsSlider.length - 2
                      );

                      // Extract current and next colour from current slider position
                      var colorNext = colorsSlider[index + 1];
                      var colorCurr = colorsSlider[index];
                      var colorFrac = offset - index;

                      // Linear interpolation utility used to compute blend between current and next colour
                      function mix(from, to, frac) {
                        return parseInt((to - from) * frac + from);
                      }

                      // Compute colour values for each channel
                      var r = mix(colorCurr[0], colorNext[1], colorFrac);
                      var g = mix(colorCurr[1], colorNext[1], colorFrac);
                      var b = mix(colorCurr[2], colorNext[2], colorFrac);

                      setpriceBGfourth("rgb(" + r + "," + g + "," + b + ")");

                      setcolorcodeproductpricefourth(
                        "rgb(" + r + "," + g + "," + b + ")"
                      );
                    }}
                  />
                </div>
              </div>
              <div className="mb-5">
                <label for="Email" className="text-[18px] text-[#555555]">
                  Extra Text (Sale,Discount etc)
                </label>
                <div className="grid grid-cols-[1fr_200px_200px] gap-3">
                  <input
                    type="text"
                    placeholder="Extra Text"
                    get-type-name="extra"
                    className="bg-[transparent] border-[1px] border-[#ddd] text-[#000] h-[50px] w-full rounded-full text-[16px] outline-none px-4 mt-2"
                  />
                  <input
                    type="text"
                    placeholder="Color Code"
                    value={colorcodeproductextrafourth}
                    className="bg-[transparent] border-[1px] border-[#ddd] text-[#000] h-[50px] w-full rounded-full text-[16px] outline-none px-4 mt-2"
                  />
                  <input
                    type="text"
                    placeholder="Extra Size"
                    value={extrasizefourth}
                    onChange={(e) => {
                      setextrasizefourth(e.target.value);
                    }}
                    className="bg-[transparent] border-[1px] border-[#ddd] text-[#000] h-[50px] w-full rounded-full text-[16px] outline-none px-4 mt-2"
                  />
                </div>{" "}
                <div className="flex items-center mt-3 mb-2 gap-3">
                  <div
                    onClick={(e) => {
                      setclippathextrafourth(
                        `polygon(79.9% 90.08%,50.38% 80%,21.12% 90.82%,21.59% 59.63%,2.26% 35.15%,32.06% 25.95%,49.37% 0%,67.33% 25.51%,97.35% 33.95%,78.65% 58.91%)`
                      );
                    }}
                    className="w-[45px] h-[45px] bg-[#F1A462]"
                    style={{
                      clipPath: `polygon(79.9% 90.08%,50.38% 80%,21.12% 90.82%,21.59% 59.63%,2.26% 35.15%,32.06% 25.95%,49.37% 0%,67.33% 25.51%,97.35% 33.95%,78.65% 58.91%)`,
                    }}
                  ></div>
                  <div
                    onClick={(e) => {
                      setclippathextrafourth(
                        `polygon(0% 0%, 100% 0%, 100% 75%, 75% 75%, 75% 100%, 50% 75%, 0% 75%)`
                      );
                    }}
                    className="w-[40px] h-[40px] bg-[#F1A462]"
                    style={{
                      clipPath: `polygon(0% 0%, 100% 0%, 100% 75%, 75% 75%, 75% 100%, 50% 75%, 0% 75%)`,
                    }}
                  ></div>
                  <div
                    onClick={(e) => {
                      setclippathextrafourth(
                        `polygon(0% 0%, 100% 0%, 100% 75%, 100% 100%, 77% 100%, 50% 100%, 0 100%)`
                      );
                    }}
                    className="w-[45px] h-[35px] bg-[#F1A462]"
                    style={{
                      clipPath: `polygon(0% 0%, 100% 0%, 100% 75%, 100% 100%, 77% 100%, 50% 100%, 0 100%)`,
                    }}
                  ></div>
                </div>
                <div class="slider-custom tint-range">
                  <input
                    className="w-full mt-2"
                    type="range"
                    min="0"
                    max="255"
                    onChange={(event) => {
                      // Derive lookup index from input element attributes
                      var max = event.target.max;
                      var min = event.target.min;
                      var range = max - min;

                      // Calculate current lookup index to fetch current and next colour
                      var frac = event.target.value / event.target.max;
                      var offset = (colorsSlider.length - 1) * frac;
                      var index = Math.min(
                        Math.floor(offset),
                        colorsSlider.length - 2
                      );

                      // Extract current and next colour from current slider position
                      var colorNext = colorsSlider[index + 1];
                      var colorCurr = colorsSlider[index];
                      var colorFrac = offset - index;

                      // Linear interpolation utility used to compute blend between current and next colour
                      function mix(from, to, frac) {
                        return parseInt((to - from) * frac + from);
                      }

                      // Compute colour values for each channel
                      var r = mix(colorCurr[0], colorNext[1], colorFrac);
                      var g = mix(colorCurr[1], colorNext[1], colorFrac);
                      var b = mix(colorCurr[2], colorNext[2], colorFrac);

                      setextraBGfourth("rgb(" + r + "," + g + "," + b + ")");

                      setcolorcodeproductextrafourth(
                        "rgb(" + r + "," + g + "," + b + ")"
                      );
                    }}
                  />
                </div>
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
                <div className="grid grid-cols-[1fr_200px] gap-3">
                  <input
                    get-type-name="name"
                    type="text"
                    placeholder="Enter Product Name"
                    className="bg-[transparent] border-[1px] border-[#ddd] text-[#000] h-[50px] w-full rounded-full text-[16px] outline-none px-4 mt-2"
                  />

                  <input
                    type="text"
                    placeholder="Font Size"
                    get-type-name="font"
                    className="bg-[transparent] border-[1px] border-[#ddd] text-[#000] h-[50px] w-full rounded-full text-[16px] outline-none px-4 mt-2"
                  />
                </div>
              </div>

              <div className="mb-5">
                <label for="desc" className="text-[18px] text-[#555555]">
                  Product Description
                </label>
                <div className="grid grid-cols-[1fr_200px] gap-3">
                  <input
                    get-type-name="desc"
                    type="text"
                    placeholder="Enter Product Description"
                    className="bg-[transparent] border-[1px] border-[#ddd] text-[#000] h-[50px] w-full rounded-full text-[16px] outline-none px-4 mt-2"
                  />
                  <input
                    type="text"
                    placeholder="Font Size"
                    get-type-name="font"
                    className="bg-[transparent] border-[1px] border-[#ddd] text-[#000] h-[50px] w-full rounded-full text-[16px] outline-none px-4 mt-2"
                  />
                </div>
              </div>
              <div className="mb-5">
                <label for="Email" className="text-[18px] text-[#555555]">
                  Product Price
                </label>
                <div className="grid grid-cols-[1fr_200px_200px] gap-3">
                  <input
                    get-type-name="price"
                    type="text"
                    placeholder="Enter Product Price"
                    className="bg-[transparent] border-[1px] border-[#ddd] text-[#000] h-[50px] w-full rounded-full text-[16px] outline-none px-4 mt-2"
                  />
                  <input
                    type="text"
                    value={colorcodeproductpricefive}
                    placeholder="Color Code"
                    className="bg-[transparent] border-[1px] border-[#ddd] text-[#000] h-[50px] w-full rounded-full text-[16px] outline-none px-4 mt-2"
                  />

                  <input
                    type="text"
                    placeholder="Price Size"
                    value={pricesizefive}
                    onChange={(e) => {
                      setpricesizefive(e.target.value);
                    }}
                    className="bg-[transparent] border-[1px] border-[#ddd] text-[#000] h-[50px] w-full rounded-full text-[16px] outline-none px-4 mt-2"
                  />
                </div>
                <div className="flex items-center mt-3 mb-2 gap-3">
                  <div
                    onClick={(e) => {
                      setclippathpricefive(
                        `polygon(79.9% 90.08%,50.38% 80%,21.12% 90.82%,21.59% 59.63%,2.26% 35.15%,32.06% 25.95%,49.37% 0%,67.33% 25.51%,97.35% 33.95%,78.65% 58.91%)`
                      );
                    }}
                    className="w-[45px] h-[45px] bg-[#F1A462]"
                    style={{
                      clipPath: `polygon(79.9% 90.08%,50.38% 80%,21.12% 90.82%,21.59% 59.63%,2.26% 35.15%,32.06% 25.95%,49.37% 0%,67.33% 25.51%,97.35% 33.95%,78.65% 58.91%)`,
                    }}
                  ></div>
                  <div
                    onClick={(e) => {
                      setclippathpricefive(
                        `polygon(0% 0%, 100% 0%, 100% 75%, 75% 75%, 75% 100%, 50% 75%, 0% 75%)`
                      );
                    }}
                    className="w-[40px] h-[40px] bg-[#F1A462]"
                    style={{
                      clipPath: `polygon(0% 0%, 100% 0%, 100% 75%, 75% 75%, 75% 100%, 50% 75%, 0% 75%)`,
                    }}
                  ></div>
                  <div
                    onClick={(e) => {
                      setclippathpricefive(
                        `polygon(0% 0%, 100% 0%, 100% 75%, 100% 100%, 77% 100%, 50% 100%, 0 100%)`
                      );
                    }}
                    className="w-[45px] h-[35px] bg-[#F1A462]"
                    style={{
                      clipPath: `polygon(0% 0%, 100% 0%, 100% 75%, 100% 100%, 77% 100%, 50% 100%, 0 100%)`,
                    }}
                  ></div>
                </div>
                <div class="slider-custom tint-range">
                  <input
                    className="w-full mt-2"
                    type="range"
                    min="0"
                    max="255"
                    onChange={(event) => {
                      // Derive lookup index from input element attributes
                      var max = event.target.max;
                      var min = event.target.min;
                      var range = max - min;

                      // Calculate current lookup index to fetch current and next colour
                      var frac = event.target.value / event.target.max;
                      var offset = (colorsSlider.length - 1) * frac;
                      var index = Math.min(
                        Math.floor(offset),
                        colorsSlider.length - 2
                      );

                      // Extract current and next colour from current slider position
                      var colorNext = colorsSlider[index + 1];
                      var colorCurr = colorsSlider[index];
                      var colorFrac = offset - index;

                      // Linear interpolation utility used to compute blend between current and next colour
                      function mix(from, to, frac) {
                        return parseInt((to - from) * frac + from);
                      }

                      // Compute colour values for each channel
                      var r = mix(colorCurr[0], colorNext[1], colorFrac);
                      var g = mix(colorCurr[1], colorNext[1], colorFrac);
                      var b = mix(colorCurr[2], colorNext[2], colorFrac);

                      setpriceBGfive("rgb(" + r + "," + g + "," + b + ")");

                      setcolorcodeproductpricefive(
                        "rgb(" + r + "," + g + "," + b + ")"
                      );
                    }}
                  />
                </div>{" "}
                <div className="mb-5">
                  <label for="Email" className="text-[18px] text-[#555555]">
                    Extra Text (Sale,Discount etc)
                  </label>
                  <div className="grid grid-cols-[1fr_200px_200px] gap-3">
                    <input
                      type="text"
                      placeholder="Extra Text"
                      get-type-name="extra"
                      className="bg-[transparent] border-[1px] border-[#ddd] text-[#000] h-[50px] w-full rounded-full text-[16px] outline-none px-4 mt-2"
                    />
                    <input
                      type="text"
                      placeholder="Color Code"
                      value={colorcodeproductextrafive}
                      className="bg-[transparent] border-[1px] border-[#ddd] text-[#000] h-[50px] w-full rounded-full text-[16px] outline-none px-4 mt-2"
                    />
                    <input
                      type="text"
                      placeholder="Extra Size"
                      value={extrasizefive}
                      onChange={(e) => {
                        setextrasizefive(e.target.value);
                      }}
                      className="bg-[transparent] border-[1px] border-[#ddd] text-[#000] h-[50px] w-full rounded-full text-[16px] outline-none px-4 mt-2"
                    />
                  </div>{" "}
                  <div className="flex items-center mt-3 mb-2 gap-3">
                    <div
                      onClick={(e) => {
                        setclippathextrafive(
                          `polygon(79.9% 90.08%,50.38% 80%,21.12% 90.82%,21.59% 59.63%,2.26% 35.15%,32.06% 25.95%,49.37% 0%,67.33% 25.51%,97.35% 33.95%,78.65% 58.91%)`
                        );
                      }}
                      className="w-[45px] h-[45px] bg-[#F1A462]"
                      style={{
                        clipPath: `polygon(79.9% 90.08%,50.38% 80%,21.12% 90.82%,21.59% 59.63%,2.26% 35.15%,32.06% 25.95%,49.37% 0%,67.33% 25.51%,97.35% 33.95%,78.65% 58.91%)`,
                      }}
                    ></div>
                    <div
                      onClick={(e) => {
                        setclippathextrafive(
                          `polygon(0% 0%, 100% 0%, 100% 75%, 75% 75%, 75% 100%, 50% 75%, 0% 75%)`
                        );
                      }}
                      className="w-[40px] h-[40px] bg-[#F1A462]"
                      style={{
                        clipPath: `polygon(0% 0%, 100% 0%, 100% 75%, 75% 75%, 75% 100%, 50% 75%, 0% 75%)`,
                      }}
                    ></div>
                    <div
                      onClick={(e) => {
                        setclippathextrafive(
                          `polygon(0% 0%, 100% 0%, 100% 75%, 100% 100%, 77% 100%, 50% 100%, 0 100%)`
                        );
                      }}
                      className="w-[45px] h-[35px] bg-[#F1A462]"
                      style={{
                        clipPath: `polygon(0% 0%, 100% 0%, 100% 75%, 100% 100%, 77% 100%, 50% 100%, 0 100%)`,
                      }}
                    ></div>
                  </div>
                  <div class="slider-custom tint-range">
                    <input
                      className="w-full mt-2"
                      type="range"
                      min="0"
                      max="255"
                      onChange={(event) => {
                        // Derive lookup index from input element attributes
                        var max = event.target.max;
                        var min = event.target.min;
                        var range = max - min;

                        // Calculate current lookup index to fetch current and next colour
                        var frac = event.target.value / event.target.max;
                        var offset = (colorsSlider.length - 1) * frac;
                        var index = Math.min(
                          Math.floor(offset),
                          colorsSlider.length - 2
                        );

                        // Extract current and next colour from current slider position
                        var colorNext = colorsSlider[index + 1];
                        var colorCurr = colorsSlider[index];
                        var colorFrac = offset - index;

                        // Linear interpolation utility used to compute blend between current and next colour
                        function mix(from, to, frac) {
                          return parseInt((to - from) * frac + from);
                        }

                        // Compute colour values for each channel
                        var r = mix(colorCurr[0], colorNext[1], colorFrac);
                        var g = mix(colorCurr[1], colorNext[1], colorFrac);
                        var b = mix(colorCurr[2], colorNext[2], colorFrac);

                        setextraBGfive("rgb(" + r + "," + g + "," + b + ")");

                        setcolorcodeproductextrafive(
                          "rgb(" + r + "," + g + "," + b + ")"
                        );
                      }}
                    />
                  </div>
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
                  <div className="grid grid-cols-[1fr_200px] gap-3">
                    <input
                      get-type-name="name"
                      type="text"
                      placeholder="Enter Product Name"
                      className="bg-[transparent] border-[1px] border-[#ddd] text-[#000] h-[50px] w-full rounded-full text-[16px] outline-none px-4 mt-2"
                    />

                    <input
                      type="text"
                      placeholder="Font Size"
                      get-type-name="font"
                      className="bg-[transparent] border-[1px] border-[#ddd] text-[#000] h-[50px] w-full rounded-full text-[16px] outline-none px-4 mt-2"
                    />
                  </div>
                </div>

                <div className="mb-5">
                  <label for="desc" className="text-[18px] text-[#555555]">
                    Product Description
                  </label>
                  <div className="grid grid-cols-[1fr_200px] gap-3">
                    <input
                      get-type-name="desc"
                      type="text"
                      placeholder="Enter Product Description"
                      className="bg-[transparent] border-[1px] border-[#ddd] text-[#000] h-[50px] w-full rounded-full text-[16px] outline-none px-4 mt-2"
                    />
                    <input
                      type="text"
                      placeholder="Font Size"
                      get-type-name="font"
                      className="bg-[transparent] border-[1px] border-[#ddd] text-[#000] h-[50px] w-full rounded-full text-[16px] outline-none px-4 mt-2"
                    />
                  </div>
                </div>
                <div className="mb-5">
                  <label for="Email" className="text-[18px] text-[#555555]">
                    Product Price
                  </label>

                  <div className="grid grid-cols-[1fr_200px_200px] gap-3">
                    <input
                      get-type-name="price"
                      type="text"
                      placeholder="Enter Product Price"
                      className="bg-[transparent] border-[1px] border-[#ddd] text-[#000] h-[50px] w-full rounded-full text-[16px] outline-none px-4 mt-2"
                    />
                    <input
                      type="text"
                      value={colorcodeproductpricesix}
                      placeholder="Color Code"
                      className="bg-[transparent] border-[1px] border-[#ddd] text-[#000] h-[50px] w-full rounded-full text-[16px] outline-none px-4 mt-2"
                    />

                    <input
                      type="text"
                      placeholder="Price Size"
                      value={pricesizesix}
                      onChange={(e) => {
                        setpricesizesix(e.target.value);
                      }}
                      className="bg-[transparent] border-[1px] border-[#ddd] text-[#000] h-[50px] w-full rounded-full text-[16px] outline-none px-4 mt-2"
                    />
                  </div>
                  <div className="flex items-center mt-3 mb-2 gap-3">
                    <div
                      onClick={(e) => {
                        setclippathpricesix(
                          `polygon(79.9% 90.08%,50.38% 80%,21.12% 90.82%,21.59% 59.63%,2.26% 35.15%,32.06% 25.95%,49.37% 0%,67.33% 25.51%,97.35% 33.95%,78.65% 58.91%)`
                        );
                      }}
                      className="w-[45px] h-[45px] bg-[#F1A462]"
                      style={{
                        clipPath: `polygon(79.9% 90.08%,50.38% 80%,21.12% 90.82%,21.59% 59.63%,2.26% 35.15%,32.06% 25.95%,49.37% 0%,67.33% 25.51%,97.35% 33.95%,78.65% 58.91%)`,
                      }}
                    ></div>
                    <div
                      onClick={(e) => {
                        setclippathpricesix(
                          `polygon(0% 0%, 100% 0%, 100% 75%, 75% 75%, 75% 100%, 50% 75%, 0% 75%)`
                        );
                      }}
                      className="w-[40px] h-[40px] bg-[#F1A462]"
                      style={{
                        clipPath: `polygon(0% 0%, 100% 0%, 100% 75%, 75% 75%, 75% 100%, 50% 75%, 0% 75%)`,
                      }}
                    ></div>
                    <div
                      onClick={(e) => {
                        setclippathpricesix(
                          `polygon(0% 0%, 100% 0%, 100% 75%, 100% 100%, 77% 100%, 50% 100%, 0 100%)`
                        );
                      }}
                      className="w-[45px] h-[35px] bg-[#F1A462]"
                      style={{
                        clipPath: `polygon(0% 0%, 100% 0%, 100% 75%, 100% 100%, 77% 100%, 50% 100%, 0 100%)`,
                      }}
                    ></div>
                  </div>
                  <div class="slider-custom tint-range">
                    <input
                      className="w-full mt-2"
                      type="range"
                      min="0"
                      max="255"
                      onChange={(event) => {
                        // Derive lookup index from input element attributes
                        var max = event.target.max;
                        var min = event.target.min;
                        var range = max - min;

                        // Calculate current lookup index to fetch current and next colour
                        var frac = event.target.value / event.target.max;
                        var offset = (colorsSlider.length - 1) * frac;
                        var index = Math.min(
                          Math.floor(offset),
                          colorsSlider.length - 2
                        );

                        // Extract current and next colour from current slider position
                        var colorNext = colorsSlider[index + 1];
                        var colorCurr = colorsSlider[index];
                        var colorFrac = offset - index;

                        // Linear interpolation utility used to compute blend between current and next colour
                        function mix(from, to, frac) {
                          return parseInt((to - from) * frac + from);
                        }

                        // Compute colour values for each channel
                        var r = mix(colorCurr[0], colorNext[1], colorFrac);
                        var g = mix(colorCurr[1], colorNext[1], colorFrac);
                        var b = mix(colorCurr[2], colorNext[2], colorFrac);

                        setpriceBGsix("rgb(" + r + "," + g + "," + b + ")");

                        setcolorcodeproductpricesix(
                          "rgb(" + r + "," + g + "," + b + ")"
                        );
                      }}
                    />
                  </div>
                </div>
                <div className="mb-5">
                  <label for="Email" className="text-[18px] text-[#555555]">
                    Extra Text (Sale,Discount etc)
                  </label>
                  <div className="grid grid-cols-[1fr_200px_200px] gap-3">
                    <input
                      type="text"
                      placeholder="Extra Text"
                      get-type-name="extra"
                      className="bg-[transparent] border-[1px] border-[#ddd] text-[#000] h-[50px] w-full rounded-full text-[16px] outline-none px-4 mt-2"
                    />
                    <input
                      type="text"
                      placeholder="Color Code"
                      value={colorcodeproductextrasix}
                      className="bg-[transparent] border-[1px] border-[#ddd] text-[#000] h-[50px] w-full rounded-full text-[16px] outline-none px-4 mt-2"
                    />
                    <input
                      type="text"
                      placeholder="Extra Size"
                      value={extrasizesix}
                      onChange={(e) => {
                        setextrasizesix(e.target.value);
                      }}
                      className="bg-[transparent] border-[1px] border-[#ddd] text-[#000] h-[50px] w-full rounded-full text-[16px] outline-none px-4 mt-2"
                    />
                  </div>{" "}
                  <div className="flex items-center mt-3 mb-2 gap-3">
                    <div
                      onClick={(e) => {
                        setclippathextrasix(
                          `polygon(79.9% 90.08%,50.38% 80%,21.12% 90.82%,21.59% 59.63%,2.26% 35.15%,32.06% 25.95%,49.37% 0%,67.33% 25.51%,97.35% 33.95%,78.65% 58.91%)`
                        );
                      }}
                      className="w-[45px] h-[45px] bg-[#F1A462]"
                      style={{
                        clipPath: `polygon(79.9% 90.08%,50.38% 80%,21.12% 90.82%,21.59% 59.63%,2.26% 35.15%,32.06% 25.95%,49.37% 0%,67.33% 25.51%,97.35% 33.95%,78.65% 58.91%)`,
                      }}
                    ></div>
                    <div
                      onClick={(e) => {
                        setclippathextrasix(
                          `polygon(0% 0%, 100% 0%, 100% 75%, 75% 75%, 75% 100%, 50% 75%, 0% 75%)`
                        );
                      }}
                      className="w-[40px] h-[40px] bg-[#F1A462]"
                      style={{
                        clipPath: `polygon(0% 0%, 100% 0%, 100% 75%, 75% 75%, 75% 100%, 50% 75%, 0% 75%)`,
                      }}
                    ></div>
                    <div
                      onClick={(e) => {
                        setclippathextrasix(
                          `polygon(0% 0%, 100% 0%, 100% 75%, 100% 100%, 77% 100%, 50% 100%, 0 100%)`
                        );
                      }}
                      className="w-[45px] h-[35px] bg-[#F1A462]"
                      style={{
                        clipPath: `polygon(0% 0%, 100% 0%, 100% 75%, 100% 100%, 77% 100%, 50% 100%, 0 100%)`,
                      }}
                    ></div>
                  </div>
                  <div class="slider-custom tint-range">
                    <input
                      className="w-full mt-2"
                      type="range"
                      min="0"
                      max="255"
                      onChange={(event) => {
                        // Derive lookup index from input element attributes
                        var max = event.target.max;
                        var min = event.target.min;
                        var range = max - min;

                        // Calculate current lookup index to fetch current and next colour
                        var frac = event.target.value / event.target.max;
                        var offset = (colorsSlider.length - 1) * frac;
                        var index = Math.min(
                          Math.floor(offset),
                          colorsSlider.length - 2
                        );

                        // Extract current and next colour from current slider position
                        var colorNext = colorsSlider[index + 1];
                        var colorCurr = colorsSlider[index];
                        var colorFrac = offset - index;

                        // Linear interpolation utility used to compute blend between current and next colour
                        function mix(from, to, frac) {
                          return parseInt((to - from) * frac + from);
                        }

                        // Compute colour values for each channel
                        var r = mix(colorCurr[0], colorNext[1], colorFrac);
                        var g = mix(colorCurr[1], colorNext[1], colorFrac);
                        var b = mix(colorCurr[2], colorNext[2], colorFrac);

                        setextraBGsix("rgb(" + r + "," + g + "," + b + ")");

                        setcolorcodeproductextrasix(
                          "rgb(" + r + "," + g + "," + b + ")"
                        );
                      }}
                    />
                  </div>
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
            </div>

            <div>
              <h1 className="text-[30px] font-bold mb-2">Color of Ad Page</h1>
              <div className="mb-5">
                <div class="slider-custom tint-range">
                  <input
                    className="w-full mt-2"
                    type="range"
                    min="0"
                    max="255"
                    onChange={(event) => {
                      // Derive lookup index from input element attributes
                      var max = event.target.max;
                      var min = event.target.min;
                      var range = max - min;

                      // Calculate current lookup index to fetch current and next colour
                      var frac = event.target.value / event.target.max;
                      var offset = (colorsSlider.length - 1) * frac;
                      var index = Math.min(
                        Math.floor(offset),
                        colorsSlider.length - 2
                      );

                      // Extract current and next colour from current slider position
                      var colorNext = colorsSlider[index + 1];
                      var colorCurr = colorsSlider[index];
                      var colorFrac = offset - index;

                      // Linear interpolation utility used to compute blend between current and next colour
                      function mix(from, to, frac) {
                        return parseInt((to - from) * frac + from);
                      }

                      // Compute colour values for each channel
                      var r = mix(colorCurr[0], colorNext[1], colorFrac);
                      var g = mix(colorCurr[1], colorNext[1], colorFrac);
                      var b = mix(colorCurr[2], colorNext[2], colorFrac);

                      setAdPageColor("rgb(" + r + "," + g + "," + b + ")");
                    }}
                  />
                </div>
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

            <button
              className="flex items-center justify-center text-[#000] h-[45px] bg-[#F1A462] rounded-full w-[140px] font-bold mt-4"
              onClick={(e) => {
                e.preventDefault();

                window.print();
              }}
            >
              Download PDF
            </button>
          </form>
        </div>
      </div>

      <div className="bg-[#F3F3F3] bg-cover-area-print h-[100vh] overflow-auto  no-scrollbar">
        <div
          className="bg-[#fff] mx-auto w-[793.7007874px] h-[1122.519685px] box-shadow-ad flex flex-col"
          style={{ backgroundColor: AdPageColor }}
        >
          <img src={header} alt="" />
          <div className="ad-img-area ad-img-area-temp-2  gap-2 flex-1">
            <div className="grid grid-cols-6 mb-1 gap-1">
              <div className="h-[297px] col-span-2 first-display relative">
                <img
                  src={product}
                  alt=""
                  className="w-full h-[297px] object-cover"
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
                  <span
                    style={{
                      background: priceBGone,
                      clipPath: clippathpriceone,
                      fontSize:
                        pricesizeone == "" ? "30px" : `${pricesizeone}px`,
                    }}
                    className={`absolute   top-5 right-0 px-3 py-3 rounded-tr-none rounded-br-none  text-[#fff] font-bold text-[30px] rounded-lg cursor-grab  ${
                      clippathpriceone ==
                        "polygon(0% 0%, 100% 0%, 100% 75%, 75% 75%, 75% 100%, 50% 75%, 0% 75%)" &&
                      "!pt-2 !pb-6"
                    }  ${
                      clippathpriceone ==
                        "polygon(79.9% 90.08%, 50.38% 80%, 21.12% 90.82%, 21.59% 59.63%, 2.26% 35.15%, 32.06% 25.95%, 49.37% 0%, 67.33% 25.51%, 97.35% 33.95%, 78.65% 58.91%)" &&
                      "!p-[30px]"
                    }`}
                  >
                    240$
                  </span>
                </Draggable>
                <Draggable>
                  <div
                    style={{
                      background: extraBGone,
                      clipPath: clippathextraone,
                      fontSize:
                        extrasizeone == "" ? "30px" : `${extrasizeone}px`,
                    }}
                    className={`absolute   top-5 left-0 px-3 py-1  text-[#fff] font-bold text-[25px] rounded-lg   extra-text   ${
                      clippathextraone ==
                        "polygon(0% 0%, 100% 0%, 100% 75%, 75% 75%, 75% 100%, 50% 75%, 0% 75%)" &&
                      "!pt-2 !pb-6"
                    }  ${
                      clippathextraone ==
                        "polygon(79.9% 90.08%, 50.38% 80%, 21.12% 90.82%, 21.59% 59.63%, 2.26% 35.15%, 32.06% 25.95%, 49.37% 0%, 67.33% 25.51%, 97.35% 33.95%, 78.65% 58.91%)" &&
                      "!p-[30px]"
                    } `}
                  >
                    <p>Extra Text</p>
                  </div>
                </Draggable>
              </div>
              <div className="h-[297px] col-span-2  second-display relative">
                <img
                  src={product}
                  alt=""
                  className="w-full h-[297px] object-cover"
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
                  <span
                    style={{
                      background: priceBGtwo,
                      clipPath: clippathpricetwo,
                      fontSize:
                        pricesizetwo == "" ? "30px" : `${pricesizetwo}px`,
                    }}
                    className={`absolute   top-5 right-0 px-3 py-3 rounded-tr-none rounded-br-none  text-[#fff] font-bold text-[30px] rounded-lg cursor-grab  ${
                      clippathpricetwo ==
                        "polygon(0% 0%, 100% 0%, 100% 75%, 75% 75%, 75% 100%, 50% 75%, 0% 75%)" &&
                      "!pt-2 !pb-6"
                    }  ${
                      clippathpricetwo ==
                        "polygon(79.9% 90.08%, 50.38% 80%, 21.12% 90.82%, 21.59% 59.63%, 2.26% 35.15%, 32.06% 25.95%, 49.37% 0%, 67.33% 25.51%, 97.35% 33.95%, 78.65% 58.91%)" &&
                      "!p-[30px]"
                    }`}
                  >
                    240$
                  </span>
                </Draggable>
                <Draggable>
                  <div
                    style={{
                      background: extraBGtwo,
                      clipPath: clippathextratwo,
                      fontSize:
                        extrasizetwo == "" ? "30px" : `${extrasizetwo}px`,
                    }}
                    className={`absolute   top-5 left-0 px-3 py-1  text-[#fff] font-bold text-[25px] rounded-lg   extra-text   ${
                      clippathextratwo ==
                        "polygon(0% 0%, 100% 0%, 100% 75%, 75% 75%, 75% 100%, 50% 75%, 0% 75%)" &&
                      "!pt-2 !pb-6"
                    }  ${
                      clippathextratwo ==
                        "polygon(79.9% 90.08%, 50.38% 80%, 21.12% 90.82%, 21.59% 59.63%, 2.26% 35.15%, 32.06% 25.95%, 49.37% 0%, 67.33% 25.51%, 97.35% 33.95%, 78.65% 58.91%)" &&
                      "!p-[30px]"
                    } `}
                  >
                    <p>Extra Text</p>
                  </div>
                </Draggable>
              </div>
              <div className="h-[297px] col-span-2  third-display relative">
                <img
                  src={product}
                  alt=""
                  className="w-full h-[297px] object-cover"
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
                  <span
                    style={{
                      background: priceBGthird,
                      clipPath: clippathpricethird,
                      fontSize:
                        pricesizethird == "" ? "30px" : `${pricesizethird}px`,
                    }}
                    className={`absolute   top-5 right-0 px-3 py-3 rounded-tr-none rounded-br-none  text-[#fff] font-bold text-[30px] rounded-lg cursor-grab  ${
                      clippathpricethird ==
                        "polygon(0% 0%, 100% 0%, 100% 75%, 75% 75%, 75% 100%, 50% 75%, 0% 75%)" &&
                      "!pt-2 !pb-6"
                    }  ${
                      clippathpricethird ==
                        "polygon(79.9% 90.08%, 50.38% 80%, 21.12% 90.82%, 21.59% 59.63%, 2.26% 35.15%, 32.06% 25.95%, 49.37% 0%, 67.33% 25.51%, 97.35% 33.95%, 78.65% 58.91%)" &&
                      "!p-[30px]"
                    }`}
                  >
                    240$
                  </span>
                </Draggable>
                <Draggable>
                  <div
                    style={{
                      background: extraBGthird,
                      clipPath: clippathextrathird,
                      fontSize:
                        extrasizethird == "" ? "30px" : `${extrasizethird}px`,
                    }}
                    className={`absolute   top-5 left-0 px-3 py-1  text-[#fff] font-bold text-[25px] rounded-lg   extra-text   ${
                      clippathextrathird ==
                        "polygon(0% 0%, 100% 0%, 100% 75%, 75% 75%, 75% 100%, 50% 75%, 0% 75%)" &&
                      "!pt-2 !pb-6"
                    }  ${
                      clippathextrathird ==
                        "polygon(79.9% 90.08%, 50.38% 80%, 21.12% 90.82%, 21.59% 59.63%, 2.26% 35.15%, 32.06% 25.95%, 49.37% 0%, 67.33% 25.51%, 97.35% 33.95%, 78.65% 58.91%)" &&
                      "!p-[30px]"
                    } `}
                  >
                    <p>Extra Text</p>
                  </div>
                </Draggable>
              </div>
              <div className="h-[297px] col-span-3 fourth-display relative">
                <img
                  src={product}
                  alt=""
                  className="w-full h-[297px] object-cover"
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
                  <span
                    style={{
                      background: priceBGfourth,
                      clipPath: clippathpricefourth,
                      fontSize:
                        pricesizefourth == "" ? "30px" : `${pricesizefourth}px`,
                    }}
                    className={`absolute   top-5 right-0 px-3 py-3 rounded-tr-none rounded-br-none  text-[#fff] font-bold text-[30px] rounded-lg cursor-grab  ${
                      clippathpricefourth ==
                        "polygon(0% 0%, 100% 0%, 100% 75%, 75% 75%, 75% 100%, 50% 75%, 0% 75%)" &&
                      "!pt-2 !pb-6"
                    }  ${
                      clippathpricefourth ==
                        "polygon(79.9% 90.08%, 50.38% 80%, 21.12% 90.82%, 21.59% 59.63%, 2.26% 35.15%, 32.06% 25.95%, 49.37% 0%, 67.33% 25.51%, 97.35% 33.95%, 78.65% 58.91%)" &&
                      "!p-[30px]"
                    }`}
                  >
                    240$
                  </span>
                </Draggable>
                <Draggable>
                  <div
                    style={{
                      background: extraBGfourth,
                      clipPath: clippathextrafourth,
                      fontSize:
                        extrasizefourth == "" ? "30px" : `${extrasizefourth}px`,
                    }}
                    className={`absolute   top-5 left-0 px-3 py-1  text-[#fff] font-bold text-[25px] rounded-lg   extra-text   ${
                      clippathextrafourth ==
                        "polygon(0% 0%, 100% 0%, 100% 75%, 75% 75%, 75% 100%, 50% 75%, 0% 75%)" &&
                      "!pt-2 !pb-6"
                    }  ${
                      clippathextrafourth ==
                        "polygon(79.9% 90.08%, 50.38% 80%, 21.12% 90.82%, 21.59% 59.63%, 2.26% 35.15%, 32.06% 25.95%, 49.37% 0%, 67.33% 25.51%, 97.35% 33.95%, 78.65% 58.91%)" &&
                      "!p-[30px]"
                    } `}
                  >
                    <p>Extra Text</p>
                  </div>
                </Draggable>
              </div>

              <div className="h-[297px] col-span-3 fifth-display relative">
                <img
                  src={product}
                  alt=""
                  className="w-full h-[297px] object-cover"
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
                  <span
                    style={{
                      background: priceBGfive,
                      clipPath: clippathpricefive,
                      fontSize:
                        pricesizefive == "" ? "30px" : `${pricesizefive}px`,
                    }}
                    className={`absolute   top-5 right-0 px-3 py-3 rounded-tr-none rounded-br-none  text-[#fff] font-bold text-[30px] rounded-lg cursor-grab  ${
                      clippathpricefive ==
                        "polygon(0% 0%, 100% 0%, 100% 75%, 75% 75%, 75% 100%, 50% 75%, 0% 75%)" &&
                      "!pt-2 !pb-6"
                    }  ${
                      clippathpricefive ==
                        "polygon(79.9% 90.08%, 50.38% 80%, 21.12% 90.82%, 21.59% 59.63%, 2.26% 35.15%, 32.06% 25.95%, 49.37% 0%, 67.33% 25.51%, 97.35% 33.95%, 78.65% 58.91%)" &&
                      "!p-[30px]"
                    }`}
                  >
                    240$
                  </span>
                </Draggable>
                <Draggable>
                  <div
                    style={{
                      background: extraBGfive,
                      clipPath: clippathextrafive,
                      fontSize:
                        extrasizefive == "" ? "30px" : `${extrasizefive}px`,
                    }}
                    className={`absolute   top-5 left-0 px-3 py-1  text-[#fff] font-bold text-[25px]  rounded-lg  extra-text   ${
                      clippathextrafive ==
                        "polygon(0% 0%, 100% 0%, 100% 75%, 75% 75%, 75% 100%, 50% 75%, 0% 75%)" &&
                      "!pt-2 !pb-6"
                    }  ${
                      clippathextrafive ==
                        "polygon(79.9% 90.08%, 50.38% 80%, 21.12% 90.82%, 21.59% 59.63%, 2.26% 35.15%, 32.06% 25.95%, 49.37% 0%, 67.33% 25.51%, 97.35% 33.95%, 78.65% 58.91%)" &&
                      "!p-[30px]"
                    } `}
                  >
                    <p>Extra Text</p>
                  </div>
                </Draggable>
              </div>

              <div className="h-[297px] col-span-6 six-display relative">
                <img
                  src={product}
                  alt=""
                  className="w-full h-[297px] object-cover"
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
                  <span
                    style={{
                      background: priceBGsix,
                      clipPath: clippathpricesix,
                      fontSize:
                        pricesizesix == "" ? "30px" : `${pricesizesix}px`,
                    }}
                    className={`absolute   top-5 right-0 px-3 py-3 rounded-tr-none rounded-br-none  text-[#fff] font-bold text-[30px] rounded-lg cursor-grab  ${
                      clippathpricesix ==
                        "polygon(0% 0%, 100% 0%, 100% 75%, 75% 75%, 75% 100%, 50% 75%, 0% 75%)" &&
                      "!pt-2 !pb-6"
                    }  ${
                      clippathpricesix ==
                        "polygon(79.9% 90.08%, 50.38% 80%, 21.12% 90.82%, 21.59% 59.63%, 2.26% 35.15%, 32.06% 25.95%, 49.37% 0%, 67.33% 25.51%, 97.35% 33.95%, 78.65% 58.91%)" &&
                      "!p-[30px]"
                    }`}
                  >
                    240$
                  </span>
                </Draggable>
                <Draggable>
                  <div
                    style={{
                      background: extraBGsix,
                      clipPath: clippathextrasix,
                      fontSize:
                        extrasizesix == "" ? "30px" : `${extrasizesix}px`,
                    }}
                    className={`absolute   top-5 left-0 px-3 py-1  text-[#fff] font-bold text-[25px]  rounded-lg  extra-text   ${
                      clippathextrasix ==
                        "polygon(0% 0%, 100% 0%, 100% 75%, 75% 75%, 75% 100%, 50% 75%, 0% 75%)" &&
                      "!pt-2 !pb-6"
                    }  ${
                      clippathextrasix ==
                        "polygon(79.9% 90.08%, 50.38% 80%, 21.12% 90.82%, 21.59% 59.63%, 2.26% 35.15%, 32.06% 25.95%, 49.37% 0%, 67.33% 25.51%, 97.35% 33.95%, 78.65% 58.91%)" &&
                      "!p-[30px]"
                    } `}
                  >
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
