export const temp2Logic = () => {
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
          document.querySelector(".first-display span").textContent =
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
      } else if (getTypeName === "extra") {
        document.querySelector(".first-display .extra-text").textContent =
          e.target.value;

        if (e.target.value.length === 0) {
          document
            .querySelector(".first-display .extra-text")
            .classList.add("hidden");
        } else {
          document
            .querySelector(".first-display .extra-text")
            .classList.remove("hidden");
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
          document.querySelector(".second-display span").textContent =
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
      } else if (getTypeName === "extra") {
        document.querySelector(".second-display .extra-text").textContent =
          e.target.value;

        if (e.target.value.length === 0) {
          document
            .querySelector(".second-display .extra-text")
            .classList.add("hidden");
        } else {
          document
            .querySelector(".second-display .extra-text")
            .classList.remove("hidden");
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
      console.log(getTypeName);
      if (getTypeName === "name") {
        document.querySelector(".third-display h1").textContent =
          e.target.value;
      } else if (getTypeName === "desc") {
        document.querySelector(".third-display p").textContent = e.target.value;
      } else if (getTypeName === "price") {
        let pricevalue = e.target.value;
        let splitting = pricevalue.split(",");

        if (splitting.length == 1) {
          document.querySelector(".third-display span").textContent =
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
      } else if (getTypeName === "extra") {
        document.querySelector(".third-display .extra-text").textContent =
          e.target.value;

        if (e.target.value.length === 0) {
          document
            .querySelector(".third-display .extra-text")
            .classList.add("hidden");
        } else {
          document
            .querySelector(".third-display .extra-text")
            .classList.remove("hidden");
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

        if (splitting.length == 1) {
          document.querySelector(".fourth-display span").textContent =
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
      } else if (getTypeName === "extra") {
        document.querySelector(".fourth-display .extra-text").textContent =
          e.target.value;

        if (e.target.value.length === 0) {
          document
            .querySelector(".fourth-display .extra-text")
            .classList.add("hidden");
        } else {
          document
            .querySelector(".fourth-display .extra-text")
            .classList.remove("hidden");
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
          document.querySelector(".fifth-display span").textContent =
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
      } else if (getTypeName === "extra") {
        document.querySelector(".fifth-display .extra-text").textContent =
          e.target.value;

        if (e.target.value.length === 0) {
          document
            .querySelector(".fifth-display .extra-text")
            .classList.add("hidden");
        } else {
          document
            .querySelector(".fifth-display .extra-text")
            .classList.remove("hidden");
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

    if (RelatedContent.classList[0] === "sixth") {
      let getTypeName = e.target.getAttribute("get-type-name");

      if (getTypeName === "name") {
        document.querySelector(".six-display h1").textContent = e.target.value;
      } else if (getTypeName === "desc") {
        document.querySelector(".six-display p").textContent = e.target.value;
      } else if (getTypeName === "price") {
        let pricevalue = e.target.value;
        let splitting = pricevalue.split(",");

        if (splitting.length == 1) {
          document.querySelector(".six-display span").textContent =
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
      } else if (getTypeName === "extra") {
        document.querySelector(".six-display .extra-text").textContent =
          e.target.value;

        if (e.target.value.length === 0) {
          document
            .querySelector(".six-display .extra-text")
            .classList.add("hidden");
        } else {
          document
            .querySelector(".six-display .extra-text")
            .classList.remove("hidden");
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
    console.log(RelatedContent);
    if (RelatedContent.classList[0] === "sixth") {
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
