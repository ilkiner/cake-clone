import Swiper, { Navigation } from 'swiper';
import 'swiper/css';
import 'swiper/css/navigation';


const container = document.querySelector('.categories-swiper.swiper');
if (container && !container.classList.contains('swiper-initialized')) {
  const swiper = new Swiper(container, {
    modules: [Navigation],
    slidesPerView: 5,
    spaceBetween: 24,
    navigation: {
      nextEl: '.categories-swiper .swiper-button-next',
      prevEl: '.categories-swiper .swiper-button-prev',
    },
    slidesPerGroup: 1,
    speed: 400,
    loop: false,
    breakpoints: {
      320: { slidesPerView: 1, spaceBetween: 6 },
      640: { slidesPerView: 2, spaceBetween: 16 },
      900: { slidesPerView: 3, spaceBetween: 20 },
      1100: { slidesPerView: 4, spaceBetween: 22 },
      1400: { slidesPerView: 5, spaceBetween: 24 },
    },
  });
}
