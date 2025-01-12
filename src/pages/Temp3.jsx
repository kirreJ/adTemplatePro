import React, { useEffect, useState } from "react";
import header from "../assets/img/header.png";
import product from "../assets/img/product.png";
import {
  updateDownMessage,
  updateRecLast,
  updateRecLastDynamic,
  updateRectangle,
  updateStar,
  updateUpMessage,
} from "../assets/js/temp1";
import Draggable from "react-draggable";
import { useRef } from "react";
import { Tabs } from "../components/Tabs";
import { temp4Logic } from "../assets/js/temp4";

export const Temp3 = () => {
  const targetRef = useRef();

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
    temp4Logic();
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
        <svg class="svg absolute -left-[100%] -top-[100%]">
          <clipPath id="my-clip-path" clipPathUnits="objectBoundingBox">
            <path d="M0.501,0.769 L0.367,1 l0,-0.268,-0.232,0.134 L0.268,0.635 l-0.268,0 L0.232,0.501,0.001,0.367 l0.268,0,-0.134,-0.232 L0.367,0.268 l0,-0.268 L0.501,0.232,0.635,0.001 l0,0.268,0.232,-0.134 L0.733,0.367 l0.268,0 L0.769,0.501 l0.232,0.134,-0.268,0,0.134,0.232 L0.635,0.733 l0,0.268"></path>
          </clipPath>
        </svg>

        <svg
          class="svg absolute -left-[100%] -top-[100%]"
          width="0"
          height="0"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <clipPath id="rec-clippath" clipPathUnits="objectBoundingBox">
              <path
                d="
          M0.02008 0.15373L0.08694 0L0.16599 0.0366L0.24504 0.06589L0.37765 0.0937L0.50846 0.11127L0.65434 0.13763L0.84355 0.17716L0.97146 0.2167V0.30802L0.92813 0.32413L0.94498 0.46266L0.98414 0.47291L1 0.48755V0.57987L0.94498 0.59609L0.87421 0.61054L0.78753 0.62811L0.74708 0.64073L0.77827 0.64861L0.83404 0.6652L0.87421 0.68667L0.89957 0.71686H0.92813L0.97146 0.72474L1 0.74132L0.99683 0.83453L0.89957 0.85944L0.88716 0.88726L0.86918 0.91362L0.79707 0.87848L0.75053 0.88726L0.70639 0.89221L0.58668 0.9063L0.46115 0.91947L0.35045 0.93129L0.29124 0.92973L0.20456 0.94903L0.15408 0.97245L0.08743 1L0.05108 0.85212V0.82443H0.06527L0.07764 0.80966L0.08743 0.77452L0.16599 0.75305L0.13654 0.74692L0.12579 0.74692L0.11504 0.73375L0 0.69674V0.61211L0.05108 0.59281V0.57011L0.10245 0.55252L0.02855 0.4052L0.04942 0.37245L0.10245 0.32413L0.21081 0.27669L0.07894 0.24393L0.02855 0.18009L0.02008 0.15373Z"
                fill="#EDEB06"
              />
            </clipPath>
          </defs>
        </svg>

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
                        setproductdescriptionone(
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
                      if (clippathpriceone == "star") {
                        updateStar(".first-display span", e.target.value);
                      }

                      if (clippathpriceone == "recLast") {
                        updateRecLastDynamic(
                          ".first-display span",
                          e.target.value
                        );
                      }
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
                      updateDownMessage(".first-display span");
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
                      updateDownMessage(".first-display span");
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
                      updateUpMessage(".first-display span");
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
                      updateUpMessage(".first-display span");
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
                      updateRectangle(".first-display span");
                    }}
                    className="w-[45px] h-[35px] bg-[#F1A462]"
                    style={{
                      clipPath: `polygon(0% 0%, 100% 0%, 100% 75%, 100% 100%, 77% 100%, 50% 100%, 0 100%)`,
                    }}
                  ></div>

                  <div
                    onClick={(e) => {
                      setclippathpriceone(`star`);
                      updateStar(".first-display span");
                    }}
                    className="cursor-pointer"
                  >
                    <svg
                      width="50px"
                      height="55px"
                      viewBox="0 0 97 101"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <g clip-path="url(#clip0_2011_14)">
                        <circle
                          cx="48.8943"
                          cy="50.3063"
                          r="31"
                          fill="#F1A462"
                        />
                        <path
                          d="M0.204904 50.4243L21.6809 37.4038L22.2189 62.5128L0.204904 50.4243Z"
                          fill="#F1A462"
                        />
                        <path
                          d="M96.4709 47.801L75.0676 60.9406L74.39 35.835L96.4709 47.801Z"
                          fill="#F1A462"
                        />
                        <path
                          d="M47.3943 1.3063L59.9516 23.0563H34.8369L47.3943 1.3063Z"
                          fill="#F1A462"
                        />
                        <path
                          d="M50.5552 98.3864L37.8771 76.7065L62.9915 76.567L50.5552 98.3864Z"
                          fill="#F1A462"
                        />
                        <path
                          d="M14.991 16.4429L39.2375 22.9893L21.4448 40.7142L14.991 16.4429Z"
                          fill="#F1A462"
                        />
                        <path
                          d="M84.6906 83.0278L60.4081 76.6162L78.102 58.7927L84.6906 83.0278Z"
                          fill="#F1A462"
                        />
                        <path
                          d="M82.8843 15.7958L75.8199 39.8965L58.4802 21.7282L82.8843 15.7958Z"
                          fill="#F1A462"
                        />
                        <path
                          d="M13.9634 84.8783L20.8938 60.7387L38.3341 78.8104L13.9634 84.8783Z"
                          fill="#F1A462"
                        />
                      </g>
                      <defs>
                        <clipPath id="clip0_2011_14">
                          <rect width="97" height="101" fill="white" />
                        </clipPath>
                      </defs>
                    </svg>
                  </div>

                  <div
                    onClick={(e) => {
                      setclippathpriceone(`recLast`);
                      updateRecLast(".first-display span");
                    }}
                    className="cursor-pointer"
                  >
                    <svg
                      width="55"
                      viewBox="0 0 473 342"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M9.5 52.5L41 0L78.5 12.5L116 22.5L178.5 32L240.5 38L309.5 47L399 60.5L459.5 74V105.5L439.5 111L447 158L465.5 161.5L473 166.5V198L447 203.5L414 208.5L372.5 214.5L351.5 218.5L368 221.5L394.5 227.5L414 234.5L425.5 244.5H439.5L459.5 247.5L473 253L471.5 285L425.5 293.5L420 303L411 312L377 300L355 303L334 305L277.5 309.5L218 314L169.5 317.5L129.5 324L96 331.5L59.5 341.5L31.5 291V281.5H37.5L44.5 276.5L59.5 264.5L85 256L67.5 253L59.5 256L54.5 250.5L0 237.5V209.5L31.5 202V195L48.5 188.5L13.5 138.5L23.5 127.5L48.5 110L99.5 95L37.5 77L13.5 61.5L9.5 52.5Z"
                        fill="#F1A462"
                      />
                    </svg>
                  </div>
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
                    get-type-name="extra"
                    placeholder="Extra Text"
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

                      if (clippathextraone == "star") {
                        updateStar(
                          ".first-display .extra-text",
                          e.target.value
                        );
                      }

                      if (clippathextraone == "recLast") {
                        updateRecLastDynamic(
                          ".first-display .extra-text",
                          e.target.value
                        );
                      }
                    }}
                    className="bg-[transparent] border-[1px] border-[#ddd] text-[#000] h-[50px] w-full rounded-full text-[16px] outline-none px-4 mt-2"
                  />
                </div>

                <div className="flex items-center mt-3 mb-2 gap-3">
                  <div
                    onClick={(e) => {
                      setclippathextraone(
                        `polygon(50% 0%, 100% 0, 100% 43%, 100% 80%, 41% 80%, 28% 100%, 18% 79%, 0 78%, 0 0)`
                      );
                      updateDownMessage(".first-display .extra-text");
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
                      updateDownMessage(".first-display .extra-text");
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
                      updateUpMessage(".first-display .extra-text");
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
                      updateUpMessage(".first-display .extra-text");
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
                      updateRectangle(".first-display .extra-text");
                    }}
                    className="w-[45px] h-[35px] bg-[#F1A462]"
                    style={{
                      clipPath: `polygon(0% 0%, 100% 0%, 100% 75%, 100% 100%, 77% 100%, 50% 100%, 0 100%)`,
                    }}
                  ></div>

                  <div
                    onClick={(e) => {
                      setclippathextraone(`star`);
                      updateStar(".first-display .extra-text");
                    }}
                    className="cursor-pointer"
                  >
                    <svg
                      width="50px"
                      height="55px"
                      viewBox="0 0 97 101"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <g clip-path="url(#clip0_2011_14)">
                        <circle
                          cx="48.8943"
                          cy="50.3063"
                          r="31"
                          fill="#F1A462"
                        />
                        <path
                          d="M0.204904 50.4243L21.6809 37.4038L22.2189 62.5128L0.204904 50.4243Z"
                          fill="#F1A462"
                        />
                        <path
                          d="M96.4709 47.801L75.0676 60.9406L74.39 35.835L96.4709 47.801Z"
                          fill="#F1A462"
                        />
                        <path
                          d="M47.3943 1.3063L59.9516 23.0563H34.8369L47.3943 1.3063Z"
                          fill="#F1A462"
                        />
                        <path
                          d="M50.5552 98.3864L37.8771 76.7065L62.9915 76.567L50.5552 98.3864Z"
                          fill="#F1A462"
                        />
                        <path
                          d="M14.991 16.4429L39.2375 22.9893L21.4448 40.7142L14.991 16.4429Z"
                          fill="#F1A462"
                        />
                        <path
                          d="M84.6906 83.0278L60.4081 76.6162L78.102 58.7927L84.6906 83.0278Z"
                          fill="#F1A462"
                        />
                        <path
                          d="M82.8843 15.7958L75.8199 39.8965L58.4802 21.7282L82.8843 15.7958Z"
                          fill="#F1A462"
                        />
                        <path
                          d="M13.9634 84.8783L20.8938 60.7387L38.3341 78.8104L13.9634 84.8783Z"
                          fill="#F1A462"
                        />
                      </g>
                      <defs>
                        <clipPath id="clip0_2011_14">
                          <rect width="97" height="101" fill="white" />
                        </clipPath>
                      </defs>
                    </svg>
                  </div>

                  <div
                    onClick={(e) => {
                      setclippathextraone(`recLast`);
                      updateRecLast(".first-display .extra-text");
                    }}
                    className="cursor-pointer"
                  >
                    <svg
                      width="55"
                      viewBox="0 0 473 342"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M9.5 52.5L41 0L78.5 12.5L116 22.5L178.5 32L240.5 38L309.5 47L399 60.5L459.5 74V105.5L439.5 111L447 158L465.5 161.5L473 166.5V198L447 203.5L414 208.5L372.5 214.5L351.5 218.5L368 221.5L394.5 227.5L414 234.5L425.5 244.5H439.5L459.5 247.5L473 253L471.5 285L425.5 293.5L420 303L411 312L377 300L355 303L334 305L277.5 309.5L218 314L169.5 317.5L129.5 324L96 331.5L59.5 341.5L31.5 291V281.5H37.5L44.5 276.5L59.5 264.5L85 256L67.5 253L59.5 256L54.5 250.5L0 237.5V209.5L31.5 202V195L48.5 188.5L13.5 138.5L23.5 127.5L48.5 110L99.5 95L37.5 77L13.5 61.5L9.5 52.5Z"
                        fill="#F1A462"
                      />
                    </svg>
                  </div>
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

                      if (r == 255 && b == 0 && g == 0 && g == 0 && b == 0) {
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

                      if (r == 255 && b == 0 && g == 0 && g == 0 && b == 0) {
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
                      if (r == 255 && b == 0 && g == 0 && g == 0 && b == 0) {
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

                      if (clippathpricetwo == "star") {
                        updateStar(".second-display span", e.target.value);
                      }

                      if (clippathpricetwo == "recLast") {
                        updateRecLastDynamic(
                          ".second-display span",
                          e.target.value
                        );
                      }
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
                      updateDownMessage(".second-display span");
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
                      updateDownMessage(".second-display span");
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
                      updateUpMessage(".second-display span");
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
                      updateUpMessage(".second-display span");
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
                      updateRectangle(".second-display span");
                    }}
                    className="w-[45px] h-[35px] bg-[#F1A462]"
                    style={{
                      clipPath: `polygon(0% 0%, 100% 0%, 100% 75%, 100% 100%, 77% 100%, 50% 100%, 0 100%)`,
                    }}
                  ></div>
                  <div
                    onClick={(e) => {
                      setclippathpricetwo(`star`);
                      updateStar(".second-display span");
                    }}
                    className="cursor-pointer"
                  >
                    <svg
                      width="50px"
                      height="55px"
                      viewBox="0 0 97 101"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <g clip-path="url(#clip0_2011_14)">
                        <circle
                          cx="48.8943"
                          cy="50.3063"
                          r="31"
                          fill="#F1A462"
                        />
                        <path
                          d="M0.204904 50.4243L21.6809 37.4038L22.2189 62.5128L0.204904 50.4243Z"
                          fill="#F1A462"
                        />
                        <path
                          d="M96.4709 47.801L75.0676 60.9406L74.39 35.835L96.4709 47.801Z"
                          fill="#F1A462"
                        />
                        <path
                          d="M47.3943 1.3063L59.9516 23.0563H34.8369L47.3943 1.3063Z"
                          fill="#F1A462"
                        />
                        <path
                          d="M50.5552 98.3864L37.8771 76.7065L62.9915 76.567L50.5552 98.3864Z"
                          fill="#F1A462"
                        />
                        <path
                          d="M14.991 16.4429L39.2375 22.9893L21.4448 40.7142L14.991 16.4429Z"
                          fill="#F1A462"
                        />
                        <path
                          d="M84.6906 83.0278L60.4081 76.6162L78.102 58.7927L84.6906 83.0278Z"
                          fill="#F1A462"
                        />
                        <path
                          d="M82.8843 15.7958L75.8199 39.8965L58.4802 21.7282L82.8843 15.7958Z"
                          fill="#F1A462"
                        />
                        <path
                          d="M13.9634 84.8783L20.8938 60.7387L38.3341 78.8104L13.9634 84.8783Z"
                          fill="#F1A462"
                        />
                      </g>
                      <defs>
                        <clipPath id="clip0_2011_14">
                          <rect width="97" height="101" fill="white" />
                        </clipPath>
                      </defs>
                    </svg>
                  </div>

                  <div
                    onClick={(e) => {
                      setclippathpricetwo(`recLast`);
                      updateRecLast(".second-display span");
                    }}
                    className="cursor-pointer"
                  >
                    <svg
                      width="55"
                      viewBox="0 0 473 342"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M9.5 52.5L41 0L78.5 12.5L116 22.5L178.5 32L240.5 38L309.5 47L399 60.5L459.5 74V105.5L439.5 111L447 158L465.5 161.5L473 166.5V198L447 203.5L414 208.5L372.5 214.5L351.5 218.5L368 221.5L394.5 227.5L414 234.5L425.5 244.5H439.5L459.5 247.5L473 253L471.5 285L425.5 293.5L420 303L411 312L377 300L355 303L334 305L277.5 309.5L218 314L169.5 317.5L129.5 324L96 331.5L59.5 341.5L31.5 291V281.5H37.5L44.5 276.5L59.5 264.5L85 256L67.5 253L59.5 256L54.5 250.5L0 237.5V209.5L31.5 202V195L48.5 188.5L13.5 138.5L23.5 127.5L48.5 110L99.5 95L37.5 77L13.5 61.5L9.5 52.5Z"
                        fill="#F1A462"
                      />
                    </svg>
                  </div>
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

                      if (r == 255 && b == 0 && g == 0 && g == 0 && b == 0) {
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
                    get-type-name="extra"
                    placeholder="Extra Text"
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

                      if (clippathextratwo == "star") {
                        updateStar(
                          ".second-display .extra-text",
                          e.target.value
                        );
                      }

                      if (clippathextratwo == "recLast") {
                        updateRecLastDynamic(
                          ".second-display extra-text",
                          e.target.value
                        );
                      }
                    }}
                    className="bg-[transparent] border-[1px] border-[#ddd] text-[#000] h-[50px] w-full rounded-full text-[16px] outline-none px-4 mt-2"
                  />
                </div>

                <div className="flex items-center mt-3 mb-2 gap-3">
                  <div
                    onClick={(e) => {
                      setclippathextratwo(
                        `polygon(50% 0%, 100% 0, 100% 43%, 100% 80%, 41% 80%, 28% 100%, 18% 79%, 0 78%, 0 0)`
                      );
                      updateDownMessage(".second-display .extra-text");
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
                      updateDownMessage(".second-display .extra-text");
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
                      updateUpMessage(".second-display .extra-text");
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
                      updateUpMessage(".second-display .extra-text");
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
                      updateRectangle(".second-display .extra-text");
                    }}
                    className="w-[45px] h-[35px] bg-[#F1A462]"
                    style={{
                      clipPath: `polygon(0% 0%, 100% 0%, 100% 75%, 100% 100%, 77% 100%, 50% 100%, 0 100%)`,
                    }}
                  ></div>

                  <div
                    onClick={(e) => {
                      setclippathextratwo(`star`);
                      updateStar(".second-display .extra-text");
                    }}
                    className="cursor-pointer"
                  >
                    <svg
                      width="50px"
                      height="55px"
                      viewBox="0 0 97 101"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <g clip-path="url(#clip0_2011_14)">
                        <circle
                          cx="48.8943"
                          cy="50.3063"
                          r="31"
                          fill="#F1A462"
                        />
                        <path
                          d="M0.204904 50.4243L21.6809 37.4038L22.2189 62.5128L0.204904 50.4243Z"
                          fill="#F1A462"
                        />
                        <path
                          d="M96.4709 47.801L75.0676 60.9406L74.39 35.835L96.4709 47.801Z"
                          fill="#F1A462"
                        />
                        <path
                          d="M47.3943 1.3063L59.9516 23.0563H34.8369L47.3943 1.3063Z"
                          fill="#F1A462"
                        />
                        <path
                          d="M50.5552 98.3864L37.8771 76.7065L62.9915 76.567L50.5552 98.3864Z"
                          fill="#F1A462"
                        />
                        <path
                          d="M14.991 16.4429L39.2375 22.9893L21.4448 40.7142L14.991 16.4429Z"
                          fill="#F1A462"
                        />
                        <path
                          d="M84.6906 83.0278L60.4081 76.6162L78.102 58.7927L84.6906 83.0278Z"
                          fill="#F1A462"
                        />
                        <path
                          d="M82.8843 15.7958L75.8199 39.8965L58.4802 21.7282L82.8843 15.7958Z"
                          fill="#F1A462"
                        />
                        <path
                          d="M13.9634 84.8783L20.8938 60.7387L38.3341 78.8104L13.9634 84.8783Z"
                          fill="#F1A462"
                        />
                      </g>
                      <defs>
                        <clipPath id="clip0_2011_14">
                          <rect width="97" height="101" fill="white" />
                        </clipPath>
                      </defs>
                    </svg>
                  </div>

                  <div
                    onClick={(e) => {
                      setclippathextratwo(`recLast`);

                      updateRecLast(".second-display .extra-text");
                    }}
                    className="cursor-pointer"
                  >
                    <svg
                      width="55"
                      viewBox="0 0 473 342"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M9.5 52.5L41 0L78.5 12.5L116 22.5L178.5 32L240.5 38L309.5 47L399 60.5L459.5 74V105.5L439.5 111L447 158L465.5 161.5L473 166.5V198L447 203.5L414 208.5L372.5 214.5L351.5 218.5L368 221.5L394.5 227.5L414 234.5L425.5 244.5H439.5L459.5 247.5L473 253L471.5 285L425.5 293.5L420 303L411 312L377 300L355 303L334 305L277.5 309.5L218 314L169.5 317.5L129.5 324L96 331.5L59.5 341.5L31.5 291V281.5H37.5L44.5 276.5L59.5 264.5L85 256L67.5 253L59.5 256L54.5 250.5L0 237.5V209.5L31.5 202V195L48.5 188.5L13.5 138.5L23.5 127.5L48.5 110L99.5 95L37.5 77L13.5 61.5L9.5 52.5Z"
                        fill="#F1A462"
                      />
                    </svg>
                  </div>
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

                      if (r == 255 && b == 0 && g == 0 && g == 0 && b == 0) {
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

                      if (r == 255 && b == 0 && g == 0 && g == 0 && b == 0) {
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
                      if (r == 255 && b == 0 && g == 0 && g == 0 && b == 0) {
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

                      if (clippathpricethird == "star") {
                        updateStar(".third-display span", e.target.value);
                      }

                      if (clippathpricethird == "recLast") {
                        updateRecLastDynamic(
                          ".third-display span",
                          e.target.value
                        );
                      }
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
                      updateDownMessage(".third-display span");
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
                      updateDownMessage(".third-display span");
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
                      updateUpMessage(".third-display span");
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
                      updateUpMessage(".third-display span");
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
                      updateRectangle(".third-display span");
                    }}
                    className="w-[45px] h-[35px] bg-[#F1A462]"
                    style={{
                      clipPath: `polygon(0% 0%, 100% 0%, 100% 75%, 100% 100%, 77% 100%, 50% 100%, 0 100%)`,
                    }}
                  ></div>
                  <div
                    onClick={(e) => {
                      setclippathpricethird(`star`);
                      updateStar(".third-display span");
                    }}
                    className="cursor-pointer"
                  >
                    <svg
                      width="50px"
                      height="55px"
                      viewBox="0 0 97 101"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <g clip-path="url(#clip0_2011_14)">
                        <circle
                          cx="48.8943"
                          cy="50.3063"
                          r="31"
                          fill="#F1A462"
                        />
                        <path
                          d="M0.204904 50.4243L21.6809 37.4038L22.2189 62.5128L0.204904 50.4243Z"
                          fill="#F1A462"
                        />
                        <path
                          d="M96.4709 47.801L75.0676 60.9406L74.39 35.835L96.4709 47.801Z"
                          fill="#F1A462"
                        />
                        <path
                          d="M47.3943 1.3063L59.9516 23.0563H34.8369L47.3943 1.3063Z"
                          fill="#F1A462"
                        />
                        <path
                          d="M50.5552 98.3864L37.8771 76.7065L62.9915 76.567L50.5552 98.3864Z"
                          fill="#F1A462"
                        />
                        <path
                          d="M14.991 16.4429L39.2375 22.9893L21.4448 40.7142L14.991 16.4429Z"
                          fill="#F1A462"
                        />
                        <path
                          d="M84.6906 83.0278L60.4081 76.6162L78.102 58.7927L84.6906 83.0278Z"
                          fill="#F1A462"
                        />
                        <path
                          d="M82.8843 15.7958L75.8199 39.8965L58.4802 21.7282L82.8843 15.7958Z"
                          fill="#F1A462"
                        />
                        <path
                          d="M13.9634 84.8783L20.8938 60.7387L38.3341 78.8104L13.9634 84.8783Z"
                          fill="#F1A462"
                        />
                      </g>
                      <defs>
                        <clipPath id="clip0_2011_14">
                          <rect width="97" height="101" fill="white" />
                        </clipPath>
                      </defs>
                    </svg>
                  </div>

                  <div
                    onClick={(e) => {
                      setclippathpricethird(`recLast`);
                      updateRecLast(".third-display span");
                    }}
                    className="cursor-pointer"
                  >
                    <svg
                      width="55"
                      viewBox="0 0 473 342"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M9.5 52.5L41 0L78.5 12.5L116 22.5L178.5 32L240.5 38L309.5 47L399 60.5L459.5 74V105.5L439.5 111L447 158L465.5 161.5L473 166.5V198L447 203.5L414 208.5L372.5 214.5L351.5 218.5L368 221.5L394.5 227.5L414 234.5L425.5 244.5H439.5L459.5 247.5L473 253L471.5 285L425.5 293.5L420 303L411 312L377 300L355 303L334 305L277.5 309.5L218 314L169.5 317.5L129.5 324L96 331.5L59.5 341.5L31.5 291V281.5H37.5L44.5 276.5L59.5 264.5L85 256L67.5 253L59.5 256L54.5 250.5L0 237.5V209.5L31.5 202V195L48.5 188.5L13.5 138.5L23.5 127.5L48.5 110L99.5 95L37.5 77L13.5 61.5L9.5 52.5Z"
                        fill="#F1A462"
                      />
                    </svg>
                  </div>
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

                      if (r == 255 && b == 0 && g == 0 && g == 0 && b == 0) {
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
                    get-type-name="extra"
                    placeholder="Extra Text"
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

                      if (clippathextrathird == "star") {
                        updateStar(
                          ".third-display .extra-text",
                          e.target.value
                        );
                      }

                      if (clippathextrathird == "recLast") {
                        updateRecLastDynamic(
                          ".third-display extra-text",
                          e.target.value
                        );
                      }
                    }}
                    className="bg-[transparent] border-[1px] border-[#ddd] text-[#000] h-[50px] w-full rounded-full text-[16px] outline-none px-4 mt-2"
                  />
                </div>

                <div className="flex items-center mt-3 mb-2 gap-3">
                  <div
                    onClick={(e) => {
                      setclippathextrathird(
                        `polygon(50% 0%, 100% 0, 100% 43%, 100% 80%, 41% 80%, 28% 100%, 18% 79%, 0 78%, 0 0)`
                      );
                      updateDownMessage(".third-display .extra-text");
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
                      updateDownMessage(".third-display .extra-text");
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
                      updateUpMessage(".third-display .extra-text");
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
                      updateUpMessage(".third-display .extra-text");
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
                      updateRectangle(".third-display .extra-text");
                    }}
                    className="w-[45px] h-[35px] bg-[#F1A462]"
                    style={{
                      clipPath: `polygon(0% 0%, 100% 0%, 100% 75%, 100% 100%, 77% 100%, 50% 100%, 0 100%)`,
                    }}
                  ></div>

                  <div
                    onClick={(e) => {
                      setclippathextrathird(`star`);
                      updateStar(".third-display .extra-text");
                    }}
                    className="cursor-pointer"
                  >
                    <svg
                      width="50px"
                      height="55px"
                      viewBox="0 0 97 101"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <g clip-path="url(#clip0_2011_14)">
                        <circle
                          cx="48.8943"
                          cy="50.3063"
                          r="31"
                          fill="#F1A462"
                        />
                        <path
                          d="M0.204904 50.4243L21.6809 37.4038L22.2189 62.5128L0.204904 50.4243Z"
                          fill="#F1A462"
                        />
                        <path
                          d="M96.4709 47.801L75.0676 60.9406L74.39 35.835L96.4709 47.801Z"
                          fill="#F1A462"
                        />
                        <path
                          d="M47.3943 1.3063L59.9516 23.0563H34.8369L47.3943 1.3063Z"
                          fill="#F1A462"
                        />
                        <path
                          d="M50.5552 98.3864L37.8771 76.7065L62.9915 76.567L50.5552 98.3864Z"
                          fill="#F1A462"
                        />
                        <path
                          d="M14.991 16.4429L39.2375 22.9893L21.4448 40.7142L14.991 16.4429Z"
                          fill="#F1A462"
                        />
                        <path
                          d="M84.6906 83.0278L60.4081 76.6162L78.102 58.7927L84.6906 83.0278Z"
                          fill="#F1A462"
                        />
                        <path
                          d="M82.8843 15.7958L75.8199 39.8965L58.4802 21.7282L82.8843 15.7958Z"
                          fill="#F1A462"
                        />
                        <path
                          d="M13.9634 84.8783L20.8938 60.7387L38.3341 78.8104L13.9634 84.8783Z"
                          fill="#F1A462"
                        />
                      </g>
                      <defs>
                        <clipPath id="clip0_2011_14">
                          <rect width="97" height="101" fill="white" />
                        </clipPath>
                      </defs>
                    </svg>
                  </div>

                  <div
                    onClick={(e) => {
                      setclippathextrathird(`recLast`);

                      updateRecLast(".third-display .extra-text");
                    }}
                    className="cursor-pointer"
                  >
                    <svg
                      width="55"
                      viewBox="0 0 473 342"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M9.5 52.5L41 0L78.5 12.5L116 22.5L178.5 32L240.5 38L309.5 47L399 60.5L459.5 74V105.5L439.5 111L447 158L465.5 161.5L473 166.5V198L447 203.5L414 208.5L372.5 214.5L351.5 218.5L368 221.5L394.5 227.5L414 234.5L425.5 244.5H439.5L459.5 247.5L473 253L471.5 285L425.5 293.5L420 303L411 312L377 300L355 303L334 305L277.5 309.5L218 314L169.5 317.5L129.5 324L96 331.5L59.5 341.5L31.5 291V281.5H37.5L44.5 276.5L59.5 264.5L85 256L67.5 253L59.5 256L54.5 250.5L0 237.5V209.5L31.5 202V195L48.5 188.5L13.5 138.5L23.5 127.5L48.5 110L99.5 95L37.5 77L13.5 61.5L9.5 52.5Z"
                        fill="#F1A462"
                      />
                    </svg>
                  </div>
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

                      if (r == 255 && b == 0 && g == 0 && g == 0 && b == 0) {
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

                      if (r == 255 && b == 0 && g == 0 && g == 0 && b == 0) {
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
                      if (r == 255 && b == 0 && g == 0 && g == 0 && b == 0) {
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

                      if (clippathpricefourth == "star") {
                        updateStar(".fourth-display span", e.target.value);
                      }

                      if (clippathpricefourth == "recLast") {
                        updateRecLastDynamic(
                          ".fourth-display span",
                          e.target.value
                        );
                      }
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
                      updateDownMessage(".fourth-display span");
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
                      updateDownMessage(".fourth-display span");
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
                      updateUpMessage(".fourth-display span");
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
                      updateUpMessage(".fourth-display span");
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
                      updateRectangle(".fourth-display span");
                    }}
                    className="w-[45px] h-[35px] bg-[#F1A462]"
                    style={{
                      clipPath: `polygon(0% 0%, 100% 0%, 100% 75%, 100% 100%, 77% 100%, 50% 100%, 0 100%)`,
                    }}
                  ></div>
                  <div
                    onClick={(e) => {
                      setclippathpricefourth(`star`);
                      updateStar(".fourth-display span");
                    }}
                    className="cursor-pointer"
                  >
                    <svg
                      width="50px"
                      height="55px"
                      viewBox="0 0 97 101"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <g clip-path="url(#clip0_2011_14)">
                        <circle
                          cx="48.8943"
                          cy="50.3063"
                          r="31"
                          fill="#F1A462"
                        />
                        <path
                          d="M0.204904 50.4243L21.6809 37.4038L22.2189 62.5128L0.204904 50.4243Z"
                          fill="#F1A462"
                        />
                        <path
                          d="M96.4709 47.801L75.0676 60.9406L74.39 35.835L96.4709 47.801Z"
                          fill="#F1A462"
                        />
                        <path
                          d="M47.3943 1.3063L59.9516 23.0563H34.8369L47.3943 1.3063Z"
                          fill="#F1A462"
                        />
                        <path
                          d="M50.5552 98.3864L37.8771 76.7065L62.9915 76.567L50.5552 98.3864Z"
                          fill="#F1A462"
                        />
                        <path
                          d="M14.991 16.4429L39.2375 22.9893L21.4448 40.7142L14.991 16.4429Z"
                          fill="#F1A462"
                        />
                        <path
                          d="M84.6906 83.0278L60.4081 76.6162L78.102 58.7927L84.6906 83.0278Z"
                          fill="#F1A462"
                        />
                        <path
                          d="M82.8843 15.7958L75.8199 39.8965L58.4802 21.7282L82.8843 15.7958Z"
                          fill="#F1A462"
                        />
                        <path
                          d="M13.9634 84.8783L20.8938 60.7387L38.3341 78.8104L13.9634 84.8783Z"
                          fill="#F1A462"
                        />
                      </g>
                      <defs>
                        <clipPath id="clip0_2011_14">
                          <rect width="97" height="101" fill="white" />
                        </clipPath>
                      </defs>
                    </svg>
                  </div>

                  <div
                    onClick={(e) => {
                      setclippathpricefourth(`recLast`);
                      updateRecLast(".fourth-display span");
                    }}
                    className="cursor-pointer"
                  >
                    <svg
                      width="55"
                      viewBox="0 0 473 342"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M9.5 52.5L41 0L78.5 12.5L116 22.5L178.5 32L240.5 38L309.5 47L399 60.5L459.5 74V105.5L439.5 111L447 158L465.5 161.5L473 166.5V198L447 203.5L414 208.5L372.5 214.5L351.5 218.5L368 221.5L394.5 227.5L414 234.5L425.5 244.5H439.5L459.5 247.5L473 253L471.5 285L425.5 293.5L420 303L411 312L377 300L355 303L334 305L277.5 309.5L218 314L169.5 317.5L129.5 324L96 331.5L59.5 341.5L31.5 291V281.5H37.5L44.5 276.5L59.5 264.5L85 256L67.5 253L59.5 256L54.5 250.5L0 237.5V209.5L31.5 202V195L48.5 188.5L13.5 138.5L23.5 127.5L48.5 110L99.5 95L37.5 77L13.5 61.5L9.5 52.5Z"
                        fill="#F1A462"
                      />
                    </svg>
                  </div>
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

                      if (r == 255 && b == 0 && g == 0 && g == 0 && b == 0) {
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
                    get-type-name="extra"
                    placeholder="Extra Text"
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

                      if (clippathextrafourth == "star") {
                        updateStar(
                          ".fourth-display .extra-text",
                          e.target.value
                        );
                      }

                      if (clippathextrafourth == "recLast") {
                        updateRecLastDynamic(
                          ".fourth-display extra-text",
                          e.target.value
                        );
                      }
                    }}
                    className="bg-[transparent] border-[1px] border-[#ddd] text-[#000] h-[50px] w-full rounded-full text-[16px] outline-none px-4 mt-2"
                  />
                </div>

                <div className="flex items-center mt-3 mb-2 gap-3">
                  <div
                    onClick={(e) => {
                      setclippathextrafourth(
                        `polygon(50% 0%, 100% 0, 100% 43%, 100% 80%, 41% 80%, 28% 100%, 18% 79%, 0 78%, 0 0)`
                      );
                      updateDownMessage(".fourth-display .extra-text");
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
                      updateDownMessage(".fourth-display .extra-text");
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
                      updateUpMessage(".fourth-display .extra-text");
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
                      updateUpMessage(".fourth-display .extra-text");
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
                      updateRectangle(".fourth-display .extra-text");
                    }}
                    className="w-[45px] h-[35px] bg-[#F1A462]"
                    style={{
                      clipPath: `polygon(0% 0%, 100% 0%, 100% 75%, 100% 100%, 77% 100%, 50% 100%, 0 100%)`,
                    }}
                  ></div>

                  <div
                    onClick={(e) => {
                      setclippathextrafourth(`star`);
                      updateStar(".fourth-display .extra-text");
                    }}
                    className="cursor-pointer"
                  >
                    <svg
                      width="50px"
                      height="55px"
                      viewBox="0 0 97 101"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <g clip-path="url(#clip0_2011_14)">
                        <circle
                          cx="48.8943"
                          cy="50.3063"
                          r="31"
                          fill="#F1A462"
                        />
                        <path
                          d="M0.204904 50.4243L21.6809 37.4038L22.2189 62.5128L0.204904 50.4243Z"
                          fill="#F1A462"
                        />
                        <path
                          d="M96.4709 47.801L75.0676 60.9406L74.39 35.835L96.4709 47.801Z"
                          fill="#F1A462"
                        />
                        <path
                          d="M47.3943 1.3063L59.9516 23.0563H34.8369L47.3943 1.3063Z"
                          fill="#F1A462"
                        />
                        <path
                          d="M50.5552 98.3864L37.8771 76.7065L62.9915 76.567L50.5552 98.3864Z"
                          fill="#F1A462"
                        />
                        <path
                          d="M14.991 16.4429L39.2375 22.9893L21.4448 40.7142L14.991 16.4429Z"
                          fill="#F1A462"
                        />
                        <path
                          d="M84.6906 83.0278L60.4081 76.6162L78.102 58.7927L84.6906 83.0278Z"
                          fill="#F1A462"
                        />
                        <path
                          d="M82.8843 15.7958L75.8199 39.8965L58.4802 21.7282L82.8843 15.7958Z"
                          fill="#F1A462"
                        />
                        <path
                          d="M13.9634 84.8783L20.8938 60.7387L38.3341 78.8104L13.9634 84.8783Z"
                          fill="#F1A462"
                        />
                      </g>
                      <defs>
                        <clipPath id="clip0_2011_14">
                          <rect width="97" height="101" fill="white" />
                        </clipPath>
                      </defs>
                    </svg>
                  </div>

                  <div
                    onClick={(e) => {
                      setclippathextrafourth(`recLast`);
                      updateRecLast(".fourth-display .extra-text");
                    }}
                    className="cursor-pointer"
                  >
                    <svg
                      width="55"
                      viewBox="0 0 473 342"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M9.5 52.5L41 0L78.5 12.5L116 22.5L178.5 32L240.5 38L309.5 47L399 60.5L459.5 74V105.5L439.5 111L447 158L465.5 161.5L473 166.5V198L447 203.5L414 208.5L372.5 214.5L351.5 218.5L368 221.5L394.5 227.5L414 234.5L425.5 244.5H439.5L459.5 247.5L473 253L471.5 285L425.5 293.5L420 303L411 312L377 300L355 303L334 305L277.5 309.5L218 314L169.5 317.5L129.5 324L96 331.5L59.5 341.5L31.5 291V281.5H37.5L44.5 276.5L59.5 264.5L85 256L67.5 253L59.5 256L54.5 250.5L0 237.5V209.5L31.5 202V195L48.5 188.5L13.5 138.5L23.5 127.5L48.5 110L99.5 95L37.5 77L13.5 61.5L9.5 52.5Z"
                        fill="#F1A462"
                      />
                    </svg>
                  </div>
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

                      if (r == 255 && b == 0 && g == 0 && g == 0 && b == 0) {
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

                      if (r == 255 && b == 0 && g == 0 && g == 0 && b == 0) {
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
                      if (r == 255 && b == 0 && g == 0 && g == 0 && b == 0) {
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

                      if (clippathpricefive == "star") {
                        updateStar(".fifth-display span", e.target.value);
                      }

                      if (clippathpricefive == "recLast") {
                        updateRecLastDynamic(
                          ".fifth-display span",
                          e.target.value
                        );
                      }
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
                      updateDownMessage(".fifth-display span");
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
                      updateDownMessage(".fifth-display span");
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
                      updateUpMessage(".fifth-display span");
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
                      updateUpMessage(".fifth-display span");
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
                      updateRectangle(".fifth-display span");
                    }}
                    className="w-[45px] h-[35px] bg-[#F1A462]"
                    style={{
                      clipPath: `polygon(0% 0%, 100% 0%, 100% 75%, 100% 100%, 77% 100%, 50% 100%, 0 100%)`,
                    }}
                  ></div>
                  <div
                    onClick={(e) => {
                      setclippathpricefive(`star`);
                      updateStar(".fifth-display span");
                    }}
                    className="cursor-pointer"
                  >
                    <svg
                      width="50px"
                      height="55px"
                      viewBox="0 0 97 101"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <g clip-path="url(#clip0_2011_14)">
                        <circle
                          cx="48.8943"
                          cy="50.3063"
                          r="31"
                          fill="#F1A462"
                        />
                        <path
                          d="M0.204904 50.4243L21.6809 37.4038L22.2189 62.5128L0.204904 50.4243Z"
                          fill="#F1A462"
                        />
                        <path
                          d="M96.4709 47.801L75.0676 60.9406L74.39 35.835L96.4709 47.801Z"
                          fill="#F1A462"
                        />
                        <path
                          d="M47.3943 1.3063L59.9516 23.0563H34.8369L47.3943 1.3063Z"
                          fill="#F1A462"
                        />
                        <path
                          d="M50.5552 98.3864L37.8771 76.7065L62.9915 76.567L50.5552 98.3864Z"
                          fill="#F1A462"
                        />
                        <path
                          d="M14.991 16.4429L39.2375 22.9893L21.4448 40.7142L14.991 16.4429Z"
                          fill="#F1A462"
                        />
                        <path
                          d="M84.6906 83.0278L60.4081 76.6162L78.102 58.7927L84.6906 83.0278Z"
                          fill="#F1A462"
                        />
                        <path
                          d="M82.8843 15.7958L75.8199 39.8965L58.4802 21.7282L82.8843 15.7958Z"
                          fill="#F1A462"
                        />
                        <path
                          d="M13.9634 84.8783L20.8938 60.7387L38.3341 78.8104L13.9634 84.8783Z"
                          fill="#F1A462"
                        />
                      </g>
                      <defs>
                        <clipPath id="clip0_2011_14">
                          <rect width="97" height="101" fill="white" />
                        </clipPath>
                      </defs>
                    </svg>
                  </div>

                  <div
                    onClick={(e) => {
                      setclippathpricefive(`recLast`);
                      updateRecLast(".fifth-display span");
                    }}
                    className="cursor-pointer"
                  >
                    <svg
                      width="55"
                      viewBox="0 0 473 342"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M9.5 52.5L41 0L78.5 12.5L116 22.5L178.5 32L240.5 38L309.5 47L399 60.5L459.5 74V105.5L439.5 111L447 158L465.5 161.5L473 166.5V198L447 203.5L414 208.5L372.5 214.5L351.5 218.5L368 221.5L394.5 227.5L414 234.5L425.5 244.5H439.5L459.5 247.5L473 253L471.5 285L425.5 293.5L420 303L411 312L377 300L355 303L334 305L277.5 309.5L218 314L169.5 317.5L129.5 324L96 331.5L59.5 341.5L31.5 291V281.5H37.5L44.5 276.5L59.5 264.5L85 256L67.5 253L59.5 256L54.5 250.5L0 237.5V209.5L31.5 202V195L48.5 188.5L13.5 138.5L23.5 127.5L48.5 110L99.5 95L37.5 77L13.5 61.5L9.5 52.5Z"
                        fill="#F1A462"
                      />
                    </svg>
                  </div>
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

                      if (r == 255 && b == 0 && g == 0 && g == 0 && b == 0) {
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
                    get-type-name="extra"
                    placeholder="Extra Text"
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

                      if (clippathextrafive == "star") {
                        updateStar(
                          ".fifth-display .extra-text",
                          e.target.value
                        );
                      }

                      if (clippathextrafive == "recLast") {
                        updateRecLastDynamic(
                          ".fifth-display extra-text",
                          e.target.value
                        );
                      }
                    }}
                    className="bg-[transparent] border-[1px] border-[#ddd] text-[#000] h-[50px] w-full rounded-full text-[16px] outline-none px-4 mt-2"
                  />
                </div>

                <div className="flex items-center mt-3 mb-2 gap-3">
                  <div
                    onClick={(e) => {
                      setclippathextrafive(
                        `polygon(50% 0%, 100% 0, 100% 43%, 100% 80%, 41% 80%, 28% 100%, 18% 79%, 0 78%, 0 0)`
                      );
                      updateDownMessage(".fifth-display .extra-text");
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
                      updateDownMessage(".fifth-display .extra-text");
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
                      updateUpMessage(".fifth-display .extra-text");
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
                      updateUpMessage(".fifth-display .extra-text");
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
                      updateRectangle(".fifth-display .extra-text");
                    }}
                    className="w-[45px] h-[35px] bg-[#F1A462]"
                    style={{
                      clipPath: `polygon(0% 0%, 100% 0%, 100% 75%, 100% 100%, 77% 100%, 50% 100%, 0 100%)`,
                    }}
                  ></div>

                  <div
                    onClick={(e) => {
                      setclippathextrafive(`star`);
                      updateStar(".fifth-display .extra-text");
                    }}
                    className="cursor-pointer"
                  >
                    <svg
                      width="50px"
                      height="55px"
                      viewBox="0 0 97 101"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <g clip-path="url(#clip0_2011_14)">
                        <circle
                          cx="48.8943"
                          cy="50.3063"
                          r="31"
                          fill="#F1A462"
                        />
                        <path
                          d="M0.204904 50.4243L21.6809 37.4038L22.2189 62.5128L0.204904 50.4243Z"
                          fill="#F1A462"
                        />
                        <path
                          d="M96.4709 47.801L75.0676 60.9406L74.39 35.835L96.4709 47.801Z"
                          fill="#F1A462"
                        />
                        <path
                          d="M47.3943 1.3063L59.9516 23.0563H34.8369L47.3943 1.3063Z"
                          fill="#F1A462"
                        />
                        <path
                          d="M50.5552 98.3864L37.8771 76.7065L62.9915 76.567L50.5552 98.3864Z"
                          fill="#F1A462"
                        />
                        <path
                          d="M14.991 16.4429L39.2375 22.9893L21.4448 40.7142L14.991 16.4429Z"
                          fill="#F1A462"
                        />
                        <path
                          d="M84.6906 83.0278L60.4081 76.6162L78.102 58.7927L84.6906 83.0278Z"
                          fill="#F1A462"
                        />
                        <path
                          d="M82.8843 15.7958L75.8199 39.8965L58.4802 21.7282L82.8843 15.7958Z"
                          fill="#F1A462"
                        />
                        <path
                          d="M13.9634 84.8783L20.8938 60.7387L38.3341 78.8104L13.9634 84.8783Z"
                          fill="#F1A462"
                        />
                      </g>
                      <defs>
                        <clipPath id="clip0_2011_14">
                          <rect width="97" height="101" fill="white" />
                        </clipPath>
                      </defs>
                    </svg>
                  </div>

                  <div
                    onClick={(e) => {
                      setclippathextrafive(`recLast`);

                      updateRecLast(".fifth-display .extra-text");
                    }}
                    className="cursor-pointer"
                  >
                    <svg
                      width="55"
                      viewBox="0 0 473 342"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M9.5 52.5L41 0L78.5 12.5L116 22.5L178.5 32L240.5 38L309.5 47L399 60.5L459.5 74V105.5L439.5 111L447 158L465.5 161.5L473 166.5V198L447 203.5L414 208.5L372.5 214.5L351.5 218.5L368 221.5L394.5 227.5L414 234.5L425.5 244.5H439.5L459.5 247.5L473 253L471.5 285L425.5 293.5L420 303L411 312L377 300L355 303L334 305L277.5 309.5L218 314L169.5 317.5L129.5 324L96 331.5L59.5 341.5L31.5 291V281.5H37.5L44.5 276.5L59.5 264.5L85 256L67.5 253L59.5 256L54.5 250.5L0 237.5V209.5L31.5 202V195L48.5 188.5L13.5 138.5L23.5 127.5L48.5 110L99.5 95L37.5 77L13.5 61.5L9.5 52.5Z"
                        fill="#F1A462"
                      />
                    </svg>
                  </div>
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

                      if (r == 255 && b == 0 && g == 0 && g == 0 && b == 0) {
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

            <div className="six input-wrapper">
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

                      if (r == 255 && b == 0 && g == 0 && g == 0 && b == 0) {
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
                      if (r == 255 && b == 0 && g == 0 && g == 0 && b == 0) {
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

                      if (clippathpricesix == "star") {
                        updateStar(".six-display span", e.target.value);
                      }

                      if (clippathpricesix == "recLast") {
                        updateRecLastDynamic(
                          ".six-display span",
                          e.target.value
                        );
                      }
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
                      updateDownMessage(".six-display span");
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
                      updateDownMessage(".six-display span");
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
                      updateUpMessage(".six-display span");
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
                      updateUpMessage(".six-display span");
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
                      updateRectangle(".six-display span");
                    }}
                    className="w-[45px] h-[35px] bg-[#F1A462]"
                    style={{
                      clipPath: `polygon(0% 0%, 100% 0%, 100% 75%, 100% 100%, 77% 100%, 50% 100%, 0 100%)`,
                    }}
                  ></div>
                  <div
                    onClick={(e) => {
                      setclippathpricesixth(`star`);
                      updateStar(".six-display span");
                    }}
                    className="cursor-pointer"
                  >
                    <svg
                      width="50px"
                      height="55px"
                      viewBox="0 0 97 101"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <g clip-path="url(#clip0_2011_14)">
                        <circle
                          cx="48.8943"
                          cy="50.3063"
                          r="31"
                          fill="#F1A462"
                        />
                        <path
                          d="M0.204904 50.4243L21.6809 37.4038L22.2189 62.5128L0.204904 50.4243Z"
                          fill="#F1A462"
                        />
                        <path
                          d="M96.4709 47.801L75.0676 60.9406L74.39 35.835L96.4709 47.801Z"
                          fill="#F1A462"
                        />
                        <path
                          d="M47.3943 1.3063L59.9516 23.0563H34.8369L47.3943 1.3063Z"
                          fill="#F1A462"
                        />
                        <path
                          d="M50.5552 98.3864L37.8771 76.7065L62.9915 76.567L50.5552 98.3864Z"
                          fill="#F1A462"
                        />
                        <path
                          d="M14.991 16.4429L39.2375 22.9893L21.4448 40.7142L14.991 16.4429Z"
                          fill="#F1A462"
                        />
                        <path
                          d="M84.6906 83.0278L60.4081 76.6162L78.102 58.7927L84.6906 83.0278Z"
                          fill="#F1A462"
                        />
                        <path
                          d="M82.8843 15.7958L75.8199 39.8965L58.4802 21.7282L82.8843 15.7958Z"
                          fill="#F1A462"
                        />
                        <path
                          d="M13.9634 84.8783L20.8938 60.7387L38.3341 78.8104L13.9634 84.8783Z"
                          fill="#F1A462"
                        />
                      </g>
                      <defs>
                        <clipPath id="clip0_2011_14">
                          <rect width="97" height="101" fill="white" />
                        </clipPath>
                      </defs>
                    </svg>
                  </div>

                  <div
                    onClick={(e) => {
                      setclippathpricesixth(`recLast`);
                      updateRecLast(".six-display span");
                    }}
                    className="cursor-pointer"
                  >
                    <svg
                      width="55"
                      viewBox="0 0 473 342"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M9.5 52.5L41 0L78.5 12.5L116 22.5L178.5 32L240.5 38L309.5 47L399 60.5L459.5 74V105.5L439.5 111L447 158L465.5 161.5L473 166.5V198L447 203.5L414 208.5L372.5 214.5L351.5 218.5L368 221.5L394.5 227.5L414 234.5L425.5 244.5H439.5L459.5 247.5L473 253L471.5 285L425.5 293.5L420 303L411 312L377 300L355 303L334 305L277.5 309.5L218 314L169.5 317.5L129.5 324L96 331.5L59.5 341.5L31.5 291V281.5H37.5L44.5 276.5L59.5 264.5L85 256L67.5 253L59.5 256L54.5 250.5L0 237.5V209.5L31.5 202V195L48.5 188.5L13.5 138.5L23.5 127.5L48.5 110L99.5 95L37.5 77L13.5 61.5L9.5 52.5Z"
                        fill="#F1A462"
                      />
                    </svg>
                  </div>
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

                      if (r == 255 && b == 0 && g == 0 && g == 0 && b == 0) {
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
                    get-type-name="extra"
                    placeholder="Extra Text"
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

                      if (clippathextrasix == "star") {
                        updateStar(".six-display .extra-text", e.target.value);
                      }

                      if (clippathextrasix == "recLast") {
                        updateRecLastDynamic(
                          ".six-display extra-text",
                          e.target.value
                        );
                      }
                    }}
                    className="bg-[transparent] border-[1px] border-[#ddd] text-[#000] h-[50px] w-full rounded-full text-[16px] outline-none px-4 mt-2"
                  />
                </div>

                <div className="flex items-center mt-3 mb-2 gap-3">
                  <div
                    onClick={(e) => {
                      setclippathextrasixth(
                        `polygon(50% 0%, 100% 0, 100% 43%, 100% 80%, 41% 80%, 28% 100%, 18% 79%, 0 78%, 0 0)`
                      );
                      updateDownMessage(".six-display .extra-text");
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
                      updateDownMessage(".six-display .extra-text");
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
                      updateUpMessage(".six-display .extra-text");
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
                      updateUpMessage(".six-display .extra-text");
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
                      updateRectangle(".six-display .extra-text");
                    }}
                    className="w-[45px] h-[35px] bg-[#F1A462]"
                    style={{
                      clipPath: `polygon(0% 0%, 100% 0%, 100% 75%, 100% 100%, 77% 100%, 50% 100%, 0 100%)`,
                    }}
                  ></div>

                  <div
                    onClick={(e) => {
                      setclippathextrasixth(`star`);
                      updateStar(".six-display .extra-text");
                    }}
                    className="cursor-pointer"
                  >
                    <svg
                      width="50px"
                      height="55px"
                      viewBox="0 0 97 101"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <g clip-path="url(#clip0_2011_14)">
                        <circle
                          cx="48.8943"
                          cy="50.3063"
                          r="31"
                          fill="#F1A462"
                        />
                        <path
                          d="M0.204904 50.4243L21.6809 37.4038L22.2189 62.5128L0.204904 50.4243Z"
                          fill="#F1A462"
                        />
                        <path
                          d="M96.4709 47.801L75.0676 60.9406L74.39 35.835L96.4709 47.801Z"
                          fill="#F1A462"
                        />
                        <path
                          d="M47.3943 1.3063L59.9516 23.0563H34.8369L47.3943 1.3063Z"
                          fill="#F1A462"
                        />
                        <path
                          d="M50.5552 98.3864L37.8771 76.7065L62.9915 76.567L50.5552 98.3864Z"
                          fill="#F1A462"
                        />
                        <path
                          d="M14.991 16.4429L39.2375 22.9893L21.4448 40.7142L14.991 16.4429Z"
                          fill="#F1A462"
                        />
                        <path
                          d="M84.6906 83.0278L60.4081 76.6162L78.102 58.7927L84.6906 83.0278Z"
                          fill="#F1A462"
                        />
                        <path
                          d="M82.8843 15.7958L75.8199 39.8965L58.4802 21.7282L82.8843 15.7958Z"
                          fill="#F1A462"
                        />
                        <path
                          d="M13.9634 84.8783L20.8938 60.7387L38.3341 78.8104L13.9634 84.8783Z"
                          fill="#F1A462"
                        />
                      </g>
                      <defs>
                        <clipPath id="clip0_2011_14">
                          <rect width="97" height="101" fill="white" />
                        </clipPath>
                      </defs>
                    </svg>
                  </div>

                  <div
                    onClick={(e) => {
                      setclippathextrasixth(`recLast`);

                      updateRecLast(".six-display .extra-text");
                    }}
                    className="cursor-pointer"
                  >
                    <svg
                      width="55"
                      viewBox="0 0 473 342"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M9.5 52.5L41 0L78.5 12.5L116 22.5L178.5 32L240.5 38L309.5 47L399 60.5L459.5 74V105.5L439.5 111L447 158L465.5 161.5L473 166.5V198L447 203.5L414 208.5L372.5 214.5L351.5 218.5L368 221.5L394.5 227.5L414 234.5L425.5 244.5H439.5L459.5 247.5L473 253L471.5 285L425.5 293.5L420 303L411 312L377 300L355 303L334 305L277.5 309.5L218 314L169.5 317.5L129.5 324L96 331.5L59.5 341.5L31.5 291V281.5H37.5L44.5 276.5L59.5 264.5L85 256L67.5 253L59.5 256L54.5 250.5L0 237.5V209.5L31.5 202V195L48.5 188.5L13.5 138.5L23.5 127.5L48.5 110L99.5 95L37.5 77L13.5 61.5L9.5 52.5Z"
                        fill="#F1A462"
                      />
                    </svg>
                  </div>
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

                      if (r == 255 && b == 0 && g == 0 && g == 0 && b == 0) {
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

                      if (r == 255 && b == 0 && g == 0 && g == 0 && b == 0) {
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
      <div className="bg-[#F3F3F3] bg-cover-area-print  h-[100vh] overflow-auto  no-scrollbar">
        <div
          ref={targetRef}
          id="content-id"
          style={{ backgroundColor: AdPageColor }}
          className="mx-auto w-[793.7007874px] h-[1122.519685px] box-shadow-ad flex flex-col"
        >
          <img src={header} alt="" />
          <div className="ad-img-area ad-img-area-temp-2  flex-1">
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
                      clipPath:
                        clippathpriceone != "star"
                          ? clippathpriceone != "recLast"
                            ? clippathpriceone
                            : "url(#rec-clippath)"
                          : "url(#my-clip-path)",
                      fontSize:
                        pricesizeone == "" ? "30px" : `${pricesizeone}px`,
                    }}
                    className={`absolute   top-5 right-0 px-3 py-3 rounded-tr-none rounded-br-none  text-[#fff]  ${
                      clippathpriceone == "star" && "star"
                    } ${
                      clippathpriceone == "recLast" && "recLast"
                    } font-bold text-[30px] rounded-lg cursor-grab`}
                  >
                    <p className="z-20 relative">200$</p>
                  </span>
                </Draggable>

                <Draggable>
                  <div
                    style={{
                      background: extraBGone,
                      clipPath:
                        clippathextraone != "star"
                          ? clippathextraone != "recLast"
                            ? clippathextraone
                            : "url(#rec-clippath)"
                          : "url(#my-clip-path)",
                      fontSize:
                        extrasizeone == "" ? "30px" : `${extrasizeone}px`,
                    }}
                    className={`absolute  top-5 left-0 px-3 py-3  text-[#fff] font-bold text-[25px] rounded-lg  extra-text ${
                      clippathextraone == "star" && "star"
                    }  ${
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
              <div className="h-[297px] col-span-2 second-display relative">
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
                      clipPath:
                        clippathpricetwo != "star"
                          ? clippathpricetwo != "recLast"
                            ? clippathpricetwo
                            : "url(#rec-clippath)"
                          : "url(#my-clip-path)",
                      fontSize:
                        pricesizetwo == "" ? "30px" : `${pricesizetwo}px`,
                    }}
                    className={`absolute   top-5 right-0 px-3 py-3 rounded-tr-none rounded-br-none  text-[#fff]  ${
                      clippathpricetwo == "star" && "star"
                    } ${
                      clippathpricetwo == "recLast" && "recLast"
                    } font-bold text-[30px] rounded-lg cursor-grab`}
                  >
                    <p className="z-20 relative">200$</p>
                  </span>
                </Draggable>

                <Draggable>
                  <div
                    style={{
                      background: extraBGtwo,
                      clipPath:
                        clippathextratwo != "star"
                          ? clippathextratwo != "recLast"
                            ? clippathextratwo
                            : "url(#rec-clippath)"
                          : "url(#my-clip-path)",
                      fontSize:
                        extrasizetwo == "" ? "30px" : `${extrasizetwo}px`,
                    }}
                    className={`absolute  top-5 left-0 px-3 py-3  text-[#fff] font-bold text-[25px] rounded-lg  extra-text ${
                      clippathextratwo == "star" && "star"
                    }  ${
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
              <div className="h-[297px] col-span-2 third-display relative">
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
                      clipPath:
                        clippathpricethird != "star"
                          ? clippathpricethird != "recLast"
                            ? clippathpricethird
                            : "url(#rec-clippath)"
                          : "url(#my-clip-path)",
                      fontSize:
                        pricesizethird == "" ? "30px" : `${pricesizethird}px`,
                    }}
                    className={`absolute   top-5 right-0 px-3 py-3 rounded-tr-none rounded-br-none  text-[#fff]  ${
                      clippathpricethird == "star" && "star"
                    } ${
                      clippathpricethird == "recLast" && "recLast"
                    } font-bold text-[30px] rounded-lg cursor-grab`}
                  >
                    <p className="z-20 relative">200$</p>
                  </span>
                </Draggable>

                <Draggable>
                  <div
                    style={{
                      background: extraBGthird,
                      clipPath:
                        clippathextrathird != "star"
                          ? clippathextrathird != "recLast"
                            ? clippathextrathird
                            : "url(#rec-clippath)"
                          : "url(#my-clip-path)",
                      fontSize:
                        extrasizethird == "" ? "30px" : `${extrasizethird}px`,
                    }}
                    className={`absolute  top-5 left-0 px-3 py-3  text-[#fff] font-bold text-[25px] rounded-lg  extra-text ${
                      clippathextrathird == "star" && "star"
                    }  ${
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

              <div className="flex fourth-display col-span-3 flex-col gap-1">
                <div className="h-[297px] relative">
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
                        clipPath:
                          clippathpricefourth != "star"
                            ? clippathpricefourth != "recLast"
                              ? clippathpricefourth
                              : "url(#rec-clippath)"
                            : "url(#my-clip-path)",
                        fontSize:
                          pricesizefourth == ""
                            ? "30px"
                            : `${pricesizefourth}px`,
                      }}
                      className={`absolute   top-5 right-0 px-3 py-3 rounded-tr-none rounded-br-none  text-[#fff]  ${
                        clippathpricefourth == "star" && "star"
                      } ${
                        clippathpricefourth == "recLast" && "recLast"
                      } font-bold text-[30px] rounded-lg cursor-grab`}
                    >
                      <p className="z-20 relative">200$</p>
                    </span>
                  </Draggable>

                  <Draggable>
                    <div
                      style={{
                        background: extraBGfourth,
                        clipPath:
                          clippathextrafourth != "star"
                            ? clippathextrafourth != "recLast"
                              ? clippathextrafourth
                              : "url(#rec-clippath)"
                            : "url(#my-clip-path)",
                        fontSize:
                          extrasizefourth == ""
                            ? "30px"
                            : `${extrasizefourth}px`,
                      }}
                      className={`absolute  top-5 left-0 px-3 py-3  text-[#fff] font-bold text-[25px] rounded-lg  extra-text ${
                        clippathextrafourth == "star" && "star"
                      }  ${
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
                      clipPath:
                        clippathpricefive != "star"
                          ? clippathpricefive != "recLast"
                            ? clippathpricefive
                            : "url(#rec-clippath)"
                          : "url(#my-clip-path)",
                      fontSize:
                        pricesizefive == "" ? "30px" : `${pricesizefive}px`,
                    }}
                    className={`absolute   top-5 right-0 px-3 py-3 rounded-tr-none rounded-br-none  text-[#fff]  ${
                      clippathpricefive == "star" && "star"
                    } ${
                      clippathpricefive == "recLast" && "recLast"
                    } font-bold text-[30px] rounded-lg cursor-grab`}
                  >
                    <p className="z-20 relative">200$</p>
                  </span>
                </Draggable>
                <Draggable>
                  <div
                    style={{
                      background: extraBGfive,
                      clipPath:
                        clippathextrafive != "star"
                          ? clippathextrafive != "recLast"
                            ? clippathextrafive
                            : "url(#rec-clippath)"
                          : "url(#my-clip-path)",
                      fontSize:
                        extrasizefive == "" ? "30px" : `${extrasizefive}px`,
                    }}
                    className={`absolute  top-5 left-0 px-3 py-3  text-[#fff] font-bold text-[25px] rounded-lg  extra-text ${
                      clippathextrafive == "star" && "star"
                    }  ${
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
              <div className="h-[297px] col-span-6 six-display relative">
                <img
                  src={product}
                  alt=""
                  className="w-full h-[297px] object-cover"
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
                      clipPath:
                        clippathpricesix != "star"
                          ? clippathpricesix != "recLast"
                            ? clippathpricesix
                            : "url(#rec-clippath)"
                          : "url(#my-clip-path)",
                      fontSize:
                        pricesizesixth == "" ? "30px" : `${pricesizesixth}px`,
                    }}
                    className={`absolute   top-5 right-0 px-3 py-3 rounded-tr-none rounded-br-none  text-[#fff]  ${
                      clippathpricesix == "star" && "star"
                    } ${
                      clippathpricesix == "recLast" && "recLast"
                    } font-bold text-[30px] rounded-lg cursor-grab`}
                  >
                    <p className="z-20 relative">200$</p>
                  </span>
                </Draggable>
                <Draggable>
                  <div
                    style={{
                      background: extraBGsix,
                      clipPath:
                        clippathextrasix != "star"
                          ? clippathextrasix != "recLast"
                            ? clippathextrasix
                            : "url(#rec-clippath)"
                          : "url(#my-clip-path)",
                      fontSize:
                        extrasizesixth == "" ? "30px" : `${extrasizesixth}px`,
                    }}
                    className={`absolute  top-5 left-0 px-3 py-3  text-[#fff] font-bold text-[25px] rounded-lg  extra-text ${
                      clippathextrasix == "star" && "star"
                    }  ${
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
          <h1 className="w-full py-2 footer-content font-bold bg-[#D83339] text-[#fff] text-center">
            This is the footer text
          </h1>
        </div>
      </div>
    </div>
  );
};
