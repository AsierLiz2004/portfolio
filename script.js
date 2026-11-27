/* =========================================================
   PORTFOLIO ASIER LIZCANO
   script.js
========================================================= */


/* =========================================================
   ELEMENTOS PRINCIPALES
========================================================= */

const scrollProgress = document.getElementById("scrollProgress");

const mobileMenuButton = document.getElementById("mobileMenuButton");
const mainNav = document.getElementById("mainNav");

const navLinks = document.querySelectorAll(".nav-link");

const sections = document.querySelectorAll("main section[id]");

const zoomButtons = document.querySelectorAll(".zoom-btn");

const imageModal = document.getElementById("imageModal");
const imageModalBackdrop = document.getElementById("imageModalBackdrop");
const imageModalClose = document.getElementById("imageModalClose");
const imageModalImage = document.getElementById("imageModalImage");
const imageModalTitle = document.getElementById("imageModalTitle");



/* =========================================================
   1. BARRA DE PROGRESO SUPERIOR
========================================================= */

function updateScrollProgress() {

  if (!scrollProgress) return;

  const scrollTop =
    window.scrollY ||
    document.documentElement.scrollTop;

  const scrollHeight =
    document.documentElement.scrollHeight -
    document.documentElement.clientHeight;

  if (scrollHeight <= 0) {
    scrollProgress.style.width = "0%";
    return;
  }

  const progress =
    (scrollTop / scrollHeight) * 100;

  scrollProgress.style.width =
    `${progress}%`;

}


window.addEventListener(
  "scroll",
  updateScrollProgress
);


updateScrollProgress();



/* =========================================================
   2. MENÚ MÓVIL
========================================================= */

if (mobileMenuButton && mainNav) {

  mobileMenuButton.addEventListener(
    "click",
    () => {

      mainNav.classList.toggle("open");

      mobileMenuButton.classList.toggle("active");

    }
  );

}


/* cerrar menú al pulsar una opción */

navLinks.forEach((link) => {

  link.addEventListener(
    "click",
    () => {

      if (mainNav) {
        mainNav.classList.remove("open");
      }

      if (mobileMenuButton) {
        mobileMenuButton.classList.remove("active");
      }

    }
  );

});



/* =========================================================
   3. SCROLL SUAVE
========================================================= */

const internalLinks =
  document.querySelectorAll('a[href^="#"]');


internalLinks.forEach((link) => {

  link.addEventListener(
    "click",
    (event) => {

      const href =
        link.getAttribute("href");

      if (!href || href === "#") return;

      const target =
        document.querySelector(href);

      if (!target) return;

      event.preventDefault();

      const header =
        document.querySelector(".site-header");

      const headerHeight =
        header ? header.offsetHeight : 0;

      const targetPosition =
        target.getBoundingClientRect().top +
        window.scrollY -
        headerHeight;

      window.scrollTo({
        top: targetPosition,
        behavior: "smooth"
      });

    }
  );

});



/* =========================================================
   4. MARCAR SECCIÓN ACTIVA EN EL MENÚ
========================================================= */

function updateActiveSection() {

  let currentSection = "";

  const header =
    document.querySelector(".site-header");

  const headerHeight =
    header ? header.offsetHeight : 0;


  sections.forEach((section) => {

    const sectionTop =
      section.offsetTop -
      headerHeight -
      120;

    const sectionHeight =
      section.offsetHeight;

    if (
      window.scrollY >= sectionTop &&
      window.scrollY <
      sectionTop + sectionHeight
    ) {

      currentSection =
        section.getAttribute("id");

    }

  });


  navLinks.forEach((link) => {

    link.classList.remove("active");

    const linkTarget =
      link
        .getAttribute("href")
        ?.replace("#", "");

    if (
      linkTarget === currentSection
    ) {

      link.classList.add("active");

    }

  });

}


window.addEventListener(
  "scroll",
  updateActiveSection
);


updateActiveSection();



/* =========================================================
   5. HEADER CON SOMBRA AL HACER SCROLL
========================================================= */

const siteHeader =
  document.querySelector(".site-header");


function updateHeader() {

  if (!siteHeader) return;

  if (window.scrollY > 20) {

    siteHeader.classList.add(
      "header-scrolled"
    );

  } else {

    siteHeader.classList.remove(
      "header-scrolled"
    );

  }

}


window.addEventListener(
  "scroll",
  updateHeader
);


updateHeader();



/* =========================================================
   6. ANIMACIONES DE ENTRADA AL HACER SCROLL
========================================================= */

const revealElements =
  document.querySelectorAll(
    `
      .section-heading,
      .about-photo-column,
      .about-content,
      .timeline-item,
      .skill-category,
      .project-card,
      .language-card,
      .language-map,
      .contact-main,
      .contact-card
    `
  );


revealElements.forEach((element) => {

  element.classList.add(
    "reveal"
  );

});


const revealObserver =
  new IntersectionObserver(

    (entries, observer) => {

      entries.forEach((entry) => {

        if (entry.isIntersecting) {

          entry.target.classList.add(
            "reveal-visible"
          );

          observer.unobserve(
            entry.target
          );

        }

      });

    },

    {
      threshold: 0.12
    }

  );


revealElements.forEach((element) => {

  revealObserver.observe(element);

});



/* =========================================================
   7. ANIMACIÓN INICIAL DE LA PORTADA
========================================================= */

window.addEventListener(
  "load",
  () => {

    const heroContent =
      document.querySelector(
        ".hero-content"
      );

    const heroVisual =
      document.querySelector(
        ".hero-visual"
      );


    if (heroContent) {

      setTimeout(
        () => {

          heroContent.classList.add(
            "hero-loaded"
          );

        },
        150
      );

    }


    if (heroVisual) {

      setTimeout(
        () => {

          heroVisual.classList.add(
            "hero-loaded"
          );

        },
        350
      );

    }

  }
);



/* =========================================================
   8. MOVIMIENTO SUAVE DE LA FOTO CON EL RATÓN
========================================================= */

const heroVisual =
  document.querySelector(
    ".hero-visual"
  );


if (heroVisual) {

  heroVisual.addEventListener(
    "mousemove",
    (event) => {

      const rect =
        heroVisual.getBoundingClientRect();

      const x =
        event.clientX -
        rect.left;

      const y =
        event.clientY -
        rect.top;

      const centerX =
        rect.width / 2;

      const centerY =
        rect.height / 2;

      const rotateY =
        ((x - centerX) /
          centerX) * 3;

      const rotateX =
        -(
          (y - centerY) /
          centerY
        ) * 3;


      heroVisual.style.transform =
        `
          perspective(1000px)
          rotateX(${rotateX}deg)
          rotateY(${rotateY}deg)
        `;

    }
  );


  heroVisual.addEventListener(
    "mouseleave",
    () => {

      heroVisual.style.transform =
        `
          perspective(1000px)
          rotateX(0deg)
          rotateY(0deg)
        `;

    }
  );

}



/* =========================================================
   9. MODAL DE IMÁGENES DE PROYECTOS
========================================================= */

function openImageModal(
  imageSrc,
  title
) {

  if (
    !imageModal ||
    !imageModalImage
  ) return;


  imageModalImage.src =
    imageSrc;

  imageModalImage.alt =
    title || "Imagen del proyecto";


  if (imageModalTitle) {

    imageModalTitle.textContent =
      title || "";

  }


  imageModal.classList.add(
    "active"
  );

  imageModal.setAttribute(
    "aria-hidden",
    "false"
  );


  document.body.classList.add(
    "modal-open"
  );

}


function closeImageModal() {

  if (!imageModal) return;


  imageModal.classList.remove(
    "active"
  );

  imageModal.setAttribute(
    "aria-hidden",
    "true"
  );


  document.body.classList.remove(
    "modal-open"
  );


  setTimeout(
    () => {

      if (imageModalImage) {

        imageModalImage.src = "";

      }

    },
    250
  );

}


zoomButtons.forEach((button) => {

  button.addEventListener(
    "click",
    () => {

      const image =
        button.dataset.image;

      const title =
        button.dataset.title;


      if (!image) return;


      openImageModal(
        image,
        title
      );

    }
  );

});


if (imageModalClose) {

  imageModalClose.addEventListener(
    "click",
    closeImageModal
  );

}


if (imageModalBackdrop) {

  imageModalBackdrop.addEventListener(
    "click",
    closeImageModal
  );

}


document.addEventListener(
  "keydown",
  (event) => {

    if (
      event.key === "Escape" &&
      imageModal?.classList.contains(
        "active"
      )
    ) {

      closeImageModal();

    }

  }
);



/* =========================================================
   10. PEQUEÑO EFECTO 3D EN TARJETAS DE PROYECTOS
========================================================= */

const projectCards =
  document.querySelectorAll(
    ".project-card"
  );


projectCards.forEach((card) => {

  card.addEventListener(
    "mousemove",
    (event) => {

      /* no aplicarlo en móvil */

      if (
        window.innerWidth < 900
      ) return;


      const rect =
        card.getBoundingClientRect();

      const x =
        event.clientX -
        rect.left;

      const y =
        event.clientY -
        rect.top;

      const centerX =
        rect.width / 2;

      const centerY =
        rect.height / 2;


      const rotateX =
        -(
          (y - centerY) /
          centerY
        ) * 2;

      const rotateY =
        (
          (x - centerX) /
          centerX
        ) * 2;


      card.style.transform =
        `
          perspective(900px)
          translateY(-6px)
          rotateX(${rotateX}deg)
          rotateY(${rotateY}deg)
        `;

    }
  );


  card.addEventListener(
    "mouseleave",
    () => {

      card.style.transform = "";

    }
  );

});



/* =========================================================
   11. TARJETAS DE SKILLS
========================================================= */

const skillCategories =
  document.querySelectorAll(
    ".skill-category"
  );


skillCategories.forEach((card) => {

  card.addEventListener(
    "mouseenter",
    () => {

      card.classList.add(
        "skill-active"
      );

    }
  );


  card.addEventListener(
    "mouseleave",
    () => {

      card.classList.remove(
        "skill-active"
      );

    }
  );

});



/* =========================================================
   12. ANIMACIÓN DEL AVIÓN DE IDIOMAS
========================================================= */

const languagePlane =
  document.querySelector(
    ".language-plane"
  );


const languageMap =
  document.querySelector(
    ".language-map"
  );


if (
  languagePlane &&
  languageMap
) {

  const languageObserver =
    new IntersectionObserver(

      (entries) => {

        entries.forEach(
          (entry) => {

            if (
              entry.isIntersecting
            ) {

              languagePlane.classList.add(
                "plane-flying"
              );

            }

          }
        );

      },

      {
        threshold: 0.4
      }

    );


  languageObserver.observe(
    languageMap
  );

}



/* =========================================================
   13. EFECTO DEL CURSOR EN BOTONES
========================================================= */

const buttons =
  document.querySelectorAll(
    `
      .button,
      .contact-main-button,
      .contact-card
    `
  );


buttons.forEach((button) => {

  button.addEventListener(
    "mousemove",
    (event) => {

      const rect =
        button.getBoundingClientRect();

      const x =
        event.clientX -
        rect.left;

      const y =
        event.clientY -
        rect.top;


      button.style.setProperty(
        "--mouse-x",
        `${x}px`
      );

      button.style.setProperty(
        "--mouse-y",
        `${y}px`
      );

    }
  );

});



/* =========================================================
   14. EFECTO PARALLAX MUY SUAVE EN PORTADA
========================================================= */

const heroOrangeShape =
  document.querySelector(
    ".hero-orange-shape"
  );

const heroDotPattern =
  document.querySelector(
    ".hero-dot-pattern"
  );

const heroCodeSymbol =
  document.querySelector(
    ".hero-code-symbol"
  );


window.addEventListener(
  "scroll",
  () => {

    const scrollY =
      window.scrollY;


    if (
      heroOrangeShape &&
      scrollY < 900
    ) {

      heroOrangeShape.style.transform =
        `
          translateY(${scrollY * 0.035}px)
        `;

    }


    if (
      heroDotPattern &&
      scrollY < 900
    ) {

      heroDotPattern.style.transform =
        `
          translateY(${scrollY * 0.06}px)
        `;

    }


    if (
      heroCodeSymbol &&
      scrollY < 900
    ) {

      heroCodeSymbol.style.transform =
        `
          translateY(${scrollY * -0.035}px)
        `;

    }

  }
);



/* =========================================================
   15. EVITAR EFECTOS RAROS AL CAMBIAR TAMAÑO DE PANTALLA
========================================================= */

window.addEventListener(
  "resize",
  () => {

    if (
      window.innerWidth > 900 &&
      mainNav
    ) {

      mainNav.classList.remove(
        "open"
      );

    }


    if (
      mobileMenuButton &&
      window.innerWidth > 900
    ) {

      mobileMenuButton.classList.remove(
        "active"
      );

    }


    projectCards.forEach(
      (card) => {

        card.style.transform = "";

      }
    );


    if (heroVisual) {

      heroVisual.style.transform = "";

    }

  }
);



/* =========================================================
   16. MENSAJE DE CONSOLA
========================================================= */

console.log(
  "%cASIER LIZCANO",
  `
    font-size: 24px;
    font-weight: 900;
    color: #ff7a1a;
  `
);

console.log(
  "%cPortfolio cargado correctamente 🚀",
  `
    font-size: 13px;
    color: #17345f;
  `
);
/* =========================================================
   NAVEGACIÓN LATERAL
========================================================= */

const sideDots =
  document.querySelectorAll(".side-dot");


const sideSections =
  [
    "inicio",
    "sobre-mi",
    "formacion",
    "skills",
    "proyectos",
    "contacto"
  ];


function updateSideNavigation() {

  let current = "inicio";

  sideSections.forEach((id) => {

    const section =
      document.getElementById(id);

    if (!section) return;

    const rect =
      section.getBoundingClientRect();

    if (
      rect.top <= window.innerHeight * 0.45 &&
      rect.bottom >= window.innerHeight * 0.45
    ) {

      current = id;

    }

  });


  sideDots.forEach((dot) => {

    dot.classList.remove("active");

    if (
      dot.dataset.section === current
    ) {

      dot.classList.add("active");

    }

  });

}


window.addEventListener(
  "scroll",
  updateSideNavigation
);


updateSideNavigation();

/* =========================================================
   FORMACIÓN - VIAJE EN COCHE
========================================================= */

const roadTimeline =
  document.getElementById("roadTimeline");

const timelineCar =
  document.getElementById("timelineCar");

const timelinePlayer =
  document.getElementById("timelinePlayer");

const checkpoints =
  document.querySelectorAll(
    ".road-timeline .checkpoint"
  );

const timelineScenes =
  document.querySelectorAll(
    ".road-timeline .stop-scene"
  );


let timelineStarted = false;



function sleep(ms) {

  return new Promise(
    resolve =>
      setTimeout(resolve, ms)
  );

}



/* posición vertical de cada parada */

function getCheckpointPosition(checkpoint) {

  if (
    !checkpoint ||
    !roadTimeline
  ) return 0;


  const timelineRect =
    roadTimeline.getBoundingClientRect();

  const checkpointRect =
    checkpoint.getBoundingClientRect();


  return (
    checkpointRect.top -
    timelineRect.top +
    37
  );

}



/* =========================================================
   PERSONA SALE DEL COCHE
========================================================= */

async function playerLeavesCar(
  carTop,
  direction
) {

  if (!timelinePlayer) return;


  timelinePlayer.style.top =
    `${carTop + 10}px`;


  timelinePlayer.style.left =
    "50%";


  timelinePlayer.classList.add(
    "player-visible"
  );


  await sleep(250);


  if (direction === "left") {

    timelinePlayer.style.left =
      "calc(50% - 115px)";

  } else {

    timelinePlayer.style.left =
      "calc(50% + 115px)";

  }


  await sleep(450);


  timelinePlayer.classList.add(
    "player-action"
  );

}



/* =========================================================
   PERSONA VUELVE AL COCHE
========================================================= */

async function playerReturnsToCar(
  carTop
) {

  if (!timelinePlayer) return;


  timelinePlayer.classList.remove(
    "player-action"
  );


  timelinePlayer.style.left =
    "50%";


  await sleep(450);


  timelinePlayer.classList.remove(
    "player-visible"
  );


  await sleep(250);

}



/* =========================================================
   PARAR EN CHECKPOINT
========================================================= */

async function stopAtCheckpoint(
  checkpoint,
  index
) {

  if (
    !timelineCar ||
    !checkpoint
  ) return;


  const carTop =
    getCheckpointPosition(checkpoint);


  timelineCar.style.top =
    `${carTop}px`;


  await sleep(1550);


/* ocultar todas las escenas */

timelineScenes.forEach(
  scene =>
    scene.classList.remove(
      "scene-active"
    )
);


const currentScene =
  document.getElementById(
    `scene${index + 1}`
  );


const direction =
  checkpoint.classList.contains(
    "road-stop-left"
  )
    ? "left"
    : "right";


/* primero sale el conductor */

await playerLeavesCar(
  carTop,
  direction
);


/* cuando ya está fuera aparece la escena */

if (currentScene) {

  currentScene.classList.add(
    "scene-active"
  );

}


  /* permanece mirando la parada */

  await sleep(1800);


  await playerReturnsToCar(
    carTop
  );


  if (currentScene) {

    currentScene.classList.remove(
      "scene-active"
    );

  }


  await sleep(350);

}



/* =========================================================
   VIAJE COMPLETO
========================================================= */

async function runRoadJourney() {

  if (
    !timelineCar ||
    checkpoints.length === 0
  ) return;


  while (true) {


    /* volver al inicio */

    timelineCar.style.transition =
      "none";


    timelineCar.style.opacity =
      "0";


    timelineCar.style.top =
      "15px";


    await sleep(100);


    timelineCar.style.opacity =
      "1";


    await sleep(250);


    timelineCar.style.transition =
      `
        top 1.4s cubic-bezier(.65,0,.35,1),
        opacity .3s ease
      `;


    /* visitar las cuatro paradas */

    for (
      let i = 0;
      i < checkpoints.length;
      i++
    ) {

      await stopAtCheckpoint(
        checkpoints[i],
        i
      );

    }


    /* coche continúa hasta abajo */

    timelineCar.style.top =
      `${roadTimeline.offsetHeight - 150}px`;


    await sleep(1600);


    timelineCar.style.opacity =
      "0";


    await sleep(700);

  }

}



/* =========================================================
   EMPEZAR CUANDO SE VE FORMACIÓN
========================================================= */

const roadObserver =
  new IntersectionObserver(

    entries => {

      entries.forEach(entry => {

        if (
          entry.isIntersecting &&
          !timelineStarted
        ) {

          timelineStarted = true;

          runRoadJourney();

        }

      });

    },

    {
      threshold: 0.20
    }

  );


if (roadTimeline) {

  roadObserver.observe(
    roadTimeline
  );

}