import React, { useEffect, useState } from "react";
import header from "../assets/img/header.png";
import product from "../assets/img/product.png";
import { temp1Logic } from "../assets/js/temp1";
import Draggable from "react-draggable";
import { Link } from "react-router-dom";
import { useRef } from "react";
import { Tabs } from "../components/Tabs";

export const Temp1 = () => {
  const targetRef = useRef();

  // product name text color
  const [producttextone, setproducttextone] = useState("#fff");
  const [producttexttwo, setproducttexttwo] = useState("#fff");

  // product description text color
  const [productdescriptionone, setproductdescriptionone] = useState("#fff");
  const [productdescriptiontwo, setproductdescriptiontwo] = useState("#fff");

  const [priceBGone, setpriceBGone] = useState("#D83339");
  const [extraBGone, setextraBGone] = useState("#dde459");
  const [priceBGtwo, setpriceBGtwo] = useState("#D83339");
  const [extraBGtwo, setextraBGtwo] = useState("#dde459");
  const [AdPageColor, setAdPageColor] = useState("#fff");

  const [colorcodeproductpriceone, setcolorcodeproductpriceone] = useState("");
  const [colorcodeproductextraone, setcolorcodeproductextraone] = useState("");

  const [colorcodeproductpricetwo, setcolorcodeproductpricetwo] = useState("");
  const [colorcodeproductextratwo, setcolorcodeproductextratwo] = useState("");

  // sizes area

  const [pricesizeone, setpricesizeone] = useState("");
  const [extrasizeone, setextrasizeone] = useState("");

  const [pricesizetwo, setpricesizetwo] = useState("");
  const [extrasizetwo, setextrasizetwo] = useState("");

  const [clippathextraone, setclippathextraone] = useState(
    "polygon(0% 0%, 100% 0%, 100% 75%, 100% 100%, 77% 100%, 50% 100%, 0px 100%)"
  );
  const [clippathextratwo, setclippathextratwo] = useState(
    "polygon(0% 0%, 100% 0%, 100% 75%, 100% 100%, 77% 100%, 50% 100%, 0px 100%)"
  );

  const [clippathpriceone, setclippathpriceone] = useState(
    "polygon(0% 0%, 100% 0%, 100% 75%, 100% 100%, 77% 100%, 50% 100%, 0px 100%)"
  );
  const [clippathpricetwo, setclippathpricetwo] = useState(
    "polygon(0% 0%, 100% 0%, 100% 75%, 100% 100%, 77% 100%, 50% 100%, 0px 100%)"
  );

  useEffect(() => {
    temp1Logic();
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
            <Tabs active={1} />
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
          <div className="ad-img-area grid grid-cols-1 gap-2 flex-1">
            <div className="flex flex-col flex-col-area-print  gap-1">
              <div className="h-[450px] first-display relative">
                <img
                  src={product}
                  alt=""
                  className="w-full h-[450px] object-cover"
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
                      `!pt-2`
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
                      "!pb-2"
                    }
                    ${
                      clippathpriceone ==
                        "polygon(22% 0, 39% 29%, 100% 29%, 100% 100%, 0 100%, 0 29%, 19% 29%)" &&
                      "!pb-2"
                    }
                    
                    `}
                  >
                    200$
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
                    className={`absolute  top-5 left-0 px-3 py-3  text-[#fff] font-bold text-[25px] rounded-lg  extra-text  ${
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
                    } `}
                  >
                    <p>Extra Text</p>
                  </div>
                </Draggable>
              </div>
              <div className="h-[450px] second-display relative">
                <img
                  src={product}
                  alt=""
                  className="w-full h-[450px] object-cover"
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
                      "!pt-2 "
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
                      " !pb-2"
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
                    className={`absolute  top-5 left-0 px-3 py-3  text-[#fff] font-bold text-[25px] rounded-lg  extra-text  ${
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
