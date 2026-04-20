let imgBox = document.querySelector(".imgBox");
let qrlImage = document.querySelector(".qrlImage");
let qrText = document.getElementById("qrText");

function generateQr() {
  if (qrText.value.length > 0) {
    qrlImage.src =
      "https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=" +
      qrText.value;
    imgBox.classList.add("show-img");
  } else {
    qrText.classList.add("error");
    serTimeout(() => {
      qrText.classList.remove("error");
    }, 1000);
  }

  console.log(qrlImage.src);
}
