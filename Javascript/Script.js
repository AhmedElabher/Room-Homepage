const slides = [
  {
    Desktop: "images/desktop-image-hero-1.jpg",
    mobile: "images/mobile-image-hero-1.jpg",
    title: "Discover innovative ways to decorate",
    description:
      "We provide unmatched quality, comfort, and style for property owners across the country. Our experts combine form and function in bringing your vision to life. Create a room in your own style with our collection and make your property a reflection of you and what you love.",
  },

  {
    Desktop: "images/desktop-image-hero-2.jpg",
    mobile: "images/mobile-image-hero-2.jpg",
    title: "We are available all across the globe",
    description:
      "With stores all over the world, it's easy for you to find furniture for your home or place of business. Locally, we're in most major cities throughout the country. Find the branch nearest you using our store locator. Any questions? Don't hesitate to contact us today.",
  },

  {
    Desktop: "images/desktop-image-hero-3.jpg",
    mobile: "images/mobile-image-hero-3.jpg",
    title: "Manufactured with the best materials",
    description:
      "Our modern furniture store provides a high level of quality. Our company has invested in advanced technology to ensure that every product is made as perfect and as consistent as possible. With three decades of experience in this industry, we understand what customers want for their home and office.",
  },
];
const slideImage = document.getElementById("slide-image");
const next = document.querySelector(".next");
const prev = document.querySelector(".prev");
const title = document.getElementById("title");
const description = document.getElementById("description");

let Current = 0;

function showSlide() {
  // slideImage.src = slides[Current].image;
  if (window.innerWidth <= 430) {
    slideImage.src = slides[Current].mobile;
  } else {
    slideImage.src = slides[Current].Desktop;
  }
  title.textContent = slides[Current].title;
  description.textContent = slides[Current].description;
}

next.addEventListener("click", () => {
  Current++;
  if (Current >= slides.length) {
    Current = 0;
  }
  showSlide();
});

prev.addEventListener("click", () => {
  Current--;
  if (Current < 0) {
    Current = slides.length - 1;
  }
  showSlide();
});
window.addEventListener("resize", showSlide);
let links = document.querySelector(".Header .list");
let icon = document.querySelector(".fa-solid");
console.log(icon);
icon.onclick = function (e) {
  e.stopPropagation();
  links.classList.toggle("open");
  console.log(links.className);
};
document.addEventListener("click", (e) => {
  if (e.target !== icon) {
    links.classList.remove("open");
    console.log("done");
  }
});
