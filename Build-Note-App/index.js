const notesConteiner = document.querySelector(".notes-conteiner");
const createButton = document.querySelector(".btn");
const notes = document.querySelectorAll(".input-box");

function showNotes() {
  notesConteiner.innerHTML = localStorage.getItem("notes");
}
function updateStorage() {
  localStorage.setItem("notes", notesConteiner.innerHTML);
}

createButton.addEventListener("click", () => {
  let inputBox = document.createElement("p");
  let img = document.createElement("img");
  inputBox.className = "input-box";
  inputBox.setAttribute("contenteditable", "true");
  img.src = "images/delete.png";
  notesConteiner.appendChild(inputBox).appendChild(img);
});

notesConteiner.addEventListener("click", function (e) {
  if (e.target.tagName === "IMG") {
    e.target.parentElement.remove();
    updateStorage();
  } else if (e.target.tagName === "p") {
    notes = document.querySelectorAll(".notes-box");
    notes.forEach((nt) => {
      nt.onkeyup = function () {
        updateStorage();
      };
    });
  }
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    document.execCommand("insertLineBreak");
    event.preventDefault();
  }
});
