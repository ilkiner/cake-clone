import './scss/main.scss';
import "./js/loadComponents.js";

// Swiper core + Navigation import
import Swiper from 'swiper';
import { Navigation } from 'swiper/modules';

// Swiper CSS
import 'swiper/css';
import 'swiper/css/navigation';

import { initCart } from "./js/cart.js"; 


Swiper.use([Navigation]);  

async function loadComponent(id, file) {
  const html = await fetch(`/src/components/${file}`).then(res => res.text());
  document.getElementById(id).innerHTML = html;
}

async function initApp() {

  await loadComponent("header", "header.html");
  await loadComponent("hero", "hero.html");
  await loadComponent("about", "about.html");
  await loadComponent("categories", "categories.html");
  await loadComponent("products", "products.html");
  await loadComponent("drawer", "drawer.html");

  initCart();  
  await loadComponent("class", "class.html");
  await loadComponent("team", "team.html");
  await loadComponent("instagram", "instagram.html");
  
 
  new Swiper(".swiper", {
    slidesPerView: 5,
    spaceBetween: 40,
    navigation: {
      nextEl: ".swiper-button-next",
      prevEl: ".swiper-button-prev",
    },
  });

  await loadComponent("menu", "menu.html");
  await loadComponent("footer", "footer.html");
}

initApp();

