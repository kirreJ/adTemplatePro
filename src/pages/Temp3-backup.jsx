import React, { useEffect, useState } from "react";
import header from "../assets/img/header.png";
import product from "../assets/img/product.png";
import { temp2Logic } from "../assets/js/temp2";
import Draggable from "react-draggable";
import { usePDF } from "react-to-pdf";
import { Link } from "react-router-dom";
import { Tabs } from "../components/Tabs";

export const Temp3 = () => {
  // product name text color
  const [producttextone, setproducttextone] = useState("#fff");
  const [producttexttwo, setproducttexttwo] = useState("#fff");
  const [producttextthird, setproducttextthird] = useState("#fff");
  const [producttextfourth, setproducttextfourth] = useState("#fff");
  const [producttextfifth, setproducttextfifth] = useState("#fff");
  const [producttextsix, setproducttextsixth] = useState("#fff");

  // product description text color
  const [productdescriptionone, setproductdescriptionone] = useState("#fff");
  const [productdescriptiontwo, setproductdescriptiontwo] = useState("#fff");
  const [productdescriptionthird, setproductdescriptionthird] =
    useState("#fff");
  const [productdescriptionfourth, setproductdescriptionfourth] =
    useState("#fff");
  const [productdescriptionfifth, setproductdescriptionfifth] =
    useState("#fff");
  const [productdescriptionsixth, setproductdescriptionsixth] =
    useState("#fff");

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

  const [priceBGsix, setpriceBGsixth] = useState("#D83339");
  const [extraBGsix, setextraBGsixth] = useState("#dde459");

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

  const [colorcodeproductpricesixth, setcolorcodeproductpricesixth] =
    useState("");
  const [colorcodeproductextrasixth, setcolorcodeproductextrasixth] =
    useState("");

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

  const [pricesizesixth, setpricesizesixth] = useState("");
  const [extrasizesixth, setextrasizesixth] = useState("");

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

  const [clippathextrasix, setclippathextrasixth] = useState(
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
  const [clippathpricesix, setclippathpricesixth] = useState(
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
            <Tabs active={3} />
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

                      if (r == 255 && b == 0 && g == 0) {
                        setproducttextone("rgb(255,255,255)");
                      } else {
                        setproducttextone("rgb(" + r + "," + g + "," + b + ")");
                      }
                    }}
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

                      if (r == 255 && b == 0 && g == 0) {
                        setproductdescriptionone("rgb(255,255,255)");
                      } else {
                        setproductdescriptiontwo(
                          "rgb(" + r + "," + g + "," + b + ")"
                        );
                      }
                    }}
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
                    onChange={(e) => {
                      setcolorcodeproductpriceone(e.target.value);
                      setpriceBGone(e.target.value);
                    }}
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
                        `polygon(50% 0%, 100% 0, 100% 43%, 100% 80%, 41% 80%, 28% 100%, 18% 79%, 0 78%, 0 0)`
                      );
                    }}
                    className="w-[40px] h-[40px] bg-[#F1A462]"
                    style={{
                      clipPath: `polygon(50% 0%, 100% 0, 100% 43%, 100% 80%, 41% 80%, 28% 100%, 18% 79%, 0 78%, 0 0)`,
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
                        `polygon(22% 0, 39% 29%, 100% 29%, 100% 100%, 0 100%, 0 29%, 19% 29%)`
                      );
                    }}
                    className="w-[40px] h-[40px] bg-[#F1A462]"
                    style={{
                      clipPath: `polygon(22% 0, 39% 29%, 100% 29%, 100% 100%, 0 100%, 0 29%, 19% 29%)`,
                    }}
                  ></div>
                  <div
                    onClick={(e) => {
                      setclippathpriceone(
                        `polygon(75% 0, 79% 30%, 100% 29%, 100% 100%, 0 100%, 0 29%, 58% 29%)`
                      );
                    }}
                    className="w-[40px] h-[40px] bg-[#F1A462]"
                    style={{
                      clipPath: `polygon(75% 0, 79% 30%, 100% 29%, 100% 100%, 0 100%, 0 29%, 58% 29%)`,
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

                      if (r == 255 && b == 0 && g == 0) {
                        setpriceBGone("rgb(255,255,255)");
                        setcolorcodeproductpriceone("rgb(255,255,255)");
                      } else {
                        setpriceBGone("rgb(" + r + "," + g + "," + b + ")");
                        setcolorcodeproductpriceone(
                          "rgb(" + r + "," + g + "," + b + ")"
                        );
                      }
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
                    onChange={(e) => {
                      setcolorcodeproductextraone(e.target.value);
                      setextraBGone(e.target.value);
                    }}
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
                        `polygon(50% 0%, 100% 0, 100% 43%, 100% 80%, 41% 80%, 28% 100%, 18% 79%, 0 78%, 0 0)`
                      );
                    }}
                    className="w-[40px] h-[40px] bg-[#F1A462]"
                    style={{
                      clipPath: `polygon(50% 0%, 100% 0, 100% 43%, 100% 80%, 41% 80%, 28% 100%, 18% 79%, 0 78%, 0 0)`,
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
                        `polygon(22% 0, 39% 29%, 100% 29%, 100% 100%, 0 100%, 0 29%, 19% 29%)`
                      );
                    }}
                    className="w-[40px] h-[40px] bg-[#F1A462]"
                    style={{
                      clipPath: `polygon(22% 0, 39% 29%, 100% 29%, 100% 100%, 0 100%, 0 29%, 19% 29%)`,
                    }}
                  ></div>
                  <div
                    onClick={(e) => {
                      setclippathextraone(
                        `polygon(75% 0, 79% 30%, 100% 29%, 100% 100%, 0 100%, 0 29%, 58% 29%)`
                      );
                    }}
                    className="w-[40px] h-[40px] bg-[#F1A462]"
                    style={{
                      clipPath: `polygon(75% 0, 79% 30%, 100% 29%, 100% 100%, 0 100%, 0 29%, 58% 29%)`,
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

                      if (r == 255 && b == 0 && g == 0) {
                        setextraBGone("rgb(255,255,255)");

                        setcolorcodeproductextraone("rgb(255,255,255)");
                      } else {
                        setextraBGone("rgb(" + r + "," + g + "," + b + ")");

                        setcolorcodeproductextraone(
                          "rgb(" + r + "," + g + "," + b + ")"
                        );
                      }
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

                      if (r == 255 && b == 0 && g == 0) {
                        setproducttexttwo("rgb(255,255,255)");
                      } else {
                        setproducttexttwo("rgb(" + r + "," + g + "," + b + ")");
                      }
                    }}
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

                      if (r == 255 && b == 0 && g == 0) {
                        setproductdescriptiontwo("rgb(255,255,255)");
                      } else {
                        setproductdescriptiontwo(
                          "rgb(" + r + "," + g + "," + b + ")"
                        );
                      }
                    }}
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
                    onChange={(e) => {
                      setcolorcodeproductpricetwo(e.target.value);
                      setpriceBGtwo(e.target.value);
                    }}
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
                        `polygon(50% 0%, 100% 0, 100% 43%, 100% 80%, 41% 80%, 28% 100%, 18% 79%, 0 78%, 0 0)`
                      );
                    }}
                    className="w-[40px] h-[40px] bg-[#F1A462]"
                    style={{
                      clipPath: `polygon(50% 0%, 100% 0, 100% 43%, 100% 80%, 41% 80%, 28% 100%, 18% 79%, 0 78%, 0 0)`,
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
                        `polygon(22% 0, 39% 29%, 100% 29%, 100% 100%, 0 100%, 0 29%, 19% 29%)`
                      );
                    }}
                    className="w-[40px] h-[40px] bg-[#F1A462]"
                    style={{
                      clipPath: `polygon(22% 0, 39% 29%, 100% 29%, 100% 100%, 0 100%, 0 29%, 19% 29%)`,
                    }}
                  ></div>
                  <div
                    onClick={(e) => {
                      setclippathpricetwo(
                        `polygon(75% 0, 79% 30%, 100% 29%, 100% 100%, 0 100%, 0 29%, 58% 29%)`
                      );
                    }}
                    className="w-[40px] h-[40px] bg-[#F1A462]"
                    style={{
                      clipPath: `polygon(75% 0, 79% 30%, 100% 29%, 100% 100%, 0 100%, 0 29%, 58% 29%)`,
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

                      if (r == 255 && b == 0 && g == 0) {
                        setpriceBGtwo("rgb(255,255,255)");

                        setcolorcodeproductpricetwo("rgb(255,255,255)");
                      } else {
                        setpriceBGtwo("rgb(" + r + "," + g + "," + b + ")");

                        setcolorcodeproductpricetwo(
                          "rgb(" + r + "," + g + "," + b + ")"
                        );
                      }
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
                    onChange={(e) => {
                      setcolorcodeproductextratwo(e.target.value);
                      setextraBGtwo(e.target.value);
                    }}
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
                        `polygon(50% 0%, 100% 0, 100% 43%, 100% 80%, 41% 80%, 28% 100%, 18% 79%, 0 78%, 0 0)`
                      );
                    }}
                    className="w-[40px] h-[40px] bg-[#F1A462]"
                    style={{
                      clipPath: `polygon(50% 0%, 100% 0, 100% 43%, 100% 80%, 41% 80%, 28% 100%, 18% 79%, 0 78%, 0 0)`,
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
                        `polygon(22% 0, 39% 29%, 100% 29%, 100% 100%, 0 100%, 0 29%, 19% 29%)`
                      );
                    }}
                    className="w-[40px] h-[40px] bg-[#F1A462]"
                    style={{
                      clipPath: `polygon(22% 0, 39% 29%, 100% 29%, 100% 100%, 0 100%, 0 29%, 19% 29%)`,
                    }}
                  ></div>
                  <div
                    onClick={(e) => {
                      setclippathextratwo(
                        `polygon(75% 0, 79% 30%, 100% 29%, 100% 100%, 0 100%, 0 29%, 58% 29%)`
                      );
                    }}
                    className="w-[40px] h-[40px] bg-[#F1A462]"
                    style={{
                      clipPath: `polygon(75% 0, 79% 30%, 100% 29%, 100% 100%, 0 100%, 0 29%, 58% 29%)`,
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

                      if (r == 255 && b == 0 && g == 0) {
                        setextraBGtwo("rgb(255,255,255)");

                        setcolorcodeproductextratwo("rgb(255,255,255)");
                      } else {
                        setextraBGtwo("rgb(" + r + "," + g + "," + b + ")");

                        setcolorcodeproductextratwo(
                          "rgb(" + r + "," + g + "," + b + ")"
                        );
                      }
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

                      if (r == 255 && b == 0 && g == 0) {
                        setproducttextthird("rgb(255,255,255)");
                      } else {
                        setproducttextthird(
                          "rgb(" + r + "," + g + "," + b + ")"
                        );
                      }
                    }}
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

                      if (r == 255 && b == 0 && g == 0) {
                        setproductdescriptionthird("rgb(255,255,255)");
                      } else {
                        setproductdescriptionthird(
                          "rgb(" + r + "," + g + "," + b + ")"
                        );
                      }
                    }}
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
                    onChange={(e) => {
                      setcolorcodeproductpricethird(e.target.value);
                      setpriceBGthird(e.target.value);
                    }}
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
                        `polygon(50% 0%, 100% 0, 100% 43%, 100% 80%, 41% 80%, 28% 100%, 18% 79%, 0 78%, 0 0)`
                      );
                    }}
                    className="w-[40px] h-[40px] bg-[#F1A462]"
                    style={{
                      clipPath: `polygon(50% 0%, 100% 0, 100% 43%, 100% 80%, 41% 80%, 28% 100%, 18% 79%, 0 78%, 0 0)`,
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
                        `polygon(22% 0, 39% 29%, 100% 29%, 100% 100%, 0 100%, 0 29%, 19% 29%)`
                      );
                    }}
                    className="w-[40px] h-[40px] bg-[#F1A462]"
                    style={{
                      clipPath: `polygon(22% 0, 39% 29%, 100% 29%, 100% 100%, 0 100%, 0 29%, 19% 29%)`,
                    }}
                  ></div>
                  <div
                    onClick={(e) => {
                      setclippathpricethird(
                        `polygon(75% 0, 79% 30%, 100% 29%, 100% 100%, 0 100%, 0 29%, 58% 29%)`
                      );
                    }}
                    className="w-[40px] h-[40px] bg-[#F1A462]"
                    style={{
                      clipPath: `polygon(75% 0, 79% 30%, 100% 29%, 100% 100%, 0 100%, 0 29%, 58% 29%)`,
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

                      if (r == 255 && b == 0 && g == 0) {
                        setpriceBGthird("rgb(255,255,255)");

                        setcolorcodeproductpricethird("rgb(255,255,255)");
                      } else {
                        setpriceBGthird("rgb(" + r + "," + g + "," + b + ")");

                        setcolorcodeproductpricethird(
                          "rgb(" + r + "," + g + "," + b + ")"
                        );
                      }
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
                    onChange={(e) => {
                      setcolorcodeproductextrathird(e.target.value);
                      setextraBGthird(e.target.value);
                    }}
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
                        `polygon(50% 0%, 100% 0, 100% 43%, 100% 80%, 41% 80%, 28% 100%, 18% 79%, 0 78%, 0 0)`
                      );
                    }}
                    className="w-[40px] h-[40px] bg-[#F1A462]"
                    style={{
                      clipPath: `polygon(50% 0%, 100% 0, 100% 43%, 100% 80%, 41% 80%, 28% 100%, 18% 79%, 0 78%, 0 0)`,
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
                        `polygon(22% 0, 39% 29%, 100% 29%, 100% 100%, 0 100%, 0 29%, 19% 29%)`
                      );
                    }}
                    className="w-[40px] h-[40px] bg-[#F1A462]"
                    style={{
                      clipPath: `polygon(22% 0, 39% 29%, 100% 29%, 100% 100%, 0 100%, 0 29%, 19% 29%)`,
                    }}
                  ></div>
                  <div
                    onClick={(e) => {
                      setclippathextrathird(
                        `polygon(75% 0, 79% 30%, 100% 29%, 100% 100%, 0 100%, 0 29%, 58% 29%)`
                      );
                    }}
                    className="w-[40px] h-[40px] bg-[#F1A462]"
                    style={{
                      clipPath: `polygon(75% 0, 79% 30%, 100% 29%, 100% 100%, 0 100%, 0 29%, 58% 29%)`,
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

                      if (r == 255 && b == 0 && g == 0) {
                        setextraBGthird("rgb(255,255,255)");

                        setcolorcodeproductextrathird("rgb(255,255,255)");
                      } else {
                        setextraBGthird("rgb(" + r + "," + g + "," + b + ")");

                        setcolorcodeproductextrathird(
                          "rgb(" + r + "," + g + "," + b + ")"
                        );
                      }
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
            <div className="fourth input-wrapper">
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

                      if (r == 255 && b == 0 && g == 0) {
                        setproducttextfourth("rgb(255,255,255)");
                      } else {
                        setproducttextfourth(
                          "rgb(" + r + "," + g + "," + b + ")"
                        );
                      }
                    }}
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

                      if (r == 255 && b == 0 && g == 0) {
                        setproductdescriptionfourth("rgb(255,255,255)");
                      } else {
                        setproductdescriptionfourth(
                          "rgb(" + r + "," + g + "," + b + ")"
                        );
                      }
                    }}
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
                    onChange={(e) => {
                      setcolorcodeproductpricefourth(e.target.value);
                      setpriceBGfourth(e.target.value);
                    }}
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
                        `polygon(50% 0%, 100% 0, 100% 43%, 100% 80%, 41% 80%, 28% 100%, 18% 79%, 0 78%, 0 0)`
                      );
                    }}
                    className="w-[40px] h-[40px] bg-[#F1A462]"
                    style={{
                      clipPath: `polygon(50% 0%, 100% 0, 100% 43%, 100% 80%, 41% 80%, 28% 100%, 18% 79%, 0 78%, 0 0)`,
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
                        `polygon(22% 0, 39% 29%, 100% 29%, 100% 100%, 0 100%, 0 29%, 19% 29%)`
                      );
                    }}
                    className="w-[40px] h-[40px] bg-[#F1A462]"
                    style={{
                      clipPath: `polygon(22% 0, 39% 29%, 100% 29%, 100% 100%, 0 100%, 0 29%, 19% 29%)`,
                    }}
                  ></div>
                  <div
                    onClick={(e) => {
                      setclippathpricefourth(
                        `polygon(75% 0, 79% 30%, 100% 29%, 100% 100%, 0 100%, 0 29%, 58% 29%)`
                      );
                    }}
                    className="w-[40px] h-[40px] bg-[#F1A462]"
                    style={{
                      clipPath: `polygon(75% 0, 79% 30%, 100% 29%, 100% 100%, 0 100%, 0 29%, 58% 29%)`,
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

                      if (r == 255 && b == 0 && g == 0) {
                        setpriceBGfourth("rgb(255,255,255)");

                        setcolorcodeproductpricefourth("rgb(255,255,255)");
                      } else {
                        setpriceBGfourth("rgb(" + r + "," + g + "," + b + ")");

                        setcolorcodeproductpricefourth(
                          "rgb(" + r + "," + g + "," + b + ")"
                        );
                      }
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
                    onChange={(e) => {
                      setcolorcodeproductextrafourth(e.target.value);
                      setextraBGfourth(e.target.value);
                    }}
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
                        `polygon(50% 0%, 100% 0, 100% 43%, 100% 80%, 41% 80%, 28% 100%, 18% 79%, 0 78%, 0 0)`
                      );
                    }}
                    className="w-[40px] h-[40px] bg-[#F1A462]"
                    style={{
                      clipPath: `polygon(50% 0%, 100% 0, 100% 43%, 100% 80%, 41% 80%, 28% 100%, 18% 79%, 0 78%, 0 0)`,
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
                        `polygon(22% 0, 39% 29%, 100% 29%, 100% 100%, 0 100%, 0 29%, 19% 29%)`
                      );
                    }}
                    className="w-[40px] h-[40px] bg-[#F1A462]"
                    style={{
                      clipPath: `polygon(22% 0, 39% 29%, 100% 29%, 100% 100%, 0 100%, 0 29%, 19% 29%)`,
                    }}
                  ></div>
                  <div
                    onClick={(e) => {
                      setclippathextrafourth(
                        `polygon(75% 0, 79% 30%, 100% 29%, 100% 100%, 0 100%, 0 29%, 58% 29%)`
                      );
                    }}
                    className="w-[40px] h-[40px] bg-[#F1A462]"
                    style={{
                      clipPath: `polygon(75% 0, 79% 30%, 100% 29%, 100% 100%, 0 100%, 0 29%, 58% 29%)`,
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

                      if (r == 255 && b == 0 && g == 0) {
                        setextraBGfourth("rgb(255,255,255)");

                        setcolorcodeproductextrafourth("rgb(255,255,255)");
                      } else {
                        setextraBGfourth("rgb(" + r + "," + g + "," + b + ")");

                        setcolorcodeproductextrafourth(
                          "rgb(" + r + "," + g + "," + b + ")"
                        );
                      }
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

                      if (r == 255 && b == 0 && g == 0) {
                        setproducttextfifth("rgb(255,255,255)");
                      } else {
                        setproducttextfifth(
                          "rgb(" + r + "," + g + "," + b + ")"
                        );
                      }
                    }}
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

                      if (r == 255 && b == 0 && g == 0) {
                        setproductdescriptionfifth("rgb(255,255,255)");
                      } else {
                        setproductdescriptionfifth(
                          "rgb(" + r + "," + g + "," + b + ")"
                        );
                      }
                    }}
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
                    onChange={(e) => {
                      setcolorcodeproductpricefive(e.target.value);
                      setpriceBGfive(e.target.value);
                    }}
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
                        `polygon(50% 0%, 100% 0, 100% 43%, 100% 80%, 41% 80%, 28% 100%, 18% 79%, 0 78%, 0 0)`
                      );
                    }}
                    className="w-[40px] h-[40px] bg-[#F1A462]"
                    style={{
                      clipPath: `polygon(50% 0%, 100% 0, 100% 43%, 100% 80%, 41% 80%, 28% 100%, 18% 79%, 0 78%, 0 0)`,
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
                        `polygon(22% 0, 39% 29%, 100% 29%, 100% 100%, 0 100%, 0 29%, 19% 29%)`
                      );
                    }}
                    className="w-[40px] h-[40px] bg-[#F1A462]"
                    style={{
                      clipPath: `polygon(22% 0, 39% 29%, 100% 29%, 100% 100%, 0 100%, 0 29%, 19% 29%)`,
                    }}
                  ></div>
                  <div
                    onClick={(e) => {
                      setclippathpricefive(
                        `polygon(75% 0, 79% 30%, 100% 29%, 100% 100%, 0 100%, 0 29%, 58% 29%)`
                      );
                    }}
                    className="w-[40px] h-[40px] bg-[#F1A462]"
                    style={{
                      clipPath: `polygon(75% 0, 79% 30%, 100% 29%, 100% 100%, 0 100%, 0 29%, 58% 29%)`,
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

                      if (r == 255 && b == 0 && g == 0) {
                        setpriceBGfive("rgb(255,255,255)");

                        setcolorcodeproductpricefive("rgb(255,255,255)");
                      } else {
                        setpriceBGfive("rgb(" + r + "," + g + "," + b + ")");

                        setcolorcodeproductpricefive(
                          "rgb(" + r + "," + g + "," + b + ")"
                        );
                      }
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
                    value={colorcodeproductextrafive}
                    className="bg-[transparent] border-[1px] border-[#ddd] text-[#000] h-[50px] w-full rounded-full text-[16px] outline-none px-4 mt-2"
                    onChange={(e) => {
                      setcolorcodeproductextrafive(e.target.value);
                      setextraBGfive(e.target.value);
                    }}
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
                        `polygon(50% 0%, 100% 0, 100% 43%, 100% 80%, 41% 80%, 28% 100%, 18% 79%, 0 78%, 0 0)`
                      );
                    }}
                    className="w-[40px] h-[40px] bg-[#F1A462]"
                    style={{
                      clipPath: `polygon(50% 0%, 100% 0, 100% 43%, 100% 80%, 41% 80%, 28% 100%, 18% 79%, 0 78%, 0 0)`,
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
                        `polygon(22% 0, 39% 29%, 100% 29%, 100% 100%, 0 100%, 0 29%, 19% 29%)`
                      );
                    }}
                    className="w-[40px] h-[40px] bg-[#F1A462]"
                    style={{
                      clipPath: `polygon(22% 0, 39% 29%, 100% 29%, 100% 100%, 0 100%, 0 29%, 19% 29%)`,
                    }}
                  ></div>
                  <div
                    onClick={(e) => {
                      setclippathextrafive(
                        `polygon(75% 0, 79% 30%, 100% 29%, 100% 100%, 0 100%, 0 29%, 58% 29%)`
                      );
                    }}
                    className="w-[40px] h-[40px] bg-[#F1A462]"
                    style={{
                      clipPath: `polygon(75% 0, 79% 30%, 100% 29%, 100% 100%, 0 100%, 0 29%, 58% 29%)`,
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

                      if (r == 255 && b == 0 && g == 0) {
                        setextraBGfive("rgb(255,255,255)");

                        setcolorcodeproductextrafive("rgb(255,255,255)");
                      } else {
                        setextraBGfive("rgb(" + r + "," + g + "," + b + ")");

                        setcolorcodeproductextrafive(
                          "rgb(" + r + "," + g + "," + b + ")"
                        );
                      }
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

                      if (r == 255 && b == 0 && g == 0) {
                        setproducttextsixth("rgb(255,255,255)");
                      } else {
                        setproducttextsixth(
                          "rgb(" + r + "," + g + "," + b + ")"
                        );
                      }
                    }}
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

                      if (r == 255 && b == 0 && g == 0) {
                        setproductdescriptionsixth("rgb(255,255,255)");
                      } else {
                        setproductdescriptionsixth(
                          "rgb(" + r + "," + g + "," + b + ")"
                        );
                      }
                    }}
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
                    value={colorcodeproductpricesixth}
                    placeholder="Color Code"
                    className="bg-[transparent] border-[1px] border-[#ddd] text-[#000] h-[50px] w-full rounded-full text-[16px] outline-none px-4 mt-2"
                    onChange={(e) => {
                      setcolorcodeproductpricesixth(e.target.value);
                      setpriceBGsixth(e.target.value);
                    }}
                  />

                  <input
                    type="text"
                    placeholder="Price Size"
                    value={pricesizesixth}
                    onChange={(e) => {
                      setpricesizesixth(e.target.value);
                    }}
                    className="bg-[transparent] border-[1px] border-[#ddd] text-[#000] h-[50px] w-full rounded-full text-[16px] outline-none px-4 mt-2"
                  />
                </div>
                <div className="flex items-center mt-3 mb-2 gap-3">
                  <div
                    onClick={(e) => {
                      setclippathpricesixth(
                        `polygon(50% 0%, 100% 0, 100% 43%, 100% 80%, 41% 80%, 28% 100%, 18% 79%, 0 78%, 0 0)`
                      );
                    }}
                    className="w-[40px] h-[40px] bg-[#F1A462]"
                    style={{
                      clipPath: `polygon(50% 0%, 100% 0, 100% 43%, 100% 80%, 41% 80%, 28% 100%, 18% 79%, 0 78%, 0 0)`,
                    }}
                  ></div>
                  <div
                    onClick={(e) => {
                      setclippathpricesixth(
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
                      setclippathpricesixth(
                        `polygon(22% 0, 39% 29%, 100% 29%, 100% 100%, 0 100%, 0 29%, 19% 29%)`
                      );
                    }}
                    className="w-[40px] h-[40px] bg-[#F1A462]"
                    style={{
                      clipPath: `polygon(22% 0, 39% 29%, 100% 29%, 100% 100%, 0 100%, 0 29%, 19% 29%)`,
                    }}
                  ></div>
                  <div
                    onClick={(e) => {
                      setclippathpricesixth(
                        `polygon(75% 0, 79% 30%, 100% 29%, 100% 100%, 0 100%, 0 29%, 58% 29%)`
                      );
                    }}
                    className="w-[40px] h-[40px] bg-[#F1A462]"
                    style={{
                      clipPath: `polygon(75% 0, 79% 30%, 100% 29%, 100% 100%, 0 100%, 0 29%, 58% 29%)`,
                    }}
                  ></div>
                  <div
                    onClick={(e) => {
                      setclippathpricesixth(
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

                      if (r == 255 && b == 0 && g == 0) {
                        setpriceBGsixth("rgb(255,255,255)");

                        setcolorcodeproductpricesixth("rgb(255,255,255)");
                      } else {
                        setpriceBGsixth("rgb(" + r + "," + g + "," + b + ")");

                        setcolorcodeproductpricesixth(
                          "rgb(" + r + "," + g + "," + b + ")"
                        );
                      }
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
                    value={colorcodeproductextrasixth}
                    className="bg-[transparent] border-[1px] border-[#ddd] text-[#000] h-[50px] w-full rounded-full text-[16px] outline-none px-4 mt-2"
                    onChange={(e) => {
                      setcolorcodeproductextrasixth(e.target.value);
                      setextraBGsixth(e.target.value);
                    }}
                  />
                  <input
                    type="text"
                    placeholder="Extra Size"
                    value={extrasizesixth}
                    onChange={(e) => {
                      setextrasizesixth(e.target.value);
                    }}
                    className="bg-[transparent] border-[1px] border-[#ddd] text-[#000] h-[50px] w-full rounded-full text-[16px] outline-none px-4 mt-2"
                  />
                </div>{" "}
                <div className="flex items-center mt-3 mb-2 gap-3">
                  <div
                    onClick={(e) => {
                      setclippathextrasixth(
                        `polygon(50% 0%, 100% 0, 100% 43%, 100% 80%, 41% 80%, 28% 100%, 18% 79%, 0 78%, 0 0)`
                      );
                    }}
                    className="w-[40px] h-[40px] bg-[#F1A462]"
                    style={{
                      clipPath: `polygon(50% 0%, 100% 0, 100% 43%, 100% 80%, 41% 80%, 28% 100%, 18% 79%, 0 78%, 0 0)`,
                    }}
                  ></div>
                  <div
                    onClick={(e) => {
                      setclippathextrasixth(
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
                      setclippathextrasixth(
                        `polygon(22% 0, 39% 29%, 100% 29%, 100% 100%, 0 100%, 0 29%, 19% 29%)`
                      );
                    }}
                    className="w-[40px] h-[40px] bg-[#F1A462]"
                    style={{
                      clipPath: `polygon(22% 0, 39% 29%, 100% 29%, 100% 100%, 0 100%, 0 29%, 19% 29%)`,
                    }}
                  ></div>
                  <div
                    onClick={(e) => {
                      setclippathextrasixth(
                        `polygon(75% 0, 79% 30%, 100% 29%, 100% 100%, 0 100%, 0 29%, 58% 29%)`
                      );
                    }}
                    className="w-[40px] h-[40px] bg-[#F1A462]"
                    style={{
                      clipPath: `polygon(75% 0, 79% 30%, 100% 29%, 100% 100%, 0 100%, 0 29%, 58% 29%)`,
                    }}
                  ></div>
                  <div
                    onClick={(e) => {
                      setclippathextrasixth(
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

                      if (r == 255 && b == 0 && g == 0) {
                        setextraBGsixth("rgb(255,255,255)");

                        setcolorcodeproductextrasixth("rgb(255,255,255)");
                      } else {
                        setextraBGsixth("rgb(" + r + "," + g + "," + b + ")");

                        setcolorcodeproductextrasixth(
                          "rgb(" + r + "," + g + "," + b + ")"
                        );
                      }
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
                      console.log(r);
                      console.log(g);
                      console.log(b);
                      if (r == 255 && b == 0 && g == 0 && b == 0 && g == 0) {
                        setAdPageColor("rgb(255,255,255)");
                      } else {
                        setAdPageColor("rgb(" + r + "," + g + "," + b + ")");
                      }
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
                    <h1
                      style={{ color: producttextone }}
                      className="text-[#fff] font-bold"
                    >
                      Product Name
                    </h1>
                  </Draggable>
                  <Draggable>
                    <p
                      style={{ color: productdescriptionone }}
                      className="text-[#fff]"
                    >
                      Product Description
                    </p>
                  </Draggable>
                </div>
                <Draggable>
                  <span
                    style={{
                      background: priceBGone,
                      clipPath: clippathpriceone,
                      fontSize:
                        pricesizeone == "" ? "30px" : `${pricesizeone}px`,
                      paddingBottom:
                        clippathpriceone ==
                        "polygon(0% 0%, 100% 0%, 100% 75%, 75% 75%, 75% 100%, 50% 75%, 0% 75%)"
                          ? `${
                              Number(pricesizeone) > 50
                                ? `${pricesizeone / 2}px`
                                : `20px`
                            }`
                          : clippathpriceone ==
                              "polygon(50% 0%, 100% 0, 100% 43%, 100% 80%, 41% 80%, 28% 100%, 18% 79%, 0 78%, 0 0)" &&
                            `${
                              Number(pricesizeone) > 50
                                ? `${pricesizeone / 2}px`
                                : `20px`
                            }`,
                      paddingTop:
                        clippathpriceone ==
                        "polygon(75% 0, 79% 30%, 100% 29%, 100% 100%, 0 100%, 0 29%, 58% 29%)"
                          ? `${
                              Number(pricesizeone) > 40
                                ? `${pricesizeone / 1.5}px`
                                : `30px`
                            }`
                          : clippathpriceone ==
                              "polygon(22% 0, 39% 29%, 100% 29%, 100% 100%, 0 100%, 0 29%, 19% 29%)" &&
                            `${
                              Number(pricesizeone) > 40
                                ? `${pricesizeone / 1.5}px`
                                : `30px`
                            }`,
                    }}
                    className={`absolute   top-5 right-0 px-3 py-3 rounded-tr-none rounded-br-none  text-[#fff] font-bold text-[30px] rounded-lg cursor-grab ${
                      clippathpriceone ==
                        "polygon(0% 0%, 100% 0%, 100% 75%, 75% 75%, 75% 100%, 50% 75%, 0% 75%)" &&
                      "!pt-2"
                    } 
                    
                    ${
                      clippathpriceone ==
                        "polygon(50% 0%, 100% 0, 100% 43%, 100% 80%, 41% 80%, 28% 100%, 18% 79%, 0 78%, 0 0)" &&
                      "!pt-2"
                    } 
                    
                    
                    

                    
                    ${
                      clippathpriceone ==
                        "polygon(79.9% 90.08%, 50.38% 80%, 21.12% 90.82%, 21.59% 59.63%, 2.26% 35.15%, 32.06% 25.95%, 49.37% 0%, 67.33% 25.51%, 97.35% 33.95%, 78.65% 58.91%)" &&
                      "!p-[30px]"
                    }
                    
                    ${
                      clippathpriceone ==
                        "polygon(75% 0, 79% 30%, 100% 29%, 100% 100%, 0 100%, 0 29%, 58% 29%)" &&
                      " !pb-2"
                    }
                    ${
                      clippathpriceone ==
                        "polygon(22% 0, 39% 29%, 100% 29%, 100% 100%, 0 100%, 0 29%, 19% 29%)" &&
                      "!pb-2"
                    }
                    
                    `}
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
                    className={`absolute extra-text   top-5 left-0 px-3 py-3 rounded-tl-none rounded-bl-none  text-[#fff] font-bold text-[30px] rounded-lg cursor-grab ${
                      clippathextraone ==
                        "polygon(0% 0%, 100% 0%, 100% 75%, 75% 75%, 75% 100%, 50% 75%, 0% 75%)" &&
                      "!pt-2 !pb-6"
                    } 
                    
                    ${
                      clippathextraone ==
                        "polygon(50% 0%, 100% 0, 100% 43%, 100% 80%, 41% 80%, 28% 100%, 18% 79%, 0 78%, 0 0)" &&
                      "!pt-2 !pb-5"
                    } 
                    
                    
                    

                    
                    ${
                      clippathextraone ==
                        "polygon(79.9% 90.08%, 50.38% 80%, 21.12% 90.82%, 21.59% 59.63%, 2.26% 35.15%, 32.06% 25.95%, 49.37% 0%, 67.33% 25.51%, 97.35% 33.95%, 78.65% 58.91%)" &&
                      "!p-[30px]"
                    }
                    
                    ${
                      clippathextraone ==
                        "polygon(75% 0, 79% 30%, 100% 29%, 100% 100%, 0 100%, 0 29%, 58% 29%)" &&
                      "!pt-7 !pb-2"
                    }
                    ${
                      clippathextraone ==
                        "polygon(22% 0, 39% 29%, 100% 29%, 100% 100%, 0 100%, 0 29%, 19% 29%)" &&
                      "!pt-7 !pb-2"
                    }
                    
                    `}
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
                    <h1
                      style={{ color: producttexttwo }}
                      className="text-[#fff] font-bold"
                    >
                      Product Name
                    </h1>
                  </Draggable>
                  <Draggable>
                    <p
                      style={{ color: productdescriptiontwo }}
                      className="text-[#fff]"
                    >
                      Product Description
                    </p>
                  </Draggable>
                </div>
                <Draggable>
                  <span
                    style={{
                      background: priceBGtwo,
                      clipPath: clippathpricetwo,
                      fontSize:
                        pricesizetwo == "" ? "30px" : `${pricesizetwo}px`,
                      paddingBottom:
                        clippathpricetwo ==
                        "polygon(0% 0%, 100% 0%, 100% 75%, 75% 75%, 75% 100%, 50% 75%, 0% 75%)"
                          ? `${
                              Number(pricesizetwo) > 50
                                ? `${pricesizetwo / 2}px`
                                : `20px`
                            }`
                          : clippathpricetwo ==
                              "polygon(50% 0%, 100% 0, 100% 43%, 100% 80%, 41% 80%, 28% 100%, 18% 79%, 0 78%, 0 0)" &&
                            `${
                              Number(pricesizetwo) > 50
                                ? `${pricesizetwo / 2}px`
                                : `20px`
                            }`,
                      paddingTop:
                        clippathpricetwo ==
                        "polygon(75% 0, 79% 30%, 100% 29%, 100% 100%, 0 100%, 0 29%, 58% 29%)"
                          ? `${
                              Number(pricesizetwo) > 40
                                ? `${pricesizetwo / 1.5}px`
                                : `30px`
                            }`
                          : clippathpricetwo ==
                              "polygon(22% 0, 39% 29%, 100% 29%, 100% 100%, 0 100%, 0 29%, 19% 29%)" &&
                            `${
                              Number(pricesizetwo) > 40
                                ? `${pricesizetwo / 1.5}px`
                                : `30px`
                            }`,
                    }}
                    className={`absolute   top-5 right-0 px-3 py-3 rounded-tr-none rounded-br-none  text-[#fff] font-bold text-[30px] rounded-lg cursor-grab ${
                      clippathpricetwo ==
                        "polygon(0% 0%, 100% 0%, 100% 75%, 75% 75%, 75% 100%, 50% 75%, 0% 75%)" &&
                      "!pt-2"
                    } 
                    
                    ${
                      clippathpricetwo ==
                        "polygon(50% 0%, 100% 0, 100% 43%, 100% 80%, 41% 80%, 28% 100%, 18% 79%, 0 78%, 0 0)" &&
                      "!pt-2 "
                    } 
                    
                    
                    

                    
                    ${
                      clippathpricetwo ==
                        "polygon(79.9% 90.08%, 50.38% 80%, 21.12% 90.82%, 21.59% 59.63%, 2.26% 35.15%, 32.06% 25.95%, 49.37% 0%, 67.33% 25.51%, 97.35% 33.95%, 78.65% 58.91%)" &&
                      "!p-[30px]"
                    }
                    
                    ${
                      clippathpricetwo ==
                        "polygon(75% 0, 79% 30%, 100% 29%, 100% 100%, 0 100%, 0 29%, 58% 29%)" &&
                      "!pb-2"
                    }
                    ${
                      clippathpricetwo ==
                        "polygon(22% 0, 39% 29%, 100% 29%, 100% 100%, 0 100%, 0 29%, 19% 29%)" &&
                      "!pb-2"
                    }
                    
                    `}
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
                    className={`absolute extra-text   top-5 left-0 px-3 py-3 rounded-tl-none rounded-bl-none  text-[#fff] font-bold text-[30px] rounded-lg cursor-grab  ${
                      clippathextratwo ==
                        "polygon(0% 0%, 100% 0%, 100% 75%, 75% 75%, 75% 100%, 50% 75%, 0% 75%)" &&
                      "!pt-2 !pb-6"
                    } 
                    
                    ${
                      clippathextratwo ==
                        "polygon(50% 0%, 100% 0, 100% 43%, 100% 80%, 41% 80%, 28% 100%, 18% 79%, 0 78%, 0 0)" &&
                      "!pt-2 !pb-5"
                    } 
                    
                    
                    

                    
                    ${
                      clippathextratwo ==
                        "polygon(79.9% 90.08%, 50.38% 80%, 21.12% 90.82%, 21.59% 59.63%, 2.26% 35.15%, 32.06% 25.95%, 49.37% 0%, 67.33% 25.51%, 97.35% 33.95%, 78.65% 58.91%)" &&
                      "!p-[30px]"
                    }
                    
                    ${
                      clippathextratwo ==
                        "polygon(75% 0, 79% 30%, 100% 29%, 100% 100%, 0 100%, 0 29%, 58% 29%)" &&
                      "!pt-7 !pb-2"
                    }
                    ${
                      clippathextratwo ==
                        "polygon(22% 0, 39% 29%, 100% 29%, 100% 100%, 0 100%, 0 29%, 19% 29%)" &&
                      "!pt-7 !pb-2"
                    }
                    
                    `}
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
                    <h1
                      style={{ color: producttextthird }}
                      className="text-[#fff] font-bold"
                    >
                      Product Name
                    </h1>
                  </Draggable>
                  <Draggable>
                    <p
                      style={{ color: productdescriptionthird }}
                      className="text-[#fff]"
                    >
                      Product Description
                    </p>
                  </Draggable>
                </div>
                <Draggable>
                  <span
                    style={{
                      background: priceBGthird,
                      clipPath: clippathpricethird,
                      fontSize:
                        pricesizethird == "" ? "30px" : `${pricesizethird}px`,

                      paddingBottom:
                        clippathpricethird ==
                        "polygon(0% 0%, 100% 0%, 100% 75%, 75% 75%, 75% 100%, 50% 75%, 0% 75%)"
                          ? `${
                              Number(pricesizethird) > 50
                                ? `${pricesizethird / 2}px`
                                : `20px`
                            }`
                          : clippathpricethird ==
                              "polygon(50% 0%, 100% 0, 100% 43%, 100% 80%, 41% 80%, 28% 100%, 18% 79%, 0 78%, 0 0)" &&
                            `${
                              Number(pricesizethird) > 50
                                ? `${pricesizethird / 2}px`
                                : `20px`
                            }`,
                      paddingTop:
                        clippathpricethird ==
                        "polygon(75% 0, 79% 30%, 100% 29%, 100% 100%, 0 100%, 0 29%, 58% 29%)"
                          ? `${
                              Number(pricesizethird) > 40
                                ? `${pricesizethird / 1.5}px`
                                : `30px`
                            }`
                          : clippathpricethird ==
                              "polygon(22% 0, 39% 29%, 100% 29%, 100% 100%, 0 100%, 0 29%, 19% 29%)" &&
                            `${
                              Number(pricesizethird) > 40
                                ? `${pricesizethird / 1.5}px`
                                : `30px`
                            }`,
                    }}
                    className={`absolute   top-5 right-0 px-3 py-3 rounded-tr-none rounded-br-none  text-[#fff] font-bold text-[30px] rounded-lg cursor-grab ${
                      clippathpricethird ==
                        "polygon(0% 0%, 100% 0%, 100% 75%, 75% 75%, 75% 100%, 50% 75%, 0% 75%)" &&
                      "!pt-2"
                    } 
                    
                    ${
                      clippathpricethird ==
                        "polygon(50% 0%, 100% 0, 100% 43%, 100% 80%, 41% 80%, 28% 100%, 18% 79%, 0 78%, 0 0)" &&
                      "!pt-2"
                    } 
                    
                    
                    

                    
                    ${
                      clippathpricethird ==
                        "polygon(79.9% 90.08%, 50.38% 80%, 21.12% 90.82%, 21.59% 59.63%, 2.26% 35.15%, 32.06% 25.95%, 49.37% 0%, 67.33% 25.51%, 97.35% 33.95%, 78.65% 58.91%)" &&
                      "!p-[30px]"
                    }
                    
                    ${
                      clippathpricethird ==
                        "polygon(75% 0, 79% 30%, 100% 29%, 100% 100%, 0 100%, 0 29%, 58% 29%)" &&
                      "!pb-2"
                    }
                    ${
                      clippathpricethird ==
                        "polygon(22% 0, 39% 29%, 100% 29%, 100% 100%, 0 100%, 0 29%, 19% 29%)" &&
                      "!pb-2"
                    }
                    
                    `}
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
                    className={`absolute extra-text   top-5 left-0 px-3 py-3 rounded-tl-none rounded-bl-none  text-[#fff] font-bold text-[30px] rounded-lg cursor-grab  ${
                      clippathextrathird ==
                        "polygon(0% 0%, 100% 0%, 100% 75%, 75% 75%, 75% 100%, 50% 75%, 0% 75%)" &&
                      "!pt-2 !pb-6"
                    } 
                    
                    ${
                      clippathextrathird ==
                        "polygon(50% 0%, 100% 0, 100% 43%, 100% 80%, 41% 80%, 28% 100%, 18% 79%, 0 78%, 0 0)" &&
                      "!pt-2 !pb-5"
                    } 
                    
                    
                    

                    
                    ${
                      clippathextrathird ==
                        "polygon(79.9% 90.08%, 50.38% 80%, 21.12% 90.82%, 21.59% 59.63%, 2.26% 35.15%, 32.06% 25.95%, 49.37% 0%, 67.33% 25.51%, 97.35% 33.95%, 78.65% 58.91%)" &&
                      "!p-[30px]"
                    }
                    
                    ${
                      clippathextrathird ==
                        "polygon(75% 0, 79% 30%, 100% 29%, 100% 100%, 0 100%, 0 29%, 58% 29%)" &&
                      "!pt-7 !pb-2"
                    }
                    ${
                      clippathextrathird ==
                        "polygon(22% 0, 39% 29%, 100% 29%, 100% 100%, 0 100%, 0 29%, 19% 29%)" &&
                      "!pt-7 !pb-2"
                    }
                    
                    `}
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
                    <h1
                      style={{ color: producttextfourth }}
                      className="text-[#fff] font-bold"
                    >
                      Product Name
                    </h1>
                  </Draggable>
                  <Draggable>
                    <p
                      style={{ color: productdescriptionfourth }}
                      className="text-[#fff]"
                    >
                      Product Description
                    </p>
                  </Draggable>
                </div>
                <Draggable>
                  <span
                    style={{
                      background: priceBGfourth,
                      clipPath: clippathpricefourth,
                      fontSize:
                        pricesizefourth == "" ? "30px" : `${pricesizefourth}px`,
                      paddingBottom:
                        clippathpricefourth ==
                        "polygon(0% 0%, 100% 0%, 100% 75%, 75% 75%, 75% 100%, 50% 75%, 0% 75%)"
                          ? `${
                              Number(pricesizefourth) > 50
                                ? `${pricesizefourth / 2}px`
                                : `20px`
                            }`
                          : clippathpricefourth ==
                              "polygon(50% 0%, 100% 0, 100% 43%, 100% 80%, 41% 80%, 28% 100%, 18% 79%, 0 78%, 0 0)" &&
                            `${
                              Number(pricesizefourth) > 50
                                ? `${pricesizefourth / 2}px`
                                : `20px`
                            }`,
                      paddingTop:
                        clippathpricefourth ==
                        "polygon(75% 0, 79% 30%, 100% 29%, 100% 100%, 0 100%, 0 29%, 58% 29%)"
                          ? `${
                              Number(pricesizefourth) > 40
                                ? `${pricesizefourth / 1.5}px`
                                : `30px`
                            }`
                          : clippathpricefourth ==
                              "polygon(22% 0, 39% 29%, 100% 29%, 100% 100%, 0 100%, 0 29%, 19% 29%)" &&
                            `${
                              Number(pricesizefourth) > 40
                                ? `${pricesizefourth / 1.5}px`
                                : `30px`
                            }`,
                    }}
                    className={`absolute   top-5 right-0 px-3 py-3 rounded-tr-none rounded-br-none  text-[#fff] font-bold text-[30px] rounded-lg cursor-grab ${
                      clippathpricefourth ==
                        "polygon(0% 0%, 100% 0%, 100% 75%, 75% 75%, 75% 100%, 50% 75%, 0% 75%)" &&
                      "!pt-2"
                    } 
                    
                    ${
                      clippathpricefourth ==
                        "polygon(50% 0%, 100% 0, 100% 43%, 100% 80%, 41% 80%, 28% 100%, 18% 79%, 0 78%, 0 0)" &&
                      "!pt-2"
                    } 
                    
                    
                    

                    
                    ${
                      clippathpricefourth ==
                        "polygon(79.9% 90.08%, 50.38% 80%, 21.12% 90.82%, 21.59% 59.63%, 2.26% 35.15%, 32.06% 25.95%, 49.37% 0%, 67.33% 25.51%, 97.35% 33.95%, 78.65% 58.91%)" &&
                      "!p-[30px]"
                    }
                    
                    ${
                      clippathpricefourth ==
                        "polygon(75% 0, 79% 30%, 100% 29%, 100% 100%, 0 100%, 0 29%, 58% 29%)" &&
                      "!pb-2"
                    }
                    ${
                      clippathpricefourth ==
                        "polygon(22% 0, 39% 29%, 100% 29%, 100% 100%, 0 100%, 0 29%, 19% 29%)" &&
                      "!pb-2"
                    }
                    
                    `}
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
                    className={`absolute extra-text   top-5 left-0 px-3 py-3 rounded-tl-none rounded-bl-none  text-[#fff] font-bold text-[30px] rounded-lg cursor-grab  ${
                      clippathextrafourth ==
                        "polygon(0% 0%, 100% 0%, 100% 75%, 75% 75%, 75% 100%, 50% 75%, 0% 75%)" &&
                      "!pt-2 !pb-6"
                    } 
                    
                    ${
                      clippathextrafourth ==
                        "polygon(50% 0%, 100% 0, 100% 43%, 100% 80%, 41% 80%, 28% 100%, 18% 79%, 0 78%, 0 0)" &&
                      "!pt-2 !pb-5"
                    } 
                    
                    
                    

                    
                    ${
                      clippathextrafourth ==
                        "polygon(79.9% 90.08%, 50.38% 80%, 21.12% 90.82%, 21.59% 59.63%, 2.26% 35.15%, 32.06% 25.95%, 49.37% 0%, 67.33% 25.51%, 97.35% 33.95%, 78.65% 58.91%)" &&
                      "!p-[30px]"
                    }
                    
                    ${
                      clippathextrafourth ==
                        "polygon(75% 0, 79% 30%, 100% 29%, 100% 100%, 0 100%, 0 29%, 58% 29%)" &&
                      "!pt-7 !pb-2"
                    }
                    ${
                      clippathextrafourth ==
                        "polygon(22% 0, 39% 29%, 100% 29%, 100% 100%, 0 100%, 0 29%, 19% 29%)" &&
                      "!pt-7 !pb-2"
                    }
                    
                    `}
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
                    <h1
                      style={{ color: producttextfifth }}
                      className="text-[#fff] font-bold"
                    >
                      Product Name
                    </h1>
                  </Draggable>
                  <Draggable>
                    <p
                      style={{ color: productdescriptionfifth }}
                      className="text-[#fff]"
                    >
                      Product Description
                    </p>
                  </Draggable>
                </div>
                <Draggable>
                  <span
                    style={{
                      background: priceBGfive,
                      clipPath: clippathpricefive,
                      fontSize:
                        pricesizefive == "" ? "30px" : `${pricesizefive}px`,
                      paddingBottom:
                        clippathpricefive ==
                        "polygon(0% 0%, 100% 0%, 100% 75%, 75% 75%, 75% 100%, 50% 75%, 0% 75%)"
                          ? `${
                              Number(pricesizefive) > 50
                                ? `${pricesizefive / 2}px`
                                : `20px`
                            }`
                          : clippathpricefive ==
                              "polygon(50% 0%, 100% 0, 100% 43%, 100% 80%, 41% 80%, 28% 100%, 18% 79%, 0 78%, 0 0)" &&
                            `${
                              Number(pricesizefive) > 50
                                ? `${pricesizefive / 2}px`
                                : `20px`
                            }`,
                      paddingTop:
                        clippathpricefive ==
                        "polygon(75% 0, 79% 30%, 100% 29%, 100% 100%, 0 100%, 0 29%, 58% 29%)"
                          ? `${
                              Number(pricesizefive) > 40
                                ? `${pricesizefive / 1.5}px`
                                : `30px`
                            }`
                          : clippathpricefive ==
                              "polygon(22% 0, 39% 29%, 100% 29%, 100% 100%, 0 100%, 0 29%, 19% 29%)" &&
                            `${
                              Number(pricesizefive) > 40
                                ? `${pricesizefive / 1.5}px`
                                : `30px`
                            }`,
                    }}
                    className={`absolute   top-5 right-0 px-3 py-3 rounded-tr-none rounded-br-none  text-[#fff] font-bold text-[30px] rounded-lg cursor-grab ${
                      clippathpricefive ==
                        "polygon(0% 0%, 100% 0%, 100% 75%, 75% 75%, 75% 100%, 50% 75%, 0% 75%)" &&
                      "!pt-2"
                    } 
                    
                    ${
                      clippathpricefive ==
                        "polygon(50% 0%, 100% 0, 100% 43%, 100% 80%, 41% 80%, 28% 100%, 18% 79%, 0 78%, 0 0)" &&
                      "!pt-2"
                    } 
                    
                    
                    

                    
                    ${
                      clippathpricefive ==
                        "polygon(79.9% 90.08%, 50.38% 80%, 21.12% 90.82%, 21.59% 59.63%, 2.26% 35.15%, 32.06% 25.95%, 49.37% 0%, 67.33% 25.51%, 97.35% 33.95%, 78.65% 58.91%)" &&
                      "!p-[30px]"
                    }
                    
                    ${
                      clippathpricefive ==
                        "polygon(75% 0, 79% 30%, 100% 29%, 100% 100%, 0 100%, 0 29%, 58% 29%)" &&
                      "!pb-2"
                    }
                    ${
                      clippathpricefive ==
                        "polygon(22% 0, 39% 29%, 100% 29%, 100% 100%, 0 100%, 0 29%, 19% 29%)" &&
                      "!pb-2"
                    }
                    
                    `}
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
                    className={`absolute extra-text   top-5 left-0 px-3 py-3 rounded-tl-none rounded-bl-none  text-[#fff] font-bold text-[30px] rounded-lg cursor-grab  ${
                      clippathextrafive ==
                        "polygon(0% 0%, 100% 0%, 100% 75%, 75% 75%, 75% 100%, 50% 75%, 0% 75%)" &&
                      "!pt-2 !pb-6"
                    } 
                    
                    ${
                      clippathextrafive ==
                        "polygon(50% 0%, 100% 0, 100% 43%, 100% 80%, 41% 80%, 28% 100%, 18% 79%, 0 78%, 0 0)" &&
                      "!pt-2 !pb-5"
                    } 
                    
                    
                    

                    
                    ${
                      clippathextrafive ==
                        "polygon(79.9% 90.08%, 50.38% 80%, 21.12% 90.82%, 21.59% 59.63%, 2.26% 35.15%, 32.06% 25.95%, 49.37% 0%, 67.33% 25.51%, 97.35% 33.95%, 78.65% 58.91%)" &&
                      "!p-[30px]"
                    }
                    
                    ${
                      clippathextrafive ==
                        "polygon(75% 0, 79% 30%, 100% 29%, 100% 100%, 0 100%, 0 29%, 58% 29%)" &&
                      "!pt-7 !pb-2"
                    }
                    ${
                      clippathextrafive ==
                        "polygon(22% 0, 39% 29%, 100% 29%, 100% 100%, 0 100%, 0 29%, 19% 29%)" &&
                      "!pt-7 !pb-2"
                    }
                    
                    `}
                  >
                    <p>Extra Text</p>
                  </div>
                </Draggable>
              </div>
              <div className="h-[335px] col-span-6 six-display relative">
                <img
                  src={product}
                  alt=""
                  className="w-full h-[335px] object-cover"
                />
                <div className="absolute bottom-3 left-3">
                  <Draggable>
                    <h1
                      style={{ color: producttextsix }}
                      className="text-[#fff] font-bold"
                    >
                      Product Name
                    </h1>
                  </Draggable>
                  <Draggable>
                    <p
                      style={{ color: productdescriptionsixth }}
                      className="text-[#fff]"
                    >
                      Product Description
                    </p>
                  </Draggable>
                </div>
                <Draggable>
                  <span
                    style={{
                      background: priceBGsix,
                      clipPath: clippathpricesix,
                      fontSize:
                        pricesizesixth == "" ? "30px" : `${pricesizesixth}px`,
                      paddingBottom:
                        clippathpricesix ==
                        "polygon(0% 0%, 100% 0%, 100% 75%, 75% 75%, 75% 100%, 50% 75%, 0% 75%)"
                          ? `${
                              Number(pricesizesixth) > 50
                                ? `${pricesizesixth / 2}px`
                                : `20px`
                            }`
                          : clippathpricesix ==
                              "polygon(50% 0%, 100% 0, 100% 43%, 100% 80%, 41% 80%, 28% 100%, 18% 79%, 0 78%, 0 0)" &&
                            `${
                              Number(pricesizesixth) > 50
                                ? `${pricesizesixth / 2}px`
                                : `20px`
                            }`,
                      paddingTop:
                        clippathpricesix ==
                        "polygon(75% 0, 79% 30%, 100% 29%, 100% 100%, 0 100%, 0 29%, 58% 29%)"
                          ? `${
                              Number(pricesizesixth) > 40
                                ? `${pricesizesixth / 1.5}px`
                                : `30px`
                            }`
                          : clippathpricesix ==
                              "polygon(22% 0, 39% 29%, 100% 29%, 100% 100%, 0 100%, 0 29%, 19% 29%)" &&
                            `${
                              Number(pricesizesixth) > 40
                                ? `${pricesizesixth / 1.5}px`
                                : `30px`
                            }`,
                    }}
                    className={`absolute   top-5 right-0 px-3 py-3 rounded-tr-none rounded-br-none  text-[#fff] font-bold text-[30px] rounded-lg cursor-grab ${
                      clippathpricesix ==
                        "polygon(0% 0%, 100% 0%, 100% 75%, 75% 75%, 75% 100%, 50% 75%, 0% 75%)" &&
                      "!pt-2"
                    } 
                    
                    ${
                      clippathpricesix ==
                        "polygon(50% 0%, 100% 0, 100% 43%, 100% 80%, 41% 80%, 28% 100%, 18% 79%, 0 78%, 0 0)" &&
                      "!pt-2"
                    } 
                    
                    
                    

                    
                    ${
                      clippathpricesix ==
                        "polygon(79.9% 90.08%, 50.38% 80%, 21.12% 90.82%, 21.59% 59.63%, 2.26% 35.15%, 32.06% 25.95%, 49.37% 0%, 67.33% 25.51%, 97.35% 33.95%, 78.65% 58.91%)" &&
                      "!p-[30px]"
                    }
                    
                    ${
                      clippathpricesix ==
                        "polygon(75% 0, 79% 30%, 100% 29%, 100% 100%, 0 100%, 0 29%, 58% 29%)" &&
                      "!pb-2"
                    }
                    ${
                      clippathpricesix ==
                        "polygon(22% 0, 39% 29%, 100% 29%, 100% 100%, 0 100%, 0 29%, 19% 29%)" &&
                      "!pb-2"
                    }
                    
                    `}
                  >
                    240$
                  </span>
                </Draggable>
                <Draggable>
                  <div
                    style={{
                      background: extraBGsix,
                      clipPath: clippathextrafive,
                      fontSize:
                        extrasizesixth == "" ? "30px" : `${extrasizesixth}px`,
                    }}
                    className={`absolute extra-text   top-5 left-0 px-3 py-3 rounded-tl-none rounded-bl-none  text-[#fff] font-bold text-[30px] rounded-lg cursor-grab  ${
                      clippathextrasix ==
                        "polygon(0% 0%, 100% 0%, 100% 75%, 75% 75%, 75% 100%, 50% 75%, 0% 75%)" &&
                      "!pt-2 !pb-6"
                    } 
                    
                    ${
                      clippathextrasix ==
                        "polygon(50% 0%, 100% 0, 100% 43%, 100% 80%, 41% 80%, 28% 100%, 18% 79%, 0 78%, 0 0)" &&
                      "!pt-2 !pb-5"
                    } 
                    
                    
                    

                    
                    ${
                      clippathextrasix ==
                        "polygon(79.9% 90.08%, 50.38% 80%, 21.12% 90.82%, 21.59% 59.63%, 2.26% 35.15%, 32.06% 25.95%, 49.37% 0%, 67.33% 25.51%, 97.35% 33.95%, 78.65% 58.91%)" &&
                      "!p-[30px]"
                    }
                    
                    ${
                      clippathextrasix ==
                        "polygon(75% 0, 79% 30%, 100% 29%, 100% 100%, 0 100%, 0 29%, 58% 29%)" &&
                      "!pt-7 !pb-2"
                    }
                    ${
                      clippathextrasix ==
                        "polygon(22% 0, 39% 29%, 100% 29%, 100% 100%, 0 100%, 0 29%, 19% 29%)" &&
                      "!pt-7 !pb-2"
                    }
                    
                    `}
                  >
                    <p>Extra Text</p>
                  </div>
                </Draggable>
              </div>
            </div>
          </div>
        </div>
        <h1 className="w-full py-2 footer-content font-bold bg-[#D83339] text-[#fff] text-center">
          This is the footer text
        </h1>
      </div>
    </div>
  );
};
