export const updateStar = (element, fontsize = null) => {
  const el = document.querySelector(element);
  const totallength = el.textContent.length;

  // Get computed font size (in pixels)
  let fontSize;

  if (fontsize) {
    fontSize = fontsize;
  } else {
    fontSize = parseFloat(getComputedStyle(el).fontSize);
  }

  // Calculate padding based on font size and text length

  let adjustments = {
    x: 0.3,
    y: 0.3,
  };
  const paddingLeftRight = totallength * fontSize * adjustments["x"]; // Adjust the multiplier as needed
  const paddingTopBottom = totallength * fontSize * adjustments["y"]; // Adjust the multiplier as needed

  // Apply the calculated padding
  el.style.paddingLeft = `${paddingLeftRight}px`;
  el.style.paddingRight = `${paddingLeftRight}px`;
  el.style.paddingTop = `${paddingTopBottom}px`;
  el.style.paddingBottom = `${paddingTopBottom}px`;
};
export const updateRectangle = (element) => {
  document.querySelector(element).style.paddingLeft = "0.75rem";
  document.querySelector(element).style.paddingRight = "0.75rem";

  document.querySelector(element).style.paddingTop = "0.75rem";
  document.querySelector(element).style.paddingBottom = "0.75rem";
};

export const updateRecLast = (element, fontsize = null) => {
  let data = document.querySelector(element);
  data.style.paddingTop = `20px`;
  data.style.paddingBottom = `20px`;

  data.style.paddingLeft = `30px`;
  data.style.paddingRight = `35px`;
};

export const updateRecLastDynamic = (element, fontSize = 16) => {
  // Default fontSize to 16px if not provided
  const data = document.querySelector(element);
  if (!data) {
    console.error(`Element ${element} not found.`);
    return;
  }

  // Dynamically calculate padding based on font size
  const paddingTopBottom = "20px"; // Example: 1.25 times the font size
  const paddingLeft = fontSize * 0.54; // Example: 1.5 times the font size
  const paddingRight = fontSize * 0.54; // Example: 1.75 times the font size

  // Apply calculated padding
  data.style.paddingTop = `${paddingTopBottom}px`;
  data.style.paddingBottom = `${paddingTopBottom}px`;
  data.style.paddingLeft = `${paddingLeft}px`;
  data.style.paddingRight = `${paddingRight}px`;

  // Optional: Set font size for the element
  data.style.fontSize = `${fontSize}px`;
};

export const updateUpMessage = (element) => {
  document.querySelector(element).style.paddingLeft = "0.75rem";
  document.querySelector(element).style.paddingRight = "0.75rem";

  document.querySelector(element).style.paddingTop = "40px";
  document.querySelector(element).style.paddingBottom = "0.75rem";
};

export const updateDownMessage = (element) => {
  document.querySelector(element).style.paddingLeft = "0.75rem";
  document.querySelector(element).style.paddingRight = "0.75rem";

  document.querySelector(element).style.paddingTop = "0.75rem";
  document.querySelector(element).style.paddingBottom = "30px";
};

export const temp4Logic = () => {
  document.querySelectorAll(".extra-text").forEach((eachtext) => {
    eachtext.classList.add("hidden");
  });

  let footerInput = document.querySelector(".footer-text");
  let footerContent = document.querySelector(".footer-content");
  let mainContentInputs = document.querySelectorAll(".input-wrapper input");
  let mainContentInputsFile = document.querySelectorAll(
    ".input-wrapper input[type=file]"
  );

  const enterFooterContent = (e) => {
    let value = e.target.value;
    footerContent.textContent = value;
  };

  const editmainContent = (e) => {
    let RelatedContent = e.target.closest(".input-wrapper");

    if (RelatedContent.classList[0] === "first") {
      let getTypeName = e.target.getAttribute("get-type-name");

      if (getTypeName === "name") {
        document.querySelector(".first-display h1").textContent =
          e.target.value;
      } else if (getTypeName === "desc") {
        document.querySelector(".first-display p").textContent = e.target.value;
      } else if (getTypeName === "price") {
        let pricevalue = e.target.value;

        let splitting = pricevalue.split(",");

        if (splitting.length == 1) {
          document.querySelector(".first-display span p").textContent =
            e.target.value;
        } else {
          let splitmore = splitting[1].split(" ");

          if (splitmore.length == 1) {
            document.querySelector(
              ".first-display span"
            ).innerHTML = `${splitting[0]}<sup>${splitting[1]}</sup>`;
          } else {
            document.querySelector(
              ".first-display span"
            ).innerHTML = `${splitting[0]}<sup>${splitmore[0]}</sup> ${splitmore[1]}`;
          }
        }

        if (
          document
            .querySelector(".first-display span")
            .classList.contains("star")
        ) {
          let totallength = document.querySelector(".first-display span p")
            .textContent.length;

          document.querySelector(".first-display span").style.paddingLeft = `${
            totallength * 10
          }px`;
          document.querySelector(".first-display span").style.paddingRight = `${
            totallength * 10
          }px`;

          document.querySelector(".first-display span").style.paddingTop = `${
            totallength * 12
          }px`;
          document.querySelector(
            ".first-display span"
          ).style.paddingBottom = `${totallength * 12}px`;
        }

        if (
          document
            .querySelector(".first-display span")
            .classList.contains("recLast")
        ) {
          let displayp = document.querySelector(".first-display span p");

          displayp.style.paddingTop = `10px`;
          displayp.style.paddingBottom = `10px`;
        }
      } else if (getTypeName === "extra") {
        if (e.target.value.length > 0) {
          document
            .querySelector(".first-display .extra-text")
            .classList.remove("hidden");
        } else {
          document
            .querySelector(".first-display .extra-text")
            .classList.add("hidden");
        }
        document.querySelector(".first-display .extra-text p").textContent =
          e.target.value;

        if (
          document
            .querySelector(".first-display .extra-text")
            .classList.contains("star")
        ) {
          let totallength = document.querySelector(
            ".first-display .extra-text p"
          ).textContent.length;

          document.querySelector(
            ".first-display .extra-text"
          ).style.paddingLeft = `${totallength * 10}px`;
          document.querySelector(
            ".first-display .extra-text"
          ).style.paddingRight = `${totallength * 10}px`;

          document.querySelector(
            ".first-display .extra-text"
          ).style.paddingTop = `${totallength * 12}px`;
          document.querySelector(
            ".first-display .extra-text"
          ).style.paddingBottom = `${totallength * 12}px`;
        }
      } else if (getTypeName === "font") {
        let previousElement = e.target.previousElementSibling;
        let getTypeNameLocal = previousElement.getAttribute("get-type-name");

        if (getTypeNameLocal === "name") {
          document.querySelector(
            ".first-display h1"
          ).style.fontSize = `${e.target.value}px`;
        } else if (getTypeNameLocal === "desc") {
          document.querySelector(
            ".first-display p"
          ).style.fontSize = `${e.target.value}px`;
        }
      }
    }

    if (RelatedContent.classList[0] === "second") {
      let getTypeName = e.target.getAttribute("get-type-name");

      if (getTypeName === "name") {
        document.querySelector(".second-display h1").textContent =
          e.target.value;
      } else if (getTypeName === "desc") {
        document.querySelector(".second-display p").textContent =
          e.target.value;
      } else if (getTypeName === "price") {
        let pricevalue = e.target.value;
        let splitting = pricevalue.split(",");

        if (splitting.length == 1) {
          document.querySelector(".second-display span p").textContent =
            e.target.value;
        } else {
          let splitmore = splitting[1].split(" ");

          if (splitmore.length == 1) {
            document.querySelector(
              ".second-display span"
            ).innerHTML = `${splitting[0]}<sup>${splitting[1]}</sup>`;
          } else {
            document.querySelector(
              ".second-display span"
            ).innerHTML = `${splitting[0]}<sup>${splitmore[0]}</sup> ${splitmore[1]}`;
          }
        }

        if (
          document
            .querySelector(".second-display span")
            .classList.contains("recLast")
        ) {
          let displayp = document.querySelector(".second-display span p");

          displayp.style.paddingTop = `10px`;
          displayp.style.paddingBottom = `10px`;
        }

        if (
          document
            .querySelector(".second-display span")
            .classList.contains("star")
        ) {
          let totallength = document.querySelector(".second-display span")
            .textContent.length;

          document.querySelector(".second-display span").style.paddingLeft = `${
            totallength * 10
          }px`;
          document.querySelector(
            ".second-display span"
          ).style.paddingRight = `${totallength * 10}px`;

          document.querySelector(".second-display span").style.paddingTop = `${
            totallength * 12
          }px`;
          document.querySelector(
            ".second-display span"
          ).style.paddingBottom = `${totallength * 12}px`;
        }
      } else if (getTypeName === "extra") {
        document.querySelector(".second-display .extra-text p").textContent =
          e.target.value;

        if (e.target.value.length > 0) {
          document
            .querySelector(".second-display .extra-text")
            .classList.remove("hidden");
        } else {
          document
            .querySelector(".second-display .extra-text")
            .classList.add("hidden");
        }

        if (
          document
            .querySelector(".second-display .extra-text")
            .classList.contains("star")
        ) {
          let totallength = document.querySelector(
            ".second-display .extra-text p"
          ).textContent.length;

          document.querySelector(
            ".second-display .extra-text"
          ).style.paddingLeft = `${totallength * 10}px`;
          document.querySelector(
            ".second-display .extra-text"
          ).style.paddingRight = `${totallength * 10}px`;

          document.querySelector(
            ".second-display .extra-text"
          ).style.paddingTop = `${totallength * 12}px`;
          document.querySelector(
            ".second-display .extra-text"
          ).style.paddingBottom = `${totallength * 12}px`;
        }
      } else if (getTypeName === "font") {
        let previousElement = e.target.previousElementSibling;
        let getTypeNameLocal = previousElement.getAttribute("get-type-name");

        if (getTypeNameLocal === "name") {
          document.querySelector(
            ".second-display h1"
          ).style.fontSize = `${e.target.value}px`;
        } else if (getTypeNameLocal === "desc") {
          document.querySelector(
            ".second-display p"
          ).style.fontSize = `${e.target.value}px`;
        }
      }
    }

    if (RelatedContent.classList[0] === "third") {
      let getTypeName = e.target.getAttribute("get-type-name");

      if (getTypeName === "name") {
        document.querySelector(".third-display h1").textContent =
          e.target.value;
      } else if (getTypeName === "desc") {
        document.querySelector(".third-display p").textContent = e.target.value;
      } else if (getTypeName === "price") {
        let pricevalue = e.target.value;
        let splitting = pricevalue.split(",");

        if (splitting.length == 1) {
          document.querySelector(".third-display span p").textContent =
            e.target.value;
        } else {
          let splitmore = splitting[1].split(" ");

          if (splitmore.length == 1) {
            document.querySelector(
              ".third-display span"
            ).innerHTML = `${splitting[0]}<sup>${splitting[1]}</sup>`;
          } else {
            document.querySelector(
              ".third-display span"
            ).innerHTML = `${splitting[0]}<sup>${splitmore[0]}</sup> ${splitmore[1]}`;
          }
        }

        if (
          document
            .querySelector(".third-display span")
            .classList.contains("recLast")
        ) {
          let displayp = document.querySelector(".third-display span p");

          displayp.style.paddingTop = `10px`;
          displayp.style.paddingBottom = `10px`;
        }

        if (
          document
            .querySelector(".third-display span")
            .classList.contains("star")
        ) {
          let totallength = document.querySelector(".third-display span")
            .textContent.length;

          document.querySelector(".third-display span").style.paddingLeft = `${
            totallength * 10
          }px`;
          document.querySelector(".third-display span").style.paddingRight = `${
            totallength * 10
          }px`;

          document.querySelector(".third-display span").style.paddingTop = `${
            totallength * 12
          }px`;
          document.querySelector(
            ".third-display span"
          ).style.paddingBottom = `${totallength * 12}px`;
        }
      } else if (getTypeName === "extra") {
        document.querySelector(".third-display .extra-text p").textContent =
          e.target.value;

        if (e.target.value.length > 0) {
          document
            .querySelector(".third-display .extra-text")
            .classList.remove("hidden");
        } else {
          document
            .querySelector(".third-display .extra-text")
            .classList.add("hidden");
        }

        if (
          document
            .querySelector(".third-display .extra-text")
            .classList.contains("star")
        ) {
          let totallength = document.querySelector(
            ".third-display .extra-text p"
          ).textContent.length;

          document.querySelector(
            ".third-display .extra-text"
          ).style.paddingLeft = `${totallength * 10}px`;
          document.querySelector(
            ".third-display .extra-text"
          ).style.paddingRight = `${totallength * 10}px`;

          document.querySelector(
            ".third-display .extra-text"
          ).style.paddingTop = `${totallength * 12}px`;
          document.querySelector(
            ".third-display .extra-text"
          ).style.paddingBottom = `${totallength * 12}px`;
        }
      } else if (getTypeName === "font") {
        let previousElement = e.target.previousElementSibling;
        let getTypeNameLocal = previousElement.getAttribute("get-type-name");

        if (getTypeNameLocal === "name") {
          document.querySelector(
            ".third-display h1"
          ).style.fontSize = `${e.target.value}px`;
        } else if (getTypeNameLocal === "desc") {
          document.querySelector(
            ".third-display p"
          ).style.fontSize = `${e.target.value}px`;
        }
      }
    }

    if (RelatedContent.classList[0] === "fourth") {
      let getTypeName = e.target.getAttribute("get-type-name");

      if (getTypeName === "name") {
        document.querySelector(".fourth-display h1").textContent =
          e.target.value;
      } else if (getTypeName === "desc") {
        document.querySelector(".fourth-display p").textContent =
          e.target.value;
      } else if (getTypeName === "price") {
        let pricevalue = e.target.value;
        let splitting = pricevalue.split(",");
        console.log(document.querySelector(".fourth-display span p"));
        if (splitting.length == 1) {
          document.querySelector(".fourth-display span p").textContent =
            e.target.value;
        } else {
          let splitmore = splitting[1].split(" ");
          if (splitmore.length == 1) {
            document.querySelector(
              ".fourth-display span"
            ).innerHTML = `${splitting[0]}<sup>${splitting[1]}</sup>`;
          } else {
            document.querySelector(
              ".fourth-display span"
            ).innerHTML = `${splitting[0]}<sup>${splitmore[0]}</sup> ${splitmore[1]}`;
          }
        }

        if (
          document
            .querySelector(".fourth-display span")
            .classList.contains("recLast")
        ) {
          let displayp = document.querySelector(".fourth-display span p");

          displayp.style.paddingTop = `10px`;
          displayp.style.paddingBottom = `10px`;
        }

        if (
          document
            .querySelector(".fourth-display span")
            .classList.contains("star")
        ) {
          let totallength = document.querySelector(".fourth-display span")
            .textContent.length;

          document.querySelector(".fourth-display span").style.paddingLeft = `${
            totallength * 10
          }px`;
          document.querySelector(
            ".fourth-display span"
          ).style.paddingRight = `${totallength * 10}px`;

          document.querySelector(".fourth-display span").style.paddingTop = `${
            totallength * 12
          }px`;
          document.querySelector(
            ".fourth-display span"
          ).style.paddingBottom = `${totallength * 12}px`;
        }
      } else if (getTypeName === "extra") {
        document.querySelector(".fourth-display .extra-text p").textContent =
          e.target.value;

        if (e.target.value.length > 0) {
          document
            .querySelector(".fourth-display .extra-text")
            .classList.remove("hidden");
        } else {
          document
            .querySelector(".fourth-display .extra-text")
            .classList.add("hidden");
        }

        if (
          document
            .querySelector(".fourth-display .extra-text")
            .classList.contains("star")
        ) {
          let totallength = document.querySelector(
            ".fourth-display .extra-text p"
          ).textContent.length;

          document.querySelector(
            ".fourth-display .extra-text"
          ).style.paddingLeft = `${totallength * 10}px`;
          document.querySelector(
            ".fourth-display .extra-text"
          ).style.paddingRight = `${totallength * 10}px`;

          document.querySelector(
            ".fourth-display .extra-text"
          ).style.paddingTop = `${totallength * 12}px`;
          document.querySelector(
            ".fourth-display .extra-text"
          ).style.paddingBottom = `${totallength * 12}px`;
        }
      } else if (getTypeName === "font") {
        let previousElement = e.target.previousElementSibling;
        let getTypeNameLocal = previousElement.getAttribute("get-type-name");

        if (getTypeNameLocal === "name") {
          document.querySelector(
            ".fourth-display h1"
          ).style.fontSize = `${e.target.value}px`;
        } else if (getTypeNameLocal === "desc") {
          document.querySelector(
            ".fourth-display p"
          ).style.fontSize = `${e.target.value}px`;
        }
      }
    }

    if (RelatedContent.classList[0] === "fifth") {
      let getTypeName = e.target.getAttribute("get-type-name");

      if (getTypeName === "name") {
        document.querySelector(".fifth-display h1").textContent =
          e.target.value;
      } else if (getTypeName === "desc") {
        document.querySelector(".fifth-display p").textContent = e.target.value;
      } else if (getTypeName === "price") {
        let pricevalue = e.target.value;
        let splitting = pricevalue.split(",");

        if (splitting.length == 1) {
          document.querySelector(".fifth-display span p").textContent =
            e.target.value;
        } else {
          let splitmore = splitting[1].split(" ");

          if (splitmore.length == 1) {
            document.querySelector(
              ".fifth-display span"
            ).innerHTML = `${splitting[0]}<sup>${splitting[1]}</sup>`;
          } else {
            document.querySelector(
              ".fifth-display span"
            ).innerHTML = `${splitting[0]}<sup>${splitmore[0]}</sup> ${splitmore[1]}`;
          }
        }

        if (
          document
            .querySelector(".fifth-display span")
            .classList.contains("recLast")
        ) {
          let displayp = document.querySelector(".fifth-display span p");

          displayp.style.paddingTop = `10px`;
          displayp.style.paddingBottom = `10px`;
        }

        if (
          document
            .querySelector(".fifth-display span")
            .classList.contains("star")
        ) {
          let totallength = document.querySelector(".fifth-display span")
            .textContent.length;

          document.querySelector(".fifth-display span").style.paddingLeft = `${
            totallength * 10
          }px`;
          document.querySelector(".fifth-display span").style.paddingRight = `${
            totallength * 10
          }px`;

          document.querySelector(".fifth-display span").style.paddingTop = `${
            totallength * 12
          }px`;
          document.querySelector(
            ".fifth-display span"
          ).style.paddingBottom = `${totallength * 12}px`;
        }
      } else if (getTypeName === "extra") {
        document.querySelector(".fifth-display .extra-text p").textContent =
          e.target.value;

        if (e.target.value.length > 0) {
          document
            .querySelector(".fifth-display .extra-text")
            .classList.remove("hidden");
        } else {
          document
            .querySelector(".fifth-display .extra-text")
            .classList.add("hidden");
        }

        if (
          document
            .querySelector(".fifth-display .extra-text")
            .classList.contains("star")
        ) {
          let totallength = document.querySelector(
            ".fifth-display .extra-text p"
          ).textContent.length;

          document.querySelector(
            ".fifth-display .extra-text"
          ).style.paddingLeft = `${totallength * 10}px`;
          document.querySelector(
            ".fifth-display .extra-text"
          ).style.paddingRight = `${totallength * 10}px`;

          document.querySelector(
            ".fifth-display .extra-text"
          ).style.paddingTop = `${totallength * 12}px`;
          document.querySelector(
            ".fifth-display .extra-text"
          ).style.paddingBottom = `${totallength * 12}px`;
        }
      } else if (getTypeName === "font") {
        let previousElement = e.target.previousElementSibling;
        let getTypeNameLocal = previousElement.getAttribute("get-type-name");

        if (getTypeNameLocal === "name") {
          document.querySelector(
            ".fifth-display h1"
          ).style.fontSize = `${e.target.value}px`;
        } else if (getTypeNameLocal === "desc") {
          document.querySelector(
            ".fifth-display p"
          ).style.fontSize = `${e.target.value}px`;
        }
      }
    }

    if (RelatedContent.classList[0] === "six") {
      let getTypeName = e.target.getAttribute("get-type-name");

      if (getTypeName === "name") {
        document.querySelector(".six-display h1").textContent = e.target.value;
      } else if (getTypeName === "desc") {
        document.querySelector(".six-display p").textContent = e.target.value;
      } else if (getTypeName === "price") {
        let pricevalue = e.target.value;
        let splitting = pricevalue.split(",");

        if (splitting.length == 1) {
          document.querySelector(".six-display span p").textContent =
            e.target.value;
        } else {
          let splitmore = splitting[1].split(" ");

          if (splitmore.length == 1) {
            document.querySelector(
              ".six-display span"
            ).innerHTML = `${splitting[0]}<sup>${splitting[1]}</sup>`;
          } else {
            document.querySelector(
              ".six-display span"
            ).innerHTML = `${splitting[0]}<sup>${splitmore[0]}</sup> ${splitmore[1]}`;
          }
        }

        if (
          document
            .querySelector(".six-display span")
            .classList.contains("recLast")
        ) {
          let displayp = document.querySelector(".six-display span p");

          displayp.style.paddingTop = `10px`;
          displayp.style.paddingBottom = `10px`;
        }

        if (
          document.querySelector(".six-display span").classList.contains("star")
        ) {
          let totallength =
            document.querySelector(".six-display span").textContent.length;

          document.querySelector(".six-display span").style.paddingLeft = `${
            totallength * 10
          }px`;
          document.querySelector(".six-display span").style.paddingRight = `${
            totallength * 10
          }px`;

          document.querySelector(".six-display span").style.paddingTop = `${
            totallength * 12
          }px`;
          document.querySelector(".six-display span").style.paddingBottom = `${
            totallength * 12
          }px`;
        }
      } else if (getTypeName === "extra") {
        document.querySelector(".six-display .extra-text p").textContent =
          e.target.value;

        if (e.target.value.length > 0) {
          document
            .querySelector(".six-display .extra-text")
            .classList.remove("hidden");
        } else {
          document
            .querySelector(".six-display .extra-text")
            .classList.add("hidden");
        }

        if (
          document
            .querySelector(".six-display .extra-text")
            .classList.contains("star")
        ) {
          let totallength = document.querySelector(".six-display .extra-text p")
            .textContent.length;

          document.querySelector(
            ".six-display .extra-text"
          ).style.paddingLeft = `${totallength * 10}px`;
          document.querySelector(
            ".six-display .extra-text"
          ).style.paddingRight = `${totallength * 10}px`;

          document.querySelector(
            ".six-display .extra-text"
          ).style.paddingTop = `${totallength * 12}px`;
          document.querySelector(
            ".six-display .extra-text"
          ).style.paddingBottom = `${totallength * 12}px`;
        }
      } else if (getTypeName === "font") {
        let previousElement = e.target.previousElementSibling;
        let getTypeNameLocal = previousElement.getAttribute("get-type-name");

        if (getTypeNameLocal === "name") {
          document.querySelector(
            ".six-display h1"
          ).style.fontSize = `${e.target.value}px`;
        } else if (getTypeNameLocal === "desc") {
          document.querySelector(
            ".six-display p"
          ).style.fontSize = `${e.target.value}px`;
        }
      }
    }
  };

  const ReadableFormImg = (file, element) => {
    var reader = new FileReader();
    reader.onload = function () {
      element.src = reader.result;
      element.classList.add("product-image-added");
    };
    if (file) {
      reader.readAsDataURL(file);
    }
  };

  const editMainImg = (e) => {
    let files = e.target.files[0];

    let RelatedContent = e.target.closest(".input-wrapper");

    if (RelatedContent.classList[0] === "first") {
      ReadableFormImg(files, document.querySelector(".first-display img"));
    }

    if (RelatedContent.classList[0] === "second") {
      ReadableFormImg(files, document.querySelector(".second-display img"));
    }

    if (RelatedContent.classList[0] === "third") {
      ReadableFormImg(files, document.querySelector(".third-display img"));
    }

    if (RelatedContent.classList[0] === "fourth") {
      ReadableFormImg(files, document.querySelector(".fourth-display img"));
    }

    if (RelatedContent.classList[0] === "fifth") {
      ReadableFormImg(files, document.querySelector(".fifth-display img"));
    }

    if (RelatedContent.classList[0] === "six") {
      ReadableFormImg(files, document.querySelector(".six-display img"));
    }
  };

  mainContentInputs.forEach((EachInput) => {
    EachInput.addEventListener("keyup", editmainContent);
  });

  mainContentInputsFile.forEach((EachInput) => {
    EachInput.addEventListener("change", editMainImg);
  });

  footerInput.addEventListener("keyup", enterFooterContent);
};
