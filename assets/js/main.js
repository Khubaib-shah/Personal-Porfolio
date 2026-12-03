(function ($) {
"use strict";
var windowOn = $(window);
let smootherInstance = null;
function getSmoother() {
return smootherInstance || (typeof ScrollSmoother !== 'undefined' && ScrollSmoother.get ? ScrollSmoother.get() : null);
}
function scrollToHashTarget(hash, immediate) {
if (!hash || hash === '#') return false;
let targetEl = null;
try {
targetEl = document.querySelector(hash);
} catch (err) {
return false;
}
if (!targetEl) return false;
const wrapper = document.getElementById('smooth-wrapper');
if (wrapper && wrapper.scrollTop) wrapper.scrollTop = 0;
const smoother = getSmoother();
const headerOffset = 75;
if (typeof ScrollTrigger !== 'undefined') {
ScrollTrigger.refresh();
}
if (smoother && typeof smoother.offset === 'function') {
const targetY = Math.max(0, smoother.offset(targetEl, 'top') - headerOffset);
smoother.scrollTo(targetY, !immediate);
} else {
const targetY = Math.max(0, targetEl.getBoundingClientRect().top + window.scrollY - headerOffset);
window.scrollTo({
top: targetY,
behavior: immediate ? 'auto' : 'smooth'
});
}
return true;
}
let tpMenuWrap = $('.tp-mobile-menu-active > ul').clone();
let tpSideMenu = $('.tp-offcanvas-menu nav');
tpSideMenu.append(tpMenuWrap);
if ($(tpSideMenu).find('.submenu, .mega-menu').length != 0) {
$(tpSideMenu).find('.submenu, .mega-menu').parent().append
('<button class="tp-menu-close"><i class="fa-solid fa-plus"></i></button>');
}
let sideMenuList = $('.tp-offcanvas-menu nav > ul > li button.tp-menu-close, .tp-offcanvas-menu nav > ul li.has-dropdown > a, .tp-offcanvas-menu nav > ul li.has-dropdown > ul > li.menu-item-has-children > a');
$(sideMenuList).on('click', function (e) {
e.preventDefault();
$(this).parent().toggleClass('active');
$(this).siblings('.submenu, .mega-menu').slideToggle();
});
$('.tp-header-dropdown nav ul li').each(function () {
if ($(this).find('.mega-menu').length > 0) {
$(this).addClass('p-static');
}
});
$("[data-bg-color]").each(function () {
$(this).css("background-color", $(this).attr("data-bg-color"));
});
$("[data-background").each(function () {
$(this).css("background-image", "url( " + $(this).attr("data-background") + "  )");
});
$("[data-width]").each(function () {
$(this).css("width", $(this).attr("data-width"));
});
$("[data-text-color]").each(function () {
$(this).css("color", $(this).attr("data-text-color"));
});
function back_to_top() {
let btn = $('#back_to_top');
let btn_wrapper = $('.back-to-top-wrapper');
windowOn.on('scroll', function () {
if (windowOn.scrollTop() > 300) {
btn_wrapper.addClass('back-to-top-btn-show');
} else {
btn_wrapper.removeClass('back-to-top-btn-show');
}
});
$(btn).on('click', function (e) {
e.preventDefault();
const smoother = getSmoother();
if (smoother) {
smoother.scrollTo(0, true);
} else {
window.scrollTo({ top: 0, behavior: 'smooth' });
}
});
}
back_to_top();
function smoothSctoll() {
$(document).on('click', 'a[href^="#"]:not([href="#"]):not([data-bs-toggle])', function (event) {
const href = this.getAttribute('href');
if (!href || href.length < 2) return;
if (scrollToHashTarget(href, false)) {
event.preventDefault();
if (window.history && window.history.pushState) {
try {
window.history.pushState(null, '', href);
} catch (err) {}
}
}
});
}
smoothSctoll();
windowOn.on('scroll', function () {
let scroll = windowOn.scrollTop();
if (scroll < 20) {
$("#header-sticky").removeClass("header-sticky");
} else {
$("#header-sticky").addClass("header-sticky");
}
});
$(".tp-offcanvas-open-btn").on("click", function () {
$(".tp-offcanvas-area, .tp-offcanvas-2-area, .body-overlay").addClass("opened");
});
$(".tp-search-open-btn").on("click", function () {
$(".tp-search-area, .body-overlay").addClass("opened");
});
$(".tp-offcanvas-close-btn, .tp-offcanvas-2-close-btn, .tp-search-close-btn, .body-overlay, .tp-offcanvas-menu nav ul li a").on("click", function () {
$(".tp-offcanvas-area, .tp-offcanvas-2-area, .tp-search-area, .cartmini__area").removeClass("opened cartmini-opened");
$(".body-overlay").removeClass("opened");
});
if (typeof gsap !== 'undefined') {
var _plugins = [];
if (typeof ScrollTrigger !== 'undefined') _plugins.push(ScrollTrigger);
if (typeof ScrollSmoother !== 'undefined') _plugins.push(ScrollSmoother);
if (typeof ScrollToPlugin !== 'undefined') _plugins.push(ScrollToPlugin);
if (_plugins.length) gsap.registerPlugin.apply(gsap, _plugins);
}
const isTouchDevice = ('ontouchstart' in window || navigator.maxTouchPoints > 0 || window.innerWidth < 1024);
if (typeof ScrollSmoother !== 'undefined' && ScrollSmoother.create && $('#smooth-wrapper').length && $('#smooth-content').length) {
try {
if (!isTouchDevice) {
smootherInstance = ScrollSmoother.create({
smooth: 1.35,
effects: true,
smoothTouch: false,
ignoreMobileResize: true
});
}
} catch (e) {
console.warn('ScrollSmoother init failed:', e);
}
}
if ($('.tp--hover-item').length) {
let hoverAnimation__do = function (t, n) {
let a = new hoverEffect({
parent: t.get(0),
intensity: t.data("intensity") || void 0,
speedIn: t.data("speedin") || void 0,
speedOut: t.data("speedout") || void 0,
easing: t.data("easing") || void 0,
hover: t.data("hover") || void 0,
image1: n.eq(0).attr("src"),
image2: n.eq(0).attr("src"),
displacementImage: t.data("displacement"),
imagesRatio: n[0].height / n[0].width,
hover: !1
});
t.closest(".tp--hover-item").on("mouseenter", function () {
a.next()
}).on("mouseleave", function () {
a.previous()
})
}
let hoverAnimation = function () {
$(".tp--hover-img").each(function () {
let n = $(this);
let e = n.find("img");
let i = e.eq(0);
i[0].complete ? hoverAnimation__do(n, e) : i.on("load", function () {
hoverAnimation__do(n, e)
})
})
}
hoverAnimation();
}
var tl = gsap.timeline();
let pr = gsap.matchMedia();
pr.add("(min-width: 1199px)", () => {
let panels = document.querySelectorAll('.tp-panel-pin-sr')
panels.forEach((section, index) => {
tl.to(section, {
scrollTrigger: {
trigger: section,
pin: section,
scrub: 1,
start: 'top 10%',
end: "bottom 99%",
endTrigger: '.tp-panel-pin-service-area',
pinSpacing: false,
markers: false,
},
})
})
});
pr.add("(min-width: 1199px)", () => {
let panels = document.querySelectorAll('.tp-panel-pin');
panels.forEach((section) => {
let defaultStart = "top 15%";
let defaultEnd = "bottom 99%";
let startVal = section.dataset.start || defaultStart;
let endVal = section.dataset.end || defaultEnd;
tl.to(section, {
scrollTrigger: {
trigger: section,
pin: section,
scrub: 1,
start: startVal,
end: endVal,
endTrigger: '.tp-panel-pin-area',
pinSpacing: false,
markers: false,
}
});
});
});
$('.md-faq-accordion, .accordion-items').on("click", function () {
$(this).addClass('faq-active').siblings().removeClass('faq-active');
});
const headings = document.querySelectorAll('.text-scale-anim');
headings.forEach(heading => {
const textNodes = [];
heading.childNodes.forEach(node => {
if (node.nodeType === Node.TEXT_NODE) {
node.textContent.split(' ').forEach((word, index, array) => {
const wordSpan = document.createElement('span');
wordSpan.classList.add('tp-word-span');
word.split('').forEach(letter => {
const letterSpan = document.createElement('span');
letterSpan.classList.add('tp-letter-span');
letterSpan.textContent = letter;
wordSpan.appendChild(letterSpan);
});
textNodes.push(wordSpan);
if (index < array.length - 1) {
textNodes.push(document.createTextNode(' '));
}
});
} else if (node.nodeType === Node.ELEMENT_NODE) {
textNodes.push(node.cloneNode(true));
}
});
heading.innerHTML = '';
textNodes.forEach(node => heading.appendChild(node));
const letters = heading.querySelectorAll('.tp-letter-span');
letters.forEach(letter => {
letter.addEventListener('mouseenter', () => {
gsap.to(letter, {
scaleY: 1.2,
y: '5%',
duration: 0.2,
ease: 'sine'
});
});
letter.addEventListener('mouseleave', () => {
gsap.to(letter, {
scaleY: 1,
y: '0%',
duration: 0.2,
ease: 'sine'
});
});
});
});
const hoverItem = document.querySelectorAll(".hover-reveal-item");
function moveImage(e, item) {
const rect = item.getBoundingClientRect();
const x = e.clientX - rect.left;
const y = e.clientY - rect.top;
if (item.children[1]) {
item.children[1].style.transform = `translate(${x}px, ${y}px)`;
}
}
hoverItem.forEach((item) => {
item.addEventListener("mousemove", (e) => {
moveImage(e, item);
});
});
if ($('.tp-bounce-trigger').length > 0) {
gsap.set(".tp-bounce", { y: -80, opacity: 0 });
let mybtn = gsap.utils.toArray(".tp-bounce");
mybtn.forEach((btn) => {
let $this = $(btn);
let tp_delay_value = $this[0].getAttribute("data-delay") || 1;
gsap.to(btn, {
scrollTrigger: {
trigger: $this.closest('.tp-bounce-trigger'),
start: "top center",
markers: false
},
duration: 1.5,
delay: tp_delay_value,
ease: "bounce.out",
y: 0,
opacity: 1,
});
});
}
if ($('.tp-char-animation').length > 0) {
let char_come = gsap.utils.toArray(".tp-char-animation");
char_come.forEach(splitTextLine => {
const tl = gsap.timeline({
scrollTrigger: {
trigger: splitTextLine,
start: 'top 90%',
end: 'bottom 60%',
scrub: false,
markers: false,
toggleActions: 'play none none none'
}
});
const itemSplitted = new SplitText(splitTextLine, { type: "chars, words" });
gsap.set(splitTextLine, { perspective: 300 });
itemSplitted.split({ type: "chars, words" })
tl.from(itemSplitted.chars,
{
duration: 1,
delay: 0.5,
x: 100,
autoAlpha: 0,
stagger: 0.05
});
});
}
pr.add("(min-width: 1199px)", () => {
if ($(".tp_fade_anim").length > 0) {
gsap.utils.toArray(".tp_fade_anim").forEach((item) => {
let tp_fade_offset = item.getAttribute("data-fade-offset") || 40,
tp_duration_value = item.getAttribute("data-duration") || 0.75,
tp_fade_direction = item.getAttribute("data-fade-from") || "bottom",
tp_onscroll_value = item.getAttribute("data-on-scroll") || 1,
tp_delay_value = item.getAttribute("data-delay") || 0.15,
tp_ease_value = item.getAttribute("data-ease") || "power2.out",
tp_anim_setting = {
opacity: 0,
ease: tp_ease_value,
duration: tp_duration_value,
delay: tp_delay_value,
x: (tp_fade_direction == "left" ? -tp_fade_offset : (tp_fade_direction == "right" ? tp_fade_offset : 0)),
y: (tp_fade_direction == "top" ? -tp_fade_offset : (tp_fade_direction == "bottom" ? tp_fade_offset : 0)),
};
if (tp_onscroll_value == 1) {
tp_anim_setting.scrollTrigger = {
trigger: item,
start: 'top 85%',
};
}
gsap.from(item, tp_anim_setting);
});
}
});
if ($('.tp_text_anim p').length > 0) {
let splitTextLines = gsap.utils.toArray(".tp_text_anim p");
splitTextLines.forEach(splitTextLine => {
const tl = gsap.timeline({
scrollTrigger: {
trigger: splitTextLine,
start: 'top 90%',
duration: 2,
end: 'bottom 60%',
scrub: false,
markers: false,
toggleActions: 'play none none none'
}
});
const itemSplitted = new SplitText(splitTextLine, { type: "lines" });
gsap.set(splitTextLine, { perspective: 400 });
itemSplitted.split({ type: "lines" })
tl.from(itemSplitted.lines, {
duration: 1,
delay: 0.2,
opacity: 0,
rotationX: -80,
force3D: true,
transformOrigin: "top center -50",
stagger: 0.1
});
});
}
if ($('.tp-text-bounce-trigger').length > 0) {
gsap.set(".tp-text-bounce", { y: 100, opacity: 0 });
let mybtn = gsap.utils.toArray(".tp-text-bounce");
mybtn.forEach((btn) => {
let $this = $(btn);
let tp_delay_value = $this[0].getAttribute("data-delay") || 0.15;
gsap.to(btn, {
scrollTrigger: {
trigger: $this.closest('.tp-text-bounce-trigger'),
start: "top center",
markers: false
},
duration: 1,
delay: parseFloat(tp_delay_value),
ease: "back.out(1.7)",
y: 0,
opacity: 1,
});
});
}
pr.add("(min-width: 767px)", () => {
let otherSections = document.querySelectorAll('.dgm-portfolio-panel')
otherSections.forEach((section, index) => {
gsap.set(otherSections, {
scale: 1,
});
tl.to(section, {
scale: .8,
scrollTrigger: {
trigger: section,
pin: section,
scrub: 1,
start: 'top 0',
end: "bottom 99%",
endTrigger: '.dgm-portfolio-wrap',
pinSpacing: false,
markers: false,
},
})
})
});
gsap.utils.toArray(".tp-text-perspective").forEach(splitTextLine => {
const delay_value = parseFloat(splitTextLine.getAttribute("data-delay") || 0.5);
const tl = gsap.timeline({
scrollTrigger: {
trigger: splitTextLine,
start: 'top 85%',
duration: 1.5,
scrub: false,
markers: false,
toggleActions: 'play none none none'
}
});
const itemSplitted = new SplitText(splitTextLine, { type: "lines" });
gsap.set(splitTextLine, { perspective: 400 });
itemSplitted.split({ type: "lines" });
tl.from(itemSplitted.lines, {
duration: 1,
delay: delay_value,
opacity: 0,
rotationX: -80,
force3D: true,
transformOrigin: "top center -50",
stagger: 0.1
});
});
const tp_anim_reveal = document.querySelectorAll(".tp-text-revel-anim");
tp_anim_reveal.forEach(areveal => {
const getAttributeValue = (attr, defaultValue) => areveal.getAttribute(attr) || defaultValue;
const duration_value = parseFloat(getAttributeValue("data-duration", 1));
const onscroll_value = parseInt(getAttributeValue("data-on-scroll", 1));
const stagger_value = parseFloat(getAttributeValue("data-stagger", 0.02));
const data_delay = parseFloat(getAttributeValue("data-delay", 0.05));
const ease_value = getAttributeValue("data-ease", "circ.out");
areveal.split = new SplitText(areveal, { type: "lines,words,chars", linesClass: "tp-revel-line" });
const animationProps = {
duration: duration_value,
delay: data_delay,
ease: ease_value,
y: 80,
stagger: stagger_value,
opacity: 0,
};
if (onscroll_value === 1) {
areveal.anim = gsap.from(areveal.split.chars, {
scrollTrigger: {
trigger: areveal,
start: 'top 85%',
},
...animationProps,
});
} else {
areveal.anim = gsap.from(areveal.split.chars, animationProps);
}
});
const scaleImage = document.querySelectorAll(".tp-scale-anim");
scaleImage.forEach((section) => {
let value1 = section.getAttribute("data-value-1");
let value2 = section.getAttribute("data-value-2");
if (windowOn.innerWidth < 1200) {
value1 = Math.max(.95, value1);
}
gsap.fromTo(section, {
ease: 'sine',
scale: value1,
}, {
scale: value2,
scrollTrigger: {
trigger: section,
scrub: true,
toggleActions: 'play none none reverse',
}
});
});
let tp_img_reveal = document.querySelectorAll(".tp_img_reveal");
tp_img_reveal.forEach((img_reveal) => {
let image = img_reveal.querySelector("img");
let tl = gsap.timeline({
scrollTrigger: {
trigger: img_reveal,
start: "top 70%",
}
});
tl.set(img_reveal, { autoAlpha: 1 });
tl.from(img_reveal, 1.5, {
xPercent: -100,
ease: Power2.out
});
tl.from(image, 1.5, {
xPercent: 100,
scale: 1.5,
delay: -1.5,
ease: Power2.out
});
});
const items = document.querySelectorAll('.dgm-process-item');
if (items.length > 0) {
items[0].classList.add('active');
}
items.forEach(item => {
item.addEventListener('mouseenter', () => {
removeActive();
item.classList.add('active');
});
item.addEventListener('click', () => {
removeActive();
item.classList.add('active');
});
});
function removeActive() {
items.forEach(el => el.classList.remove('active'));
}
$('.tp-offcanvas-2-area .tp-offcanvas-menu > nav > ul > li').on("mouseenter", function () {
$(this).addClass('is-active').siblings().removeClass('is-active');
}).on("mouseleave", function () {
$(this).siblings().addClass('is-active');
});
var isDesktopPointer = window.innerWidth >= 1024 && window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;
var $rippleImgs = $(".ripple-image");
if (isDesktopPointer && $rippleImgs.length) {
$rippleImgs.each(function () {
var $container = $(this);
var $img = $container.find("img").first();
var imgURL = $img.attr("src");
$img.hide();
$container.css({
aspectRatio: "16 / 9",
width: "100%",
backgroundImage: "url(" + imgURL + ")",
backgroundSize: "contain",
backgroundRepeat: "no-repeat",
backgroundPosition: "center bottom"
});
});
var initRipples = function () {
if (typeof $.fn.ripples === 'undefined') return;
if ('IntersectionObserver' in window) {
const rippleObserver = new IntersectionObserver((entries) => {
entries.forEach(entry => {
const $target = $(entry.target);
if (entry.isIntersecting) {
if (!$target.data('ripples-inited')) {
$target.data('ripples-inited', true);
var imgURL = $target.find("img").first().attr("src");
try {
$target.ripples({
resolution: 256,
perturbance: 0.03,
imageUrl: imgURL
});
} catch (err) {}
}
try { $target.ripples('play'); } catch (e) {}
} else {
if ($target.data('ripples-inited')) {
try { $target.ripples('pause'); } catch (e) {}
}
}
});
}, { rootMargin: '100px' });
$rippleImgs.each(function () {
rippleObserver.observe(this);
});
} else {
$rippleImgs.each(function () {
var $container = $(this);
var imgURL = $container.find("img").first().attr("src");
try {
$container.ripples({
resolution: 256,
perturbance: 0.03,
imageUrl: imgURL
});
} catch (e) {}
});
}
};
if (typeof $.fn.ripples !== 'undefined') {
initRipples();
} else {
$(window).on('load', initRipples);
}
}
function moving_text() {
if ($('.moving-text').length > 0) {
gsap.utils.toArray('.moving-text').forEach((section, index) => {
const w = section.querySelector('.wrapper-text');
const distance = (section.offsetWidth - w.scrollWidth) * 0.25;
const [x, xEnd] = (index % 2)
? [distance, 0]
: [0, distance];
gsap.fromTo(w, { x }, {
x: xEnd,
ease: "none",
scrollTrigger: {
trigger: section,
start: "top bottom",
end: "bottom top",
scrub: 2,
}
});
});
}
}
function tp_text_invert() {
const split = new SplitText(".tp_text_invert", { type: "lines" });
split.lines.forEach((target) => {
gsap.to(target, {
backgroundPositionX: 0,
ease: "none",
scrollTrigger: {
trigger: target,
scrub: 1,
start: 'top 85%',
end: "bottom center"
}
});
});
}
function tp_text_invert_2() {
const split_2 = new SplitText(".tp_text_invert_2", { type: "lines" });
split_2.lines.forEach((target) => {
gsap.to(target, {
backgroundPositionX: 0,
ease: "none",
scrollTrigger: {
trigger: target,
scrub: 1,
start: 'top 85%',
end: "bottom center"
}
});
});
}
function tp_text_invert_3() {
const split_3 = new SplitText(".tp_text_invert_3", { type: "lines" });
split_3.lines.forEach((target) => {
gsap.to(target, {
backgroundPositionX: 0,
ease: "none",
scrollTrigger: {
trigger: target,
scrub: 1,
start: 'top 85%',
end: "bottom center"
}
});
});
}
pr.add("(min-width: 767px)", () => {
function perspective() {
if ($('.dgs-project-item-wrap').length) {
gsap.set('.dgs-project-thumb', { perspective: 60, });
$('.dgs-project-thumb img').each(function () {
var slide = $(this);
gsap.fromTo(this, {
rotationX: 1.8,
z: '0vh'
}, {
rotationX: -.5,
z: '-2vh',
scrollTrigger: {
trigger: slide,
start: "top+=150px bottom",
end: "bottom top",
immediateRender: false,
scrub: 0.1,
}
});
});
}
}
perspective()
});
var hoverBtns = gsap.utils.toArray(".tp-hover-btn-wrapper");
const hoverBtnItem = gsap.utils.toArray(".tp-hover-btn-item");
hoverBtns.forEach((btn, i) => {
$(btn).mousemove(function (e) {
callParallax(e);
});
function callParallax(e) {
parallaxIt(e, hoverBtnItem[i], 60);
}
function parallaxIt(e, target, movement) {
var $this = $(btn);
var relX = e.pageX - $this.offset().left;
var relY = e.pageY - $this.offset().top;
gsap.to(target, 1, {
x: ((relX - $this.width() / 2) / $this.width()) * movement,
y: ((relY - $this.height() / 2) / $this.height()) * movement,
ease: Power2.easeOut,
});
}
$(btn).mouseleave(function (e) {
gsap.to(hoverBtnItem[i], 1, {
x: 0,
y: 0,
ease: Power2.easeOut,
});
});
});
document.querySelectorAll('.codetext').forEach((t) => {
const arr1 = t.innerHTML.split('');
const arr2 = arr1.map(() => randChar());
t.onpointerover = () => {
let step = 0;
tl.fromTo(
t,
{ innerHTML: arr2.join('') },
{
duration: arr1.length / 30,
ease: 'power4.in',
delay: 0.1,
onUpdate: () => {
const progress = Math.floor(tl.progress() * arr1.length);
if (step !== progress) {
step = progress;
arr1.forEach((_, i) => (arr2[i] = randChar()));
let start = arr1.slice(0, progress).join('');
let end = arr2.slice(progress).join('');
if (t.classList.contains('fromRight')) {
start = arr2.slice(0, progress).join('');
end = arr1.slice(progress).join('');
}
t.innerHTML = start + end;
}
},
}
);
};
});
function randChar() {
const chars = "abcdefghijklmnopqrstuvwxyz";
return chars[Math.floor(Math.random() * chars.length)];
}
if (typeof SplitType !== 'undefined' && $('.text').length > 0) {
const text = new SplitType('.text', { types: 'chars' });
const length = text.chars.length;
text.chars.forEach((char, index) => {
$(char).css('font-weight', (index + 1) * 0.1 * 800);
$(char).on('mouseover', function () {
animate(index);
});
});
function calculate(index, length) {
const positions = Array.from(Array(length).keys());
const left = positions.slice(0, index - 1);
const right = positions.slice(index);
return { left, right };
}
function weightByIndex(index) {
return (index + 1) * 90;
}
function animate(index) {
const { left, right } = calculate(index + 1, length);
tl.to(text.chars[index], {
fontWeight: weightByIndex(0),
}, "way");
text.chars.slice(0, index - 1).reverse().forEach((char, i) => {
tl.to(char, {
fontWeight: weightByIndex(i),
}, "way");
});
text.chars.slice(index).forEach((char, i) => {
tl.to(char, {
fontWeight: weightByIndex(i),
}, "way");
});
}
}
const img = document.getElementById("pp-hero-person-move");
if (img && !isTouchDevice) {
let rafPending = false;
document.addEventListener("mousemove", (e) => {
if (!rafPending) {
rafPending = true;
requestAnimationFrame(() => {
let x = (window.innerWidth / 2 - e.clientX) / 25;
let y = Math.max(0, (window.innerHeight / 2 - e.clientY) / 30);
img.style.transform = `translate(${x}px, ${y}px)`;
rafPending = false;
});
}
}, { passive: true });
}
document.querySelectorAll(".scale-up-img").forEach((section) => {
let tl = gsap.timeline({
scrollTrigger: {
trigger: section,
start: "top bottom",
end: "bottom center",
scrub: 1,
markers: false,
},
});
tl.to(section.querySelector(".scale-up"), {
scale: 1.15,
duration: 1,
});
});
function handleDataSpeedAttr() {
const elements = document.querySelectorAll("[data-speed], [data-speed-original]");
elements.forEach(el => {
if (!el.dataset.speedOriginal && el.dataset.speed) {
el.dataset.speedOriginal = el.dataset.speed;
}
if (window.innerWidth < 1200) {
el.removeAttribute("data-speed");
} else {
if (el.dataset.speedOriginal) {
el.setAttribute("data-speed", el.dataset.speedOriginal);
}
}
});
}
handleDataSpeedAttr();
window.addEventListener("resize", handleDataSpeedAttr);
function dismissPreloader() {
const $preloader = $("#preloader");
if ($preloader.is(":visible")) {
$preloader.fadeOut(350);
moving_text();
}
}
$(function () {
tp_text_invert();
tp_text_invert_2();
tp_text_invert_3();
dismissPreloader();
});
windowOn.on('load', function () {
dismissPreloader();
if (window.location.hash) {
setTimeout(function () {
scrollToHashTarget(window.location.hash, true);
}, 120);
}
});
const contactForm = document.getElementById('contact-form');
if (contactForm) {
contactForm.addEventListener('submit', function (e) {
e.preventDefault();
const form = this;
const nameVal = (form.querySelector('[name="name"]')?.value || '').trim();
const emailVal = (form.querySelector('[name="email"]')?.value || '').trim();
const subjectVal = (form.querySelector('[name="subject"]')?.value || '').trim();
const messageVal = (form.querySelector('[name="message"]')?.value || '').trim();
const responseBox = form.querySelector('.ajax-response');
if (!nameVal || !emailVal || !messageVal) {
if (responseBox) {
responseBox.className = 'ajax-response error';
responseBox.textContent = 'Please fill in your name, email address, and message.';
responseBox.style.display = 'block';
}
return;
}
const lines = [
'Hello Khubaib, I would like to connect regarding a project:',
'',
'Name: ' + nameVal,
'Email: ' + emailVal
];
if (subjectVal) {
lines.push('Subject: ' + subjectVal);
}
lines.push('Message: ' + messageVal);
const waUrl = 'https://wa.me/923149784156?text=' + encodeURIComponent(lines.join('\n'));
if (responseBox) {
responseBox.className = 'ajax-response success';
responseBox.textContent = '';
const msgSpan = document.createElement('span');
msgSpan.textContent = 'Redirecting to WhatsApp... ';
const fallbackLink = document.createElement('a');
fallbackLink.href = waUrl;
fallbackLink.target = '_blank';
fallbackLink.rel = 'noopener noreferrer';
fallbackLink.style.color = '#FFF669';
fallbackLink.style.textDecoration = 'underline';
fallbackLink.textContent = 'Click here if WhatsApp does not open';
responseBox.appendChild(msgSpan);
responseBox.appendChild(fallbackLink);
responseBox.style.display = 'block';
}
window.location.href = waUrl;
});
}
})(jQuery);