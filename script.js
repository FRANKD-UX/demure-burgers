// Menu snapshot: Demure Burgers, Northmead, on Mr D (16 December 2026).
const menu = {
  burgers: [
    ['Sloppy Joe Sandwich', '94.99', 'French toast, mince, cheese and demure homemade sauce (just a sandwich).'],
    ['Chicken Burger', '90.00', 'Juicy chicken patty served in a burger'],
    ['Chicken Mushroom Melt Burger', '110.00', 'Crispy chicken burger topped with mushrooms and melted cheese.'],
    ['Double Cheese Burger', '140.00', 'Two beef patties with double melted cheese and onions on a soft bun.'],
    ['Fiery Melt Burger', '150.00', 'Spicy beef patty topped with melted cheese'],
    ['Tripple Cheese Burger', '165.00', 'Beef burger with three layers of melted cheese on a soft bun.'],
    ['Classic Burger', '100.00', 'Bun, patty, cheese, lettuce, tomato, onion (no bacon).'],
    ['Beef Mushroom Melt Burger', '155.00', 'Beef burger with mushrooms and melted cheese.'],
  ],
  combos: [
    ['Jingle Bites Combo', '140.00', '3 Mini burgers, medium fries and a dipping sauce.'],
    ['Chicken Fully Loaded Combo', '192.00', 'Chicken burger, 3 crispy chicken wings and cheese fries with jalapeño and bacon bits.'],
    ['Beef Fully Loaded Combo', '195.00', 'Beef burger, 3 wings and cheese fries with jalapeño and bacon bits.'],
    ['Sloppy Joe Meal Combo', '140.00', 'Sloppy Joe sandwich (4 slices) with cheese fries.'],
    ['Beef Combo', '195.00', 'Beef burger with 3 wings and cheese fries.'],
    ['Dunked Chicken Combo', '195.00', 'Chicken burger, 3 dunked crispy wings and jalapeño bacon cheese fries.'],
    ['Rib Rack Combo', '280.00', 'Rib burger with 3 ribs (300g) and small fries.'],
    ['The Feast Fest Combo', '345.00', '2 Burgers beef or chicken with fries and 6 wings crispy or dunked.'],
  ],
  fries: [
    ['Fully Stacked Fries', '100.00', 'Golden crispy chips smothered in our rich and savoury mince, slow-cooked with onions, peppers and a blend of spices.'],
    ["Chick n' Chip Stack Fries", '100.00', 'A loaded mix of crispy tender and crunchy chicken fries, tossed together and drizzled with our signature sauce.'],
    ['Mini Rib Munch Fries', '120.00', '3 Tender rib bites offering a delightful taste experience in every bite served with cheese fries.'],
    ['Jalapeño Fries', '45.00', 'Spicy fries with a kick of jalapeño.'],
    ['Bacon Fries', '50.00', 'Crispy fries smothered in smoky bacon'],
  ],
  wings: [
    ['Dunked Wings', '68.00', 'Tender and juicy chicken wings'],
    ['Crispy Wings', '65.00', 'Crisp and juicy wings.'],
  ],
  extras: [
    ['Onion Rings', '31.00', 'Crispy onion pieces.'],
    ['Golden Fries', '33.00', 'A serving of golden regular fries.'],
  ],
  breakfast: [
    ['Breakfast Munchie', '99.00', 'Two thick slices of toast with lettuce, tomato, onion and egg, served with regular fries.'],
  ],
  drinks: [
    ['Coke Original 330ml', '22.00', 'The classic, refreshing taste of original Coca-Cola, served in a 330ml can.'],
    ['Sprite 330ml', '22.00', 'A refreshing, crisp lemon and lime flavoured carbonated soft drink in a 330ml can.'],
    ['Pepsi 300ml', '14.00', 'A refreshing Pepsi soft drink in a 300ml serving to accompany your meal.'],
    ['Mirinda 300ml', '14.00', 'A refreshing, sparkling orange-flavoured soft drink in a 300ml serving, perfect for pairing with your favourite meal.'],
    ['7Up 300ml', '14.00', 'A 300ml lemon and lime flavoured carbonated soft drink.'],
  ],
};

const list = document.querySelector('#menu-list');
const menuStatus = document.querySelector('#menu-status');
const filterGroup = document.querySelector('.category-filters');
const filters = [...filterGroup.querySelectorAll('.filter-button')];

function setCategory(category) {
  const products = menu[category];
  const active = filters.find((button) => button.dataset.category === category);
  for (const button of filters) button.setAttribute('aria-pressed', String(button === active));

  const entries = products.map(([name, price, description]) => {
    const article = document.createElement('article');
    article.className = 'menu-entry';
    const heading = document.createElement('h3');
    heading.textContent = name;
    const cost = document.createElement('p');
    cost.className = 'menu-price';
    cost.textContent = `From R${price}`;
    const detail = document.createElement('p');
    detail.textContent = description;
    article.append(heading, cost, detail);
    return article;
  });

  list.replaceChildren(...entries);
  const itemLabel = products.length === 1 ? 'item' : 'items';
  menuStatus.textContent = `${active.textContent} · ${products.length} ${itemLabel}`;
}

filters.forEach((button) => button.addEventListener('click', () => setCategory(button.dataset.category)));
document.querySelectorAll('[data-select-category]').forEach((link) => {
  link.addEventListener('click', () => setCategory(link.dataset.selectCategory));
});
setCategory('burgers');
filterGroup.hidden = false;

const mobileToggle = document.querySelector('.mobile-toggle');
const nav = document.querySelector('.navigation');
const mobileMedia = window.matchMedia('(max-width: 760px)');

function setNav(open) {
  nav.classList.toggle('open', open);
  mobileToggle.setAttribute('aria-expanded', String(open));
}

mobileToggle.addEventListener('click', () => setNav(mobileToggle.getAttribute('aria-expanded') !== 'true'));
nav.addEventListener('click', (event) => {
  if (mobileMedia.matches && event.target.closest('a')) setNav(false);
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && mobileToggle.getAttribute('aria-expanded') === 'true') {
    setNav(false);
    mobileToggle.focus();
  }
});
mobileMedia.addEventListener('change', () => setNav(false));

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
let motionLoaded = false;
if (!reducedMotion.matches) void loadMotion();
reducedMotion.addEventListener('change', (event) => {
  if (!event.matches) void loadMotion();
});

async function loadMotion() {
  if (motionLoaded) return;
  motionLoaded = true;
  const gsap = await new Promise((resolve) => {
    const script = document.createElement('script');
    script.src = new URL('./assets/vendor/gsap.min.js', import.meta.url);
    script.addEventListener('load', () => resolve(window.gsap), { once: true });
    script.addEventListener('error', () => resolve(null), { once: true });
    document.head.append(script);
  });
  if (!gsap) return;
  const motion = gsap.matchMedia();
  motion.add('(prefers-reduced-motion: no-preference)', (context) => {
    const hero = document.querySelector('.hero');
    const photo = document.querySelector('.hero-photo');
    if (hero.getBoundingClientRect().top < window.innerHeight && window.scrollY < 160) {
      gsap.timeline({ defaults: { ease: 'power2.out', clearProps: 'opacity,transform' } })
        .from('.hero-kicker, .hero h1 span', { y: 15, opacity: .45, duration: .7, stagger: .08 })
        .from('.hero-photo img', { y: 14, opacity: .65, duration: .85 }, .12)
        .from('.hero-copy, .hero-caption', { y: 8, opacity: .65, duration: .55 }, .32);
    }

    const reveal = new IntersectionObserver((entries, observer) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        observer.unobserve(entry.target);
        context.add(() => gsap.from(entry.target, {
          y: 12, opacity: .72, duration: .55, ease: 'power2.out', clearProps: 'opacity,transform',
        }));
      }
    }, { threshold: .2 });

    document.querySelectorAll('[data-reveal]').forEach((element) => reveal.observe(element));

    const movePhoto = gsap.quickSetter(photo, 'y', 'px');
    let frame;
    const onScroll = () => {
      if (frame !== undefined) return;
      frame = requestAnimationFrame(() => {
        movePhoto(Math.min(14, Math.max(0, window.scrollY * .028)));
        frame = undefined;
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    return () => {
      reveal.disconnect();
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(frame);
      gsap.set(photo, { clearProps: 'transform' });
    };
  });
}

const photos = [...document.querySelectorAll('.collection-grid a')];
const lightbox = document.querySelector('.photo-lightbox');
const lightboxStage = lightbox.querySelector('.lightbox-stage');
const lightboxCaption = lightbox.querySelector('.lightbox-caption');
const lightboxClose = lightbox.querySelector('[data-lightbox-close]');
let photoIndex = 0;
let lightboxTrigger;

function showPhoto(index) {
  photoIndex = (index + photos.length) % photos.length;
  const link = photos[photoIndex];
  const image = new Image();
  image.alt = link.querySelector('img').alt;
  image.src = link.href;
  lightboxStage.replaceChildren(image);
  lightboxCaption.textContent = `${photoIndex + 1} / ${photos.length} · ${image.alt}`;
}

photos.forEach((link, index) => {
  link.addEventListener('click', (event) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    lightboxTrigger = link;
    showPhoto(index);
    lightbox.showModal();
  });
});

lightboxClose.addEventListener('click', () => lightbox.close());
lightbox.querySelector('[data-lightbox-previous]').addEventListener('click', () => showPhoto(photoIndex - 1));
lightbox.querySelector('[data-lightbox-next]').addEventListener('click', () => showPhoto(photoIndex + 1));

lightbox.addEventListener('click', (event) => {
  if (event.target === lightbox) lightbox.close();
});

lightbox.addEventListener('keydown', (event) => {
  if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
  event.preventDefault();
  showPhoto(photoIndex + (event.key === 'ArrowLeft' ? -1 : 1));
});

lightbox.addEventListener('close', () => {
  lightboxStage.replaceChildren();
  lightboxTrigger.focus({ preventScroll: true });
});
