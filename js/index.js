var hamburger = document.querySelector('.hamburger');
var section = document.querySelector('.section');
// hamburger.addEventListener("click", () => {
//   var x = document.querySelector('.nav-list');
//   if (x.style.display === "none") {
//     x.style.display = "block";
//     section.style.marginTop = "383px";
//   } else {
//     x.style.display = "none";
//     section.style.marginTop = "";

//   }
// })

//  Or
// We need to add these two css in style sheet
//  .nav-list.toggle{
//   display: block;
// }

// .section.mtop{
//   margin-top: 383px;
// }



hamburger.addEventListener("click", () => {
  var x = document.querySelector('.nav-list');
  x.classList.toggle("toggle");
  section.classList.toggle('mtop');
})




// Popup
const popup = document.querySelector(".popup");
const closePopup = document.querySelector(".popup-close");

if (popup) {
  closePopup.addEventListener("click", () => {
    popup.classList.add("hide-popup");
  });

  window.addEventListener("load", () => {
    setTimeout(() => {
      popup.classList.remove("hide-popup");
    }, 1000);
  });
}
