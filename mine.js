/**
 * =========================================================================
 * PERSONALIZATION CONFIGURATION
 * Edit everything below in one place to customize your birthday universe.
 * =========================================================================
 */
const UNIVERSE_CONFIG = {
  // 1. Names & Secret Password
  herName: "My Love",
  myName: "Abdullah",
  secretPassword: "11/11",

  // 2. Important Dates (Format: YYYY-MM-DDTHH:mm:ss)
  ourStartDate: "2024-11-11T00:00:00",
  iLoveYouDate: "2025-06-22",
  iLoveYouDisplay: "July 22, 2025",
  iLoveYouStory:
    "حسيت إن الزمن وقف في اللحظة اللي قولتلك فيها بحبك.. ولما بصيت في عينيكي، عرفت إن قلبي أخيرًا لقى المكان اللي ينتمي ليه، لقى بيته اللي مش عايز يخرج منه أبدًا.",

  // 3. Background Music Path (Place your MP3 inside assets/music/)
  musicPath: "/Amr Diab - Bayen Habeit (Official Lyric Video) ｜ (كلمات) عمرو دياب - باين حبيت.mp3",

  // 4. Main Animated Love Letter
  loveLetterText: `كل سنه وانتي طيبه يا أجمل روح دخلت حياتي.. ❤️

عارفة؟ قبل ما أعرفك، مكنتش أتخيل إن شخص واحد ممكن يخلّي للحياة طعم مختلف بالشكل ده، وإن مجرد وجوده يقدر يحوّل الأيام العادية لحاجات حلوة تستاهل تتحكي وتتحفظ في القلب.

إنتي بالنسبالي مش مجرد شخص بحبه، إنتي بقيتي حتة من راحتي، ومكاني اللي بحس فيه إني في بيتي مهما كنت بعيد. كل ضحكة ضحكناها سوا، وكل كلامنا اللي مكنّاش بنحس معاه بالوقت، وكل لحظة صغيرة جمعتنا، بقت من أحب الحاجات لقلبي.

النهارده مش مجرد يوم بنحتفل فيه بعيد ميلادك، ده يوم اتولدت فيه إنسانة وجودها لوحده بيخلّي الدنيا أحلى، وبيخلّي في حياة ناس كتير سبب للابتسامة.. وأنا أكتر واحد محظوظ بوجودك في حياته.

بتمنالك في سنتك الجديدة كل حاجة حلوة نفسك فيها، وكل حلم مستنياه يتحقق، وكل فرحة عاوزها قلبك توصلك. ونفسي أفضل دايمًا جنبك، أشاركك أيامك الحلوة، وأكون سند ليكي في الأيام الصعبة، وأمسك إيدك في كل خطوة جاية.

كل سنة وإنتي حبيبتي، وضحكتي، وأجمل حاجة حصلتلي.. ويا رب كل أعياد ميلادك الجاية أكون جنبك ونحتفل بيها ف بيتنا ونفضل نكبر ونحقق أحلامنا سوا. بحبك أكتر من أي كلام ممكن يوصفه. ❤️`,

  // 5. Scrapbook Memories Gallery (Place your photos inside assets/images/)
  memories: [
    {
      src: "/img/1.jpeg",
      caption: "من هنا بدأت حكايتنا",
      story: "فاكر اللحظة دي كويس أوي.. فاكر إحساسي وأنا معاكي، كل حاجة كانت سهلة وحلوة، وكأن وجودك جنبي هو كل اللي كنت محتاجه"
    },
    {
      src: "/img/2.jpeg",
      caption: "أحلى ضحكة في عيني",
      story: "كل ما الدنيا تضيق بيا، ببص على ضحكتك دي، وبحس إن كل حاجة رجعت لمكانها وإن قلبي أخيرًا ارتاح.. إنتِ راحتي وسط كل دوشة الدنيا."
    },
    {
      src: "/img/3.jpeg",
      caption: "غروب مش هنساه",
      story: "السما كانت مليانة ألوان بين الوردي والدهبي، بس رغم كل الجمال ده، مكنش في حاجة أجمل من وجودك قدامي."
    },
    {
      src: "/img/4.jpeg",
      caption: "أنا وإنتي قصاد الدنيا",
      story: "لحظة من ألف لحظة خلتني أتأكد إني مش عايز أكمل مشوار عمري مع حد غيرك"
    },
    {
      src: "/img/5.jpeg",
      caption: "إنتي أحلى صدفة",
      story: "من وسط كل الطرق اللي كان ممكن أمشيها، كانت أحلى حاجة إني قابلتك.. ومن يومها وأنا مش عايز طريق غير اللي يجمعني بيكي"
    }
  ],

  // 6. Interactive "Little Things I Love About You" Cards
  littleThings: [
    {
      prompt: "عيونك وهي بتنور...",
      secret: "لما بتتكلمي عن حاجة بتحبيها، عينيكي بتلمع ووشك كله بينوّر، وفي اللحظة دي ببقى مش قادر أبص بعيد عنك.. كأن مفيش حاجة في الدنيا تستاهل أبص عليها غيرك."
    },
    {
      prompt: "قلبك الحنين...",
      secret: "إنتي عندك طريقة غريبة في الاهتمام، بتحسي باللي حواليكي وبتخافي على اللي بتحبيهم من غير ما تستني مقابل.. وصدقيني، إن قلبي يكون محبوب من واحدة حنينة زيك دي من أجمل الهدايا اللي خدتها من الدنيا"
    },
    {
      prompt: "ضحكتك...",
      secret: "ضحكتك بالنسبالي أحلى صوت ممكن تسمعه وداني.. كفاية أسمعها عشان يومي الوحش يتقلب حلو في ثانية، وكأن مفيش حاجة في الدنيا تقدر تضايقني طول ما إنتي بتضحكي"
    },
    {
      prompt: "راحتي وأنا معاكي...",
      secret: "معاكي مش محتاج أمثّل أو أخبي أي حاجة جوايا، ببقى على طبيعتي بكل تفاصيلها.. إنتِ هدوئي وسط دوشة الدنيا، والمكان اللي مهما الدنيا تاخدني بعيد عنه، أفضل نفسي أرجعله."
    }
  ],

  // 7. Final Surprise Message (Revealed after tapping the glowing heart 5 times)
  finalSurpriseMessage:
    "لو كان قدامي إني أعيش العمر ده من أوله وجديد، هختار أدور عليكي في كل حتة في الدنيا، وأفضل أدور لحد ما ألاقيكي، وأحبك من أول وجديد كأنها أول مرة.. لأن قلبي حتى لو رجع بيه الزمن ألف مرة، هيختارِك إنتِ في كل مرة  كل سنة وإنتِ حبيبتي، وأجمل اختيار اختاره قلبي، والشخص اللي نفسي يفضل معايا في كل اللي جاي.. يا أغلى وأحب إنسانة لقلبي. ♥",

  // 8. EmailJS Configuration (To deliver her message straight to abdullahezat71@gmail.com)
  emailJS: {
    publicKey: "SAQxD8XcoSpIzdijZ",
    serviceId: "service_z9hzial",
    templateId: "template_s7grfsu",
    recipientEmail: "abdullahezat71@gmail.com",
    faloultyEmail: "aseif9482@gmail.com"
  }
};

/**
 * =========================================================================
 * APPLICATION ENGINE (No edits required below unless customizing behavior)
 * =========================================================================
 */
document.addEventListener("DOMContentLoaded", () => {
  injectPersonalization();
  initCosmicCanvas();
  initAudioController();
  initLoginStage();
  initEnvelopeStage();
  initRelationshipCounter();
  initGalleryAndLightbox();
  initLoveMoments();
  initMessageForm();
  initFinalSurprise();
});

/* ---------------------------------------------------------
   1. INJECT PERSONALIZED TEXT & DATES
   --------------------------------------------------------- */
function injectPersonalization() {
  document.querySelectorAll(".her-name-slot").forEach((el) => {
    el.textContent = UNIVERSE_CONFIG.herName;
  });

  document.querySelectorAll(".my-name-slot").forEach((el) => {
    el.textContent = UNIVERSE_CONFIG.myName;
  });

  const dateEl = document.getElementById("love-date-display");
  if (dateEl) {
    dateEl.textContent = UNIVERSE_CONFIG.iLoveYouDisplay;
    dateEl.setAttribute("datetime", UNIVERSE_CONFIG.iLoveYouDate);
  }

  const storyEl = document.getElementById("love-date-story");
  if (storyEl) {
    storyEl.textContent = UNIVERSE_CONFIG.iLoveYouStory;
  }

  const finalSurpriseEl = document.getElementById("final-surprise-text");
  if (finalSurpriseEl) {
    finalSurpriseEl.textContent = UNIVERSE_CONFIG.finalSurpriseMessage;
  }
}

/* ---------------------------------------------------------
   2. FLOATING HEARTS & STARDUST PARTICLE CANVAS
   --------------------------------------------------------- */
function initCosmicCanvas() {
  const canvas = document.getElementById("universe-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");

  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  window.addEventListener("resize", () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  const particles = [];
  const particleCount = Math.min(55, Math.floor(width / 22));

  class Particle {
    constructor() {
      this.reset(true);
    }

    reset(initial = false) {
      this.x = Math.random() * width;
      this.y = initial ? Math.random() * height : height + 20;
      this.isHeart = Math.random() > 0.55;
      this.size = this.isHeart ? Math.random() * 9 + 6 : Math.random() * 2.5 + 1;
      this.speedY = Math.random() * 0.65 + 0.25;
      this.drift = (Math.random() - 0.5) * 0.4;
      this.opacity = Math.random() * 0.55 + 0.18;
      this.phase = Math.random() * Math.PI * 2;
    }

    update() {
      this.y -= this.speedY;
      this.phase += 0.02;
      this.x += Math.sin(this.phase) * 0.35 + this.drift;

      if (this.y < -30) {
        this.reset(false);
      }
    }

    draw() {
      ctx.save();
      ctx.globalAlpha = this.opacity;

      if (this.isHeart) {
        ctx.fillStyle = "#ff758f";
        const s = this.size;
        const top = s * 0.3;
        ctx.beginPath();
        ctx.moveTo(this.x, this.y + top);
        ctx.bezierCurveTo(this.x, this.y, this.x - s / 2, this.y, this.x - s / 2, this.y + top);
        ctx.bezierCurveTo(this.x - s / 2, this.y + (s + top) / 2, this.x, this.y + (s + top) / 1.4, this.x, this.y + s);
        ctx.bezierCurveTo(this.x, this.y + (s + top) / 1.4, this.x + s / 2, this.y + (s + top) / 2, this.x + s / 2, this.y + top);
        ctx.bezierCurveTo(this.x + s / 2, this.y, this.x, this.y, this.x, this.y + top);
        ctx.fill();
      } else {
        ctx.fillStyle = "#ffe5ec";
        ctx.shadowBlur = 8;
        ctx.shadowColor = "#ffb3c6";
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.restore();
    }
  }

  for (let i = 0; i < particleCount; i++) {
    particles.push(new Particle());
  }

  function animate() {
    ctx.clearRect(0, 0, width, height);
    for (const p of particles) {
      p.update();
      p.draw();
    }
    requestAnimationFrame(animate);
  }

  animate();
}

/* ---------------------------------------------------------
   3. BACKGROUND MUSIC CONTROLLER
   --------------------------------------------------------- */
let audioController = null;

function initAudioController() {
  const audio = document.getElementById("bg-music");
  const player = document.getElementById("music-player");
  const toggleBtn = document.getElementById("music-toggle");
  const statusText = document.getElementById("music-status-text");
  const volumeSlider = document.getElementById("music-volume");
  const autoplayToast = document.getElementById("autoplay-prompt");

  audio.src = UNIVERSE_CONFIG.musicPath;
  audio.volume = parseFloat(volumeSlider.value);

  function updateUI(playing) {
    if (playing) {
      player.classList.add("is-playing");
      statusText.textContent = "Pause";
      autoplayToast.classList.add("hidden");
    } else {
      player.classList.remove("is-playing");
      statusText.textContent = "Play Music";
    }
  }

  function startMusic() {
    player.classList.remove("hidden");
    const playPromise = audio.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => updateUI(true))
        .catch(() => {
          updateUI(false);
          autoplayToast.classList.remove("hidden");
        });
    }
  }

  toggleBtn.addEventListener("click", () => {
    if (audio.paused) {
      audio.play().then(() => updateUI(true)).catch(() => {});
    } else {
      audio.pause();
      updateUI(false);
    }
  });

  volumeSlider.addEventListener("input", (e) => {
    audio.volume = parseFloat(e.target.value);
  });

  audioController = { startMusic };
}

/* ---------------------------------------------------------
   4. STAGE 1: SECRET LOGIN SCREEN
   --------------------------------------------------------- */
function initLoginStage() {
  const form = document.getElementById("login-form");
  const input = document.getElementById("secret-input");
  const card = document.getElementById("login-card");
  const errorEl = document.getElementById("login-error");
  const loginStage = document.getElementById("login-stage");
  const envelopeStage = document.getElementById("envelope-stage");

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const entered = input.value.trim();

    if (entered === UNIVERSE_CONFIG.secretPassword) {
      errorEl.textContent = "";
      if (audioController) audioController.startMusic();

      loginStage.classList.add("fade-out");
      setTimeout(() => {
        loginStage.classList.add("hidden");
        envelopeStage.classList.remove("hidden");
      }, 850);
    } else {
      errorEl.textContent = "قربتي يا حبيبتي...♥";
      card.classList.remove("shake");
      void card.offsetWidth; // Force reflow for repeated shake
      card.classList.add("shake");
      input.value = "";
      input.focus();
    }
  });
}

/* ---------------------------------------------------------
   5. STAGE 2: INTERACTIVE ENVELOPE EXPERIENCE
   --------------------------------------------------------- */
function initEnvelopeStage() {
  const wrapper = document.getElementById("envelope-wrapper");
  const hint = document.getElementById("envelope-hint");
  const enterBtn = document.getElementById("enter-universe-btn");
  const envelopeStage = document.getElementById("envelope-stage");
  const mainUniverse = document.getElementById("main-universe");

  let isOpened = false;

  function openEnvelope() {
    if (isOpened) return;
    isOpened = true;
    wrapper.classList.add("opened");
    hint.style.opacity = "0";
  }

  wrapper.addEventListener("click", (e) => {
    if (e.target.closest("#enter-universe-btn")) return;
    openEnvelope();
  });

  wrapper.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      openEnvelope();
    }
  });

  enterBtn.addEventListener("click", () => {
    envelopeStage.classList.add("fade-out");
    setTimeout(() => {
      envelopeStage.classList.add("hidden");
      mainUniverse.classList.remove("hidden");
      requestAnimationFrame(() => {
        mainUniverse.classList.add("visible");
      });
      initMainUniverseExperiences();
    }, 900);
  });
}

/* ---------------------------------------------------------
   6. MAIN UNIVERSE: PARALLAX, SCROLL REVEAL & TYPEWRITER
   --------------------------------------------------------- */
function initMainUniverseExperiences() {
  initHeroParallax();
  initScrollRevealAndNav();
  initTypewriterLetter();
}

function initHeroParallax() {
  const layer = document.querySelector(".parallax-layer");
  if (!layer || window.matchMedia("(pointer: coarse)").matches) return;

  window.addEventListener("mousemove", (e) => {
    const x = (window.innerWidth / 2 - e.clientX) * 0.025;
    const y = (window.innerHeight / 2 - e.clientY) * 0.025;
    layer.style.transform = `translate3d(${x}px, ${y}px, 0)`;
  });
}

function initScrollRevealAndNav() {
  const sections = document.querySelectorAll(".reveal-section");
  const navDots = document.querySelectorAll(".nav-dot");
  const allChapters = document.querySelectorAll("header[id], section[id], footer[id]");

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
        }
      });
    },
    { threshold: 0.14 }
  );

  sections.forEach((sec) => revealObserver.observe(sec));

  const navObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute("id");
          navDots.forEach((dot) => {
            dot.classList.toggle("active", dot.getAttribute("href") === `#${id}`);
          });
        }
      });
    },
    { threshold: 0.45 }
  );

  allChapters.forEach((chap) => navObserver.observe(chap));
}

function initTypewriterLetter() {
  const output = document.getElementById("typewriter-output");
  const replayBtn = document.getElementById("replay-letter-btn");
  const letterSection = document.getElementById("letter-section");
  const fullText = UNIVERSE_CONFIG.loveLetterText;

  let index = 0;
  let timerId = null;
  let hasStarted = false;

  function typeNextChar() {
    if (index < fullText.length) {
      output.textContent += fullText.charAt(index);
      const currentChar = fullText.charAt(index);
      index++;
      const delay = currentChar === "." || currentChar === "\n" ? 180 : 32;
      timerId = setTimeout(typeNextChar, delay);
    }
  }

  function startTyping() {
    clearTimeout(timerId);
    output.textContent = "";
    index = 0;
    typeNextChar();
  }

  const observer = new IntersectionObserver(
    (entries) => {
      if (entries[0].isIntersecting && !hasStarted) {
        hasStarted = true;
        startTyping();
      }
    },
    { threshold: 0.3 }
  );

  observer.observe(letterSection);
  replayBtn.addEventListener("click", startTyping);
}

/* ---------------------------------------------------------
   7. REAL-TIME RELATIONSHIP COUNTER
   --------------------------------------------------------- */
function initRelationshipCounter() {
  const startTimestamp = new Date(UNIVERSE_CONFIG.ourStartDate).getTime();
  const daysEl = document.getElementById("count-days");
  const hoursEl = document.getElementById("count-hours");
  const minutesEl = document.getElementById("count-minutes");
  const secondsEl = document.getElementById("count-seconds");

  function pad(num) {
    return String(num).padStart(2, "0");
  }

  function updateClock() {
    const now = Date.now();
    const diff = Math.max(0, now - startTimestamp);

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    const seconds = Math.floor((diff / 1000) % 60);

    daysEl.textContent = days;
    hoursEl.textContent = pad(hours);
    minutesEl.textContent = pad(minutes);
    secondsEl.textContent = pad(seconds);
  }

  updateClock();
  setInterval(updateClock, 1000);
}

/* ---------------------------------------------------------
   8. SCRAPBOOK GALLERY & LIGHTBOX
   --------------------------------------------------------- */
function initGalleryAndLightbox() {
  const grid = document.getElementById("scrapbook-gallery");
  const lightbox = document.getElementById("lightbox");
  const lbImg = document.getElementById("lightbox-img");
  const lbCaption = document.getElementById("lightbox-caption");
  const lbStory = document.getElementById("lightbox-story");
  const closeBtn = document.getElementById("lightbox-close");
  const prevBtn = document.getElementById("lightbox-prev");
  const nextBtn = document.getElementById("lightbox-next");

  let currentIndex = 0;

  UNIVERSE_CONFIG.memories.forEach((memory, idx) => {
    const card = document.createElement("article");
    card.className = "polaroid-card";
    card.setAttribute("tabindex", "0");
    card.setAttribute("role", "button");
    card.setAttribute("aria-label", `View memory: ${memory.caption}`);

    card.innerHTML = `
      <div class="polaroid-frame">
        <img src="${memory.src}" alt="${memory.caption}" loading="lazy" />
      </div>
      <h3 class="polaroid-caption">${memory.caption}</h3>
      <span class="polaroid-hint">Tap to read story</span>
    `;

    card.addEventListener("click", () => openLightbox(idx));
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openLightbox(idx);
      }
    });

    grid.appendChild(card);
  });

  function renderLightboxItem(idx) {
    const item = UNIVERSE_CONFIG.memories[idx];
    lbImg.src = item.src;
    lbImg.alt = item.caption;
    lbCaption.textContent = item.caption;
    lbStory.textContent = item.story;
  }

  function openLightbox(idx) {
    currentIndex = idx;
    renderLightboxItem(currentIndex);
    lightbox.classList.remove("hidden");
  }

  function closeLightbox() {
    lightbox.classList.add("hidden");
  }

  function showPrev() {
    currentIndex = (currentIndex - 1 + UNIVERSE_CONFIG.memories.length) % UNIVERSE_CONFIG.memories.length;
    renderLightboxItem(currentIndex);
  }

  function showNext() {
    currentIndex = (currentIndex + 1) % UNIVERSE_CONFIG.memories.length;
    renderLightboxItem(currentIndex);
  }

  closeBtn.addEventListener("click", closeLightbox);
  prevBtn.addEventListener("click", showPrev);
  nextBtn.addEventListener("click", showNext);

  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  document.addEventListener("keydown", (e) => {
    if (lightbox.classList.contains("hidden")) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") showPrev();
    if (e.key === "ArrowRight") showNext();
  });
}

/* ---------------------------------------------------------
   9. INTERACTIVE "LITTLE THINGS I LOVE ABOUT YOU"
   --------------------------------------------------------- */
function initLoveMoments() {
  const grid = document.getElementById("moments-grid");

  UNIVERSE_CONFIG.littleThings.forEach((item) => {
    const card = document.createElement("div");
    card.className = "moment-card";
    card.setAttribute("role", "button");
    card.setAttribute("tabindex", "0");
    card.setAttribute("aria-expanded", "false");

    card.innerHTML = `
      <span class="moment-icon" aria-hidden="true">♥</span>
      <p class="moment-prompt">${item.prompt}</p>
      <p class="moment-secret hidden">${item.secret}</p>
    `;

    function toggleCard() {
      const isRevealed = card.classList.toggle("revealed");
      card.setAttribute("aria-expanded", String(isRevealed));
      card.querySelector(".moment-prompt").classList.toggle("hidden", isRevealed);
      card.querySelector(".moment-secret").classList.toggle("hidden", !isRevealed);
    }

    card.addEventListener("click", toggleCard);
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        toggleCard();
      }
    });

    grid.appendChild(card);
  });
}

/* ---------------------------------------------------------
   10. MESSAGE FROM HER TO ME (EMAILJS + MAILTO FALLBACK)
   --------------------------------------------------------- */
function initMessageForm() {
  const form = document.getElementById("her-message-form");
  const nameInput = document.getElementById("sender-name");
  const msgInput = document.getElementById("her-message-text");
  const submitBtn = document.getElementById("send-message-btn");
  const faloultyBtn = document.getElementById("send-faloulty-btn");
  const feedback = document.getElementById("form-feedback");

  const { publicKey, serviceId, templateId, recipientEmail, faloultyEmail } = UNIVERSE_CONFIG.emailJS;
  const isEmailJSConfigured =
    window.emailjs &&
    publicKey !== "YOUR_EMAILJS_PUBLIC_KEY" &&
    serviceId !== "YOUR_EMAILJS_SERVICE_ID" &&
    templateId !== "YOUR_EMAILJS_TEMPLATE_ID";

  if (isEmailJSConfigured) {
    emailjs.init(publicKey);
  }

  let isSubmitting = false;

  async function sendMessage(targetEmail, activeBtn) {
    if (isSubmitting) return;

    const messageText = msgInput.value.trim();
    const senderName = nameInput.value.trim() || UNIVERSE_CONFIG.herName;

    if (!messageText) {
      feedback.textContent = "Write a little note from your heart first ♥";
      msgInput.focus();
      return;
    }

    isSubmitting = true;
    submitBtn.disabled = true;
    faloultyBtn.disabled = true;
    feedback.textContent = "Sending your words across our universe...";

    if (isEmailJSConfigured) {
      try {
        await emailjs.send(serviceId, templateId, {
          to_email: targetEmail,
          from_name: senderName,
          message: messageText
        });

        feedback.textContent = "Your message has landed safely. Thank you, my love ♥";
        form.reset();
      } catch (err) {
        feedback.textContent = "Something interrupted the stars. Please try sending once more ♥";
      }
    } else {
      // Fallback: Opens default mail app pre-addressed to the chosen recipient
      const subject = encodeURIComponent(`A Birthday Note from ${senderName} ♥`);
      const body = encodeURIComponent(messageText);
      window.location.href = `mailto:${targetEmail}?subject=${subject}&body=${body}`;
      feedback.textContent =
        "Opening your email app so your note reaches them directly ♥";
    }

    isSubmitting = false;
    submitBtn.disabled = false;
    faloultyBtn.disabled = false;
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    sendMessage(recipientEmail, submitBtn);
  });

  faloultyBtn.addEventListener("click", () => {
    sendMessage(faloultyEmail, faloultyBtn);
  });
}

/* ---------------------------------------------------------
   11. CREATIVE FINAL SURPRISE
   "One last thing..." -> big heart -> tap it 5 times -> the
   screen goes dark and the final message is typed out.
   --------------------------------------------------------- */
function initFinalSurprise() {
  const lastBtn = document.getElementById("lastBtn");
  const heart = document.getElementById("bigHeart");
  const hint = document.getElementById("tapHint");
  const ending = document.getElementById("ending");
  const endText = document.getElementById("endText");

  const targetTaps = 5;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let taps = 0;

  // Center point of an element on screen
  function center(el) {
    const r = el.getBoundingClientRect();
    return [r.left + r.width / 2, r.top + r.height / 2];
  }

  // Burst of little hearts around a point
  function burst(x, y, n) {
    if (reduced) return;
    for (let i = 0; i < n; i++) {
      const el = document.createElement("span");
      const angle = Math.random() * Math.PI * 2;
      const dist = 40 + Math.random() * 90;
      el.className = "pop";
      el.textContent = "♥";
      el.style.cssText = `left:${x}px;top:${y}px;--x:${Math.cos(angle) * dist}px;--y:${Math.sin(angle) * dist - 30}px`;
      document.body.appendChild(el);
      setTimeout(() => el.remove(), 1300);
    }
  }

  // Step 1: "One last thing..." button reveals the heart
  lastBtn.addEventListener("click", () => {
    lastBtn.classList.add("hidden");
    heart.classList.remove("hidden");
    hint.classList.remove("hidden");
    hint.textContent = "Tap the heart. It has something to tell you...";
  });

  // Step 2: every tap makes the heart bigger and releases tiny hearts
  heart.addEventListener("click", () => {
    if (taps >= targetTaps) return;
    taps++;

    const [x, y] = center(heart);
    heart.style.transform = `scale(${1 + taps * 0.18})`;
    burst(x, y, 6 + taps * 2);
    hint.textContent = taps < targetTaps ? `${targetTaps - taps} more...` : "";

    if (taps === targetTaps) setTimeout(showEnding, 500);
  });

  // Step 3: dark screen + final message typed letter by letter
  async function showEnding() {
    endText.textContent = "";
    ending.hidden = false;
    requestAnimationFrame(() => ending.classList.add("show"));
    await new Promise((r) => setTimeout(r, 1800));

    for (const ch of UNIVERSE_CONFIG.finalSurpriseMessage) {
      endText.textContent += ch;
      await new Promise((r) => setTimeout(r, reduced ? 5 : 70));
    }

    // After the message is finished, a tap closes the screen
    setTimeout(() => {
      ending.onclick = () => {
        ending.classList.remove("show");
        setTimeout(() => (ending.hidden = true), 2000);
      };
    }, 500);
  }
}