
//-----------left section-1 ---------
// ------------carousel slide---------



    (function () {
  const track = document.querySelector('.reaper-track');
  const slides = Array.from(document.querySelectorAll('.reaper-slide'));
  const prevBtn = document.querySelector('.reaper-prev');
  const nextBtn = document.querySelector('.reaper-next');
  const indicatorsWrap = document.querySelector('.reaper-indicators');

  let index = 0;
  const total = slides.length;

  // create indicators
  slides.forEach((_, i) => {
    const dot = document.createElement('div');
    dot.className = 'reaper-dot';
    if (i === 0) dot.classList.add('reaper-active');
    dot.addEventListener('click', () => moveTo(i));
    indicatorsWrap.appendChild(dot);
  });

  const dots = indicatorsWrap.querySelectorAll('.reaper-dot');

  function updateSlide() {
    track.style.transform = `translateX(-${index * 100}%)`;
    dots.forEach(d => d.classList.remove('reaper-active'));
    dots[index].classList.add('reaper-active');
  }

  function moveTo(i) {
    index = (i + total) % total;
    updateSlide();
  }

  prevBtn.addEventListener('click', () => moveTo(index - 1));
  nextBtn.addEventListener('click', () => moveTo(index + 1));
})();




// -------------------responsive image slide-------------------





// --------donation protected button----------

          (function () {
      const btn = document.getElementById("donationPopupBtn");
      const overlay = document.getElementById("donationOverlay");
      const modal = document.getElementById("donationModal");
      const close = document.getElementById("donationClose");

      function openModal() {
        overlay.classList.add("active");
      }

      function closeModal() {
        overlay.classList.remove("active");
      }

      btn.addEventListener("click", openModal);
      close.addEventListener("click", closeModal);

      overlay.addEventListener("click", (e) => {
        if (e.target === overlay) closeModal();
      });

      window.addEventListener("keydown", (e) => {
        if (e.key === "Escape") closeModal();
      });
    })();

    

    
// -------left section-2-------------
//----------text expand---------------

 
    const section = document.getElementById("section2");
    const readMore = section.querySelector(".read-more");

    readMore.addEventListener("click", function (e) {
      e.preventDefault();
      section.classList.add("expanded"); // expand only once
    });


    // -------left section-3 -------------
    //---------emoji's section -------
  

    const EMOJIS = ["💚","💐","🙏","❤️‍🩹","👏","✨"];
const reactions = Object.fromEntries(EMOJIS.map(e => [e, []]));
let currentEmoji = null;

const iconBtn = document.getElementById('iconBtn');
const popup = document.getElementById('popup');
const staticWrap = document.getElementById('staticEmojis');
const totalBadge = document.getElementById('totalBadge');

const overlay = document.getElementById('overlay');
const formModal = document.getElementById('formModal');
const chosenEmojiEl = document.getElementById('chosenEmoji');
const emailInput = document.getElementById('email');
const continueBtn = document.getElementById('continueBtn');
const closeForm = document.getElementById('closeForm');

const listModal = document.getElementById('listModal');
const listEmojiEl = document.getElementById('listEmoji');
const namesEl = document.getElementById('names');
const closeList = document.getElementById('closeList');

function buildUI(){
  // static emojis
  EMOJIS.forEach(emo=>{
    const span=document.createElement('span');
    span.className='emoji-btn';
    span.textContent=emo;
    span.addEventListener('click',()=>openList(emo));
    staticWrap.insertBefore(span, totalBadge);
  });
  // popup emojis
  EMOJIS.forEach(emo=>{
    const p=document.createElement('span');
    p.className='emoji-btn';
    p.textContent=emo;
    p.addEventListener('click',()=>openForm(emo));
    popup.appendChild(p);
  });
}
buildUI();

iconBtn.addEventListener('click', ()=>{
  popup.classList.toggle('active');
});

function openForm(emo){
  currentEmoji = emo;
  chosenEmojiEl.textContent = emo;
  showModal(formModal);
  popup.classList.remove('active');
  emailInput.value = '';
  setTimeout(()=>emailInput.focus(), 50);
}

function openList(emo){
  listEmojiEl.textContent = emo;
  fillList(emo);
  showModal(listModal);
}

function fillList(emo){
  const arr = reactions[emo];
  namesEl.innerHTML = arr.length
    ? arr.map((email,i)=>`<li>${i+1}. ${email}</li>`).join('')
    : '<li>No one has completed this action yet.</li>';
}

continueBtn.addEventListener('click', ()=>{
  const email = emailInput.value.trim();
  if(!email){
    emailInput.reportValidity();
    return;
  }
  if(currentEmoji){
    reactions[currentEmoji].push(email);
    updateTotal();
  }
  closeAll();
});

function updateTotal(){
  const total = EMOJIS.reduce((sum,emo)=> sum + reactions[emo].length, 0);
  totalBadge.textContent = total;
}

function showModal(which){
  overlay.classList.add('active');
  formModal.classList.add('hidden');
  listModal.classList.add('hidden');
  which.classList.remove('hidden');
  requestAnimationFrame(()=> which.classList.add('show'));
}

function closeAll(){
  overlay.classList.remove('active');
  formModal.classList.remove('show');
  listModal.classList.remove('show');
  setTimeout(()=>{
    formModal.classList.add('hidden');
    listModal.classList.add('hidden');
  }, 300);
}

closeForm.addEventListener('click', closeAll);
closeList.addEventListener('click', closeAll);
overlay.addEventListener('click', (e)=>{
  if(e.target === overlay) closeAll();
});

document.addEventListener('click', (e)=>{
  const bar = document.getElementById('bar');
  if(!bar.contains(e.target)){
    popup.classList.remove('active');
  }
});







// ---------static right scroll effect-------------


// ===== Scroll Feature: Active only on large screens (≥1024px) =====
(function () {
  const main = document.querySelector('.main');
  const left = document.querySelector('.left');
  const right = document.querySelector('.right');
  if (!main || !left || !right) return;

  let placeholder = null;
  let ticking = false;
  let scrollActive = false; // track whether scroll effect runs

  let originalLeft = 0;
  let originalWidth = 0;

  function createPlaceholderIfNeeded() {
    if (placeholder) return;
    placeholder = document.createElement('div');
    placeholder.className = 'right-placeholder';
    const rect = right.getBoundingClientRect();
    originalLeft = rect.left + window.scrollX;
    originalWidth = rect.width;
    placeholder.style.width = `${originalWidth}px`;
    placeholder.style.height = `${right.offsetHeight}px`;
    placeholder.style.display = 'block';
    placeholder.style.visibility = 'hidden';
    right.parentNode.insertBefore(placeholder, right);
  }

  function removePlaceholder() {
    if (placeholder) {
      placeholder.remove();
      placeholder = null;
    }
  }

  function resetRightToFlow() {
    removePlaceholder();
    right.style.position = '';
    right.style.top = '';
    right.style.left = '';
    right.style.width = '';
    right.style.bottom = '';
    right.style.zIndex = '';
    right.style.margin = '';
  }

  function stickRightFixed() {
    createPlaceholderIfNeeded();
    right.style.position = 'fixed';
    right.style.top = '0px';
    right.style.left = `${originalLeft}px`;
    right.style.width = `${originalWidth}px`;
    right.style.zIndex = '50';
  }

  function pinRightAbsolute(absoluteTopFromMain) {
    createPlaceholderIfNeeded();
    right.style.position = 'absolute';
    right.style.top = `${absoluteTopFromMain}px`;
    right.style.left = `${originalLeft - main.getBoundingClientRect().left}px`;
    right.style.width = `${originalWidth}px`;
  }

  function onScrollTick() {
    if (!scrollActive) return; // stop logic when inactive

    const scrollY = window.scrollY || window.pageYOffset;
    const mainRect = main.getBoundingClientRect();
    const mainTopGlobal = mainRect.top + scrollY;
    const leftRect = left.getBoundingClientRect();
    const leftBottomGlobal = leftRect.bottom + scrollY;
    const rightHeight = right.offsetHeight;

    const fixStart = mainTopGlobal;
    const fixEnd = leftBottomGlobal - rightHeight;

    if (scrollY < fixStart) resetRightToFlow();
    else if (scrollY >= fixStart && scrollY < fixEnd) stickRightFixed();
    else {
      const absoluteTopFromMain = Math.max(0, fixEnd - mainTopGlobal);
      pinRightAbsolute(absoluteTopFromMain);
    }
  }

  function scheduleScroll() {
    if (!scrollActive) return;
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(() => {
        onScrollTick();
        ticking = false;
      });
    }
  }

  function handleResize() {
    const screenWidth = window.innerWidth;

    // 👇 Disable scroll completely below 1024px
    if (screenWidth < 1024) {
      scrollActive = false;
      resetRightToFlow();
      right.style.display = ''; // respect CSS media query (hide via CSS)
      return;
    }

    // Enable scroll for desktop only
    scrollActive = true;
    right.style.display = ''; // ensure visible
    onScrollTick();
  }

  window.addEventListener('load', handleResize);
  window.addEventListener('resize', handleResize);
  window.addEventListener('scroll', scheduleScroll, { passive: true });
  window.addEventListener('touchmove', scheduleScroll, { passive: true });
})();



// --------right section progress bar-----------

 // --------circular progress bar---------

 document.querySelectorAll('.circle-bar').forEach((bar) => {
  const circle = bar.querySelector('.progress-bar');
  const text = bar.querySelector('.percent-text');
  const radius = circle.getAttribute('r');
  const circumference = 2 * Math.PI * radius;
  const targetPercent = 1; // set your value here (0–100)

  circle.style.strokeDasharray = circumference;
  circle.style.strokeDashoffset = circumference;

  // Animate circle
  setTimeout(() => {
    const offset = circumference - (targetPercent / 100) * circumference;
    circle.style.strokeDashoffset = offset;
  }, 100);

  // Animate number
  let current = 0;
  const duration = 2000;
  const stepTime = Math.max(Math.floor(duration / targetPercent), 20);

  const counter = setInterval(() => {
    current++;
    text.textContent = current + "%";
    if (current >= targetPercent) {
      clearInterval(counter);
    }
  }, stepTime);
});

     

//  ---------post-main section-2 green background section---------


// -------dropdowns and scrolls---------


document.addEventListener("DOMContentLoaded", () => {
  /* ---------- DROPDOWN ---------- */
  const happeningBtn = document.querySelector(".Happening-btn");
  const dropdown = document.querySelector(".dropdown-overlay");

  if (happeningBtn && dropdown) {
    happeningBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      dropdown.classList.toggle("show");
    });

    document.addEventListener("click", (e) => {
      if (!happeningBtn.contains(e.target) && !dropdown.contains(e.target)) {
        dropdown.classList.remove("show");
      }
    });
  }

  /* ---------- CAROUSEL LOOP ---------- */
  const slideContainer = document.querySelector(".slide");
  if (!slideContainer) return;

  const originals = Array.from(slideContainer.children);
  const totalSlides = originals.length;
  const visibleSlides = 4;
  const gap = 50;

  // Create track
  const track = document.createElement("div");
  track.className = "slide-track";

  // Clone slides for looping
  const prefix = originals.slice(-visibleSlides).map((el) => el.cloneNode(true));
  const suffix = originals.slice(0, visibleSlides).map((el) => el.cloneNode(true));

  prefix.forEach((el) => track.appendChild(el));
  originals.forEach((el) => track.appendChild(el));
  suffix.forEach((el) => track.appendChild(el));

  slideContainer.innerHTML = "";
  slideContainer.appendChild(track);

  const nextBtn = document.querySelector(".ac-next");
  const prevBtn = document.querySelector(".ac-prev");

  let index = visibleSlides;
  let slideWidth;

  const updateWidth = () => {
    const slide = track.children[0];
    slideWidth = slide ? slide.getBoundingClientRect().width + gap : 0;
  };

  const moveToIndex = (i, animate = true) => {
    track.style.transition = animate ? "transform 0.45s ease" : "none";
    track.style.transform = `translateX(-${i * slideWidth}px)`;
    index = i;
  };

  updateWidth();
  moveToIndex(index, false);

  nextBtn?.addEventListener("click", () => moveToIndex(index + 1));
  prevBtn?.addEventListener("click", () => moveToIndex(index - 1));

  track.addEventListener("transitionend", () => {
    if (index >= totalSlides + visibleSlides) {
      moveToIndex(visibleSlides, false);
    } else if (index < visibleSlides) {
      moveToIndex(totalSlides + visibleSlides - 1, false);
    }
  });

  window.addEventListener("resize", () => {
    const oldIndex = index;
    updateWidth();
    moveToIndex(oldIndex, false);
  });

  /* ---------- MOBILE MODE ---------- */
  function setupMobile() {
    const showMoreBtn = document.querySelector(".show-more-btn");
    if (showMoreBtn) showMoreBtn.remove();

    const arrows = document.querySelector(".ac-arrows");

    if (window.innerWidth <= 769) {
      // MOBILE: stack vertically
      track.style.transition = "none";
      track.style.transform = "none";
      track.style.display = "block";

      if (arrows) arrows.style.display = "none";

      const slides = track.children;
      Array.from(slides).forEach((s, i) => {
        s.style.display = i < 4 ? "block" : "none";
        s.style.marginBottom = "25px";
      });

      const btn = document.createElement("button");
      btn.textContent = "Show More";
      btn.className = "show-more-btn";
      btn.style.cssText =
        "margin-top:15px;padding:8px 16px;border:1px solid #fff;border-radius:22px;background:#012d19;color:#fff;cursor:pointer;display:block;";
      slideContainer.appendChild(btn);

      btn.addEventListener("click", () => {
        Array.from(slides).forEach((s) => (s.style.display = "block"));
        btn.remove();
      });
    } else {
      // DESKTOP: restore proper flex carousel
      track.style.display = "flex";
      track.style.transform = `translateX(-${index * slideWidth}px)`;
      if (arrows) arrows.style.display = "flex";

      // Reset all slides visible for carousel
      Array.from(track.children).forEach((s) => {
        s.style.display = "block";
        s.style.marginBottom = "0";
      });
    }
  }

  setupMobile();
  window.addEventListener("resize", setupMobile);
});


/* ---------- SHOW MORE for multiple .slide-res items (fixed) ---------- */
function setupSlideResCorrect() {
  // collect all slide-res items (they are siblings in the DOM)
  const items = Array.from(document.querySelectorAll(".slide-res"));
  if (!items.length) return;

  // remove any previous button to avoid duplicates
  const existingBtn = document.querySelector(".show-more-res-btn");
  if (existingBtn) existingBtn.remove();

  // parent to append the button to — use the items' common parent
  const parent = items[0].parentElement;

  // Only apply mobile behavior
  if (window.innerWidth <= 769) {
    // hide everything past the first 4
    items.forEach((it, i) => {
      it.style.display = i < 4 ? "" : "none"; // "" lets CSS decide (block)
    });

    // create the button
    const btn = document.createElement("button");
    btn.textContent = "Show More";
    btn.className = "show-more-res-btn";
    btn.style.cssText = `
      margin: 20px auto 0 auto;
      padding: 10px 18px;
      border: 1px solid #fff;
      border-radius: 22px;
      background: #012d19;
      color: #fff;
      cursor: pointer;
      display: block;
      font-weight: 600;
    `;

    // append button after the last .slide-res (parent may contain other elements; append at end)
    parent.appendChild(btn);

    btn.addEventListener("click", () => {
      // reveal all items (let CSS control the display by clearing inline style)
      items.forEach((it) => (it.style.display = ""));
      btn.remove();
    });
  } else {
    // Desktop: ensure all are visible and remove any inline hiding
    items.forEach((it) => (it.style.display = ""));
    if (existingBtn) existingBtn.remove();
  }
}

// run once and on resize (debounced lightly)
setupSlideResCorrect();
let _srTimer;
window.addEventListener("resize", () => {
  clearTimeout(_srTimer);
  _srTimer = setTimeout(setupSlideResCorrect, 100);
});



/* ---------- FLIP ARROW IN .Happening-btn ---------- */
document.addEventListener("DOMContentLoaded", () => {
  const happeningBtn = document.querySelector(".Happening-btn");
  const arrowImg = happeningBtn?.querySelector("img"); // arrow image inside the button

  if (happeningBtn && arrowImg) {
    happeningBtn.addEventListener("click", () => {
      arrowImg.classList.toggle("rotated");
    });
  }
});




// --------------post-main section-2 green background screen end---------------




// --------------post-main final section--------------

// --------more resources dropdown button----------


// Ensure DOM is loaded (your script is at the end of body, but this is safe)
document.addEventListener('DOMContentLoaded', () => {
  const btn = document.querySelector('.m-r-btn');
  const panel = document.querySelector('.more-res-content');
  const arrow = document.querySelector('.dropped-arrow');

  if (!btn || !panel) {
    // nothing to do if markup doesn't match
    console.warn('Toggle: missing .m-r-btn or .more-res-content element');
    return;
  }

  // initialize accessibility attributes
  btn.setAttribute('aria-expanded', 'false');
  if (panel.hasAttribute('aria-hidden') === false) {
    panel.setAttribute('aria-hidden', 'true');
  }

  function openPanel() {
    // set explicit height to animate from 0 -> content height
    const fullHeight = panel.scrollHeight;
    panel.style.maxHeight = fullHeight + 'px';
    panel.classList.add('open');

    btn.classList.add('open');
    btn.setAttribute('aria-expanded', 'true');
    panel.setAttribute('aria-hidden', 'false');
  }

  function closePanel() {
    // animate back to 0
    panel.style.maxHeight = '0';
    panel.classList.remove('open');

    btn.classList.remove('open');
    btn.setAttribute('aria-expanded', 'false');
    panel.setAttribute('aria-hidden', 'true');
  }

  btn.addEventListener('click', () => {
    const isOpen = btn.classList.contains('open');
    if (isOpen) {
      closePanel();
    } else {
      openPanel();
    }
  });

  // Optional: when the panel's contents change (images load, fonts render), update maxHeight
  // so open state still fully reveals content.
  const resizeObserver = new ResizeObserver(() => {
    if (btn.classList.contains('open')) {
      panel.style.maxHeight = panel.scrollHeight + 'px';
    }
  });
  resizeObserver.observe(panel);

  // Optional: when transition ends and it's open, remove inline maxHeight so future content
  // that grows won't be constrained (but we keep it here to be safe).
  panel.addEventListener('transitionend', (e) => {
    if (e.propertyName === 'max-height' && btn.classList.contains('open')) {
      // keep the inline maxHeight to avoid jump on close; comment this out if you prefer removing:
      // panel.style.maxHeight = panel.scrollHeight + 'px';
      // (we're leaving it as-is so toggle stays stable)
    }
  });
});




// -------hamburger------


  const hamburger = document.getElementById("hamburger");
  const sideMenu = document.getElementById("sideMenu");
  const closeMenu = document.getElementById("closeMenu");

  hamburger.addEventListener("click", () => {
    if (window.innerWidth <= 1025) {
      sideMenu.classList.add("active");
      document.body.style.overflow = "hidden";
    }
  });

  closeMenu.addEventListener("click", () => {
    sideMenu.classList.remove("active");
    document.body.style.overflow = "";
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 1025) {
      sideMenu.classList.remove("active");
      document.body.style.overflow = "";
    }
  });



// ----------------1025 px screen size slide-------------





// ----------------768 px screen size slide-------------

(function () {
  const track = document.querySelector('.harvest-track');
  const slides = Array.from(document.querySelectorAll('.harvest-slide'));
  const prevBtn = document.querySelector('.harvest-prev');
  const nextBtn = document.querySelector('.harvest-next');
  const indicatorsWrap = document.querySelector('.harvest-indicators');

  let index = 0;
  const total = slides.length;

  // -----------------------
  // CREATE DOTS
  // -----------------------
  slides.forEach((_, i) => {
    const dot = document.createElement('div');
    dot.className = 'harvest-dot';

    if (i === 0) dot.classList.add('harvest-active');

    dot.addEventListener('click', () => moveTo(i));
    indicatorsWrap.appendChild(dot);
  });

  const dots = indicatorsWrap.querySelectorAll('.harvest-dot');

  function updateSlide() {
    track.style.transform = `translateX(-${index * 100}%)`;

    dots.forEach(d => d.classList.remove('harvest-active'));
    dots[index].classList.add('harvest-active');
  }

  function moveTo(i) {
    index = (i + total) % total;
    updateSlide();
  }

  // -----------------------
  // BUTTON NAVIGATION
  // -----------------------
  prevBtn.addEventListener('click', () => moveTo(index - 1));
  nextBtn.addEventListener('click', () => moveTo(index + 1));

  // =========================
  // TOUCH SWIPE SUPPORT
  // =========================

  let startX = 0;
  let endX = 0;

  track.addEventListener('touchstart', (e) => {
    startX = e.touches[0].clientX;
  });

  track.addEventListener('touchmove', (e) => {
    endX = e.touches[0].clientX;
  });

  track.addEventListener('touchend', () => {
    let diff = startX - endX;

    if (diff > 50) {
      // Swipe LEFT → Next
      moveTo(index + 1);
    } 
    else if (diff < -50) {
      // Swipe RIGHT → Prev
      moveTo(index - 1);
    }
  });

})();





// =========================
// TAP TO HIDE / SHOW TEXT
// =========================

const carousel = document.querySelector('.harvest-carousel');
const headerText = document.querySelector('.under-h2');
const clickText = document.querySelector('.click-text');

let textHidden = false;

carousel.addEventListener('touchstart', () => {

  if (!textHidden) {
    // Slide OUT
    headerText.classList.add('hide-up');
    clickText.classList.add('hide-down');
    textHidden = true;

  } else {
    // Slide BACK IN
    headerText.classList.remove('hide-up');
    clickText.classList.remove('hide-down');
    textHidden = false;
  }

});


