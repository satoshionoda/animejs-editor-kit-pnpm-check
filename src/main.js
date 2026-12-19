import { animate } from 'animejs';

animate('.square', {
  id: 'square',
  x: 240,
  rotate: 360,
  duration: 1500,
  loop: true,
  alternate: true,
  ease: 'inOutQuad',
});
