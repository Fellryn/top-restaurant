// import odinImage from "./odin.png";

// const image = document.createElement("img");
// image.src = odinImage;

// document.body.appendChild(image);

import "./styles.css";
import { greeting } from "./greeting.js";
import buildHome from "./home.js";
import buildMenu from "./menu.js";
import buildAbout from "./about.js";

console.log(greeting);
buildHome();

const homeButton = document.querySelector("#home");
homeButton.addEventListener('click', buildHome);

const menuButton = document.querySelector("#menu");
menuButton.addEventListener('click', buildMenu);

const aboutButton = document.querySelector("#about");
aboutButton.addEventListener('click', buildAbout);