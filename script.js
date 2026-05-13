gsap.registerPlugin(ScrollTrigger);

const RAPID_CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";

function rapidCounter(element) {
  if (!element) {
    return;
  }

  const original = element.dataset.original || element.textContent.trim();
  if (!original) {
    return;
  }

  element.dataset.original = original;

  if (element._rapidFrame) {
    cancelAnimationFrame(element._rapidFrame);
  }

  let frame = 0;
  const totalFrames = Math.max(18, original.replace(/\s+/g, "").length * 6);

  const update = () => {
    const progress = frame / totalFrames;
    const settled = Math.floor(progress * original.length);

    element.textContent = original
      .split("")
      .map((char, index) => {
        if (char === " ") {
          return " ";
        }
        return index < settled ? original[index] : RAPID_CHARS[Math.floor(Math.random() * RAPID_CHARS.length)];
      })
      .join("");

    if (frame <= totalFrames) {
      frame += 1;
      element._rapidFrame = requestAnimationFrame(update);
      return;
    }

    element.textContent = original;
  };

  update();
}

function triggerRapidWithin(scope) {
  const nodes = [];
  if (scope.matches && scope.matches("[data-rapid]")) {
    nodes.push(scope);
  }
  if (scope.querySelectorAll) {
    nodes.push(...scope.querySelectorAll("[data-rapid]"));
  }
  nodes.forEach((node) => {
    if (!node.dataset.revealed) {
      node.dataset.revealed = "true";
      rapidCounter(node);
    }
  });
}

function setupRapidInteractions() {
  document.querySelectorAll("[data-rapid]").forEach((element) => {
    const original = element.textContent.trim();
    element.dataset.original = original;

    element.addEventListener("mouseenter", () => rapidCounter(element));
    element.addEventListener("focus", () => rapidCounter(element));
  });
}

function setupRevealAnimations() {
  gsap.utils.toArray("[data-reveal]").forEach((element) => {
    gsap.fromTo(
      element,
      { y: 34, autoAlpha: 0 },
      {
        y: 0,
        autoAlpha: 1,
        duration: 1.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: element,
          start: "top 82%",
          once: true,
          onEnter: () => triggerRapidWithin(element)
        }
      }
    );
  });
}

function setupCardHoverStates() {
  document.querySelectorAll(".work-card").forEach((card) => {
    const arrow = card.querySelector(".work-arrow");
    const title = card.querySelector(".work-title [data-rapid]");

    card.addEventListener("mouseenter", () => {
      if (arrow) {
        arrow.textContent = "→";
      }
      if (title) {
        rapidCounter(title);
      }
    });

    card.addEventListener("mouseleave", () => {
      if (arrow) {
        arrow.textContent = "↗";
      }
    });
  });
}

function setupSphereStage() {
  const orbit = document.getElementById("sphereOrbit");
  const canvas = document.getElementById("sphereCanvas");
  if (!orbit || !canvas || !window.THREE) {
    return;
  }

  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: true
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100);
  camera.position.set(0, 0, 5.2);

  const group = new THREE.Group();
  scene.add(group);

  const ambient = new THREE.HemisphereLight(0xffffff, 0x1c0424, 1.25);
  scene.add(ambient);

  const rim = new THREE.PointLight(0xff5db1, 10, 18);
  rim.position.set(2.4, 2.4, 3.2);
  scene.add(rim);

  const fill = new THREE.PointLight(0x69d5ff, 7, 16);
  fill.position.set(-3.2, -1.4, 3.8);
  scene.add(fill);

  const geometry = new THREE.SphereGeometry(1.3, 72, 72);
  const material = new THREE.MeshPhysicalMaterial({
    color: 0xf1f7ff,
    roughness: 0.08,
    metalness: 0.03,
    transmission: 0.96,
    thickness: 1.4,
    clearcoat: 1,
    clearcoatRoughness: 0.08,
    reflectivity: 1,
    iridescence: 1,
    iridescenceIOR: 1.45,
    iridescenceThicknessRange: [180, 820]
  });

  const sphere = new THREE.Mesh(geometry, material);
  group.add(sphere);

  const glow = new THREE.Mesh(
    new THREE.SphereGeometry(1.42, 40, 40),
    new THREE.MeshBasicMaterial({
      color: 0xff46a8,
      transparent: true,
      opacity: 0.08
    })
  );
  group.add(glow);

  const originalPositions = geometry.attributes.position.array.slice();
  const normalVectors = [];

  for (let i = 0; i < originalPositions.length; i += 3) {
    const vector = new THREE.Vector3(originalPositions[i], originalPositions[i + 1], originalPositions[i + 2]).normalize();
    normalVectors.push(vector);
  }

  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2(10, 10);
  const pressPoint = new THREE.Vector3(0, 0, 1);

  const state = {
    x: 0,
    y: 0,
    scale: 1,
    opacity: 1,
    pressStrength: 0,
    pressTarget: 0
  };

  function resizeRenderer() {
    const bounds = orbit.getBoundingClientRect();
    const width = Math.max(1, Math.floor(bounds.width));
    const height = Math.max(1, Math.floor(bounds.height));
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
  }

  function setStageTransform() {
    orbit.style.transform = `translate3d(calc(-50% + ${state.x}vw), calc(-50% + ${state.y}vh), 0) scale(${state.scale})`;
    orbit.style.opacity = `${state.opacity}`;
  }

  orbit.addEventListener("pointermove", (event) => {
    const bounds = orbit.getBoundingClientRect();
    pointer.x = ((event.clientX - bounds.left) / bounds.width) * 2 - 1;
    pointer.y = -(((event.clientY - bounds.top) / bounds.height) * 2 - 1);

    raycaster.setFromCamera(pointer, camera);
    const hit = raycaster.intersectObject(sphere)[0];
    if (hit) {
      const localPoint = group.worldToLocal(hit.point.clone()).normalize();
      pressPoint.copy(localPoint);
      state.pressTarget = 1;
    }
  });

  orbit.addEventListener("pointerleave", () => {
    state.pressTarget = 0;
  });

  const sphereJourney = gsap.timeline({
    scrollTrigger: {
      trigger: ".page",
      start: "top top",
      endTrigger: ".recognition",
      end: "top 78%",
      scrub: 1.1
    }
  });

  sphereJourney
    .to(state, { x: 40, y: -4, scale: 1.54, duration: 1, ease: "none" })
    .to(state, { x: -36, y: 16, scale: 1.42, duration: 1, ease: "none" })
    .to(state, { x: 0, y: 71, scale: 1.72, duration: 1.15, ease: "none" })
    .to(state, { x: -54, y: -62, scale: 1.18, opacity: 0, duration: 1.1, ease: "none" });

  gsap.to(".hero-floats, .scroll-cue, .floating-ui", {
    opacity: 0,
    ease: "none",
    scrollTrigger: {
      trigger: ".hero",
      start: "60% top",
      end: "bottom top",
      scrub: true
    }
  });

  resizeRenderer();
  setStageTransform();

  let time = 0;

  function render() {
    time += 0.012;
    state.pressStrength += (state.pressTarget - state.pressStrength) * 0.12;
    group.rotation.y += 0.0032;
    group.rotation.x = Math.sin(time * 0.45) * 0.18;
    glow.rotation.y -= 0.0018;
    glow.rotation.x += 0.0012;

    const positions = geometry.attributes.position.array;

    for (let i = 0; i < normalVectors.length; i += 1) {
      const idx = i * 3;
      const normal = normalVectors[i];
      const wave =
        Math.sin(time * 2.7 + normal.x * 4.4 + normal.y * 2.7 + normal.z * 3.5) * 0.052 +
        Math.sin(time * 4.1 + normal.x * 3.4 - normal.y * 4.5) * 0.024;
      const alignment = Math.max(0, normal.dot(pressPoint));
      const dent = state.pressStrength * Math.pow(alignment, 13) * 0.28;
      const radius = 1.3 + wave - dent;

      positions[idx] = normal.x * radius;
      positions[idx + 1] = normal.y * radius;
      positions[idx + 2] = normal.z * radius;
    }

    geometry.attributes.position.needsUpdate = true;
    geometry.computeVertexNormals();

    material.iridescenceThicknessRange = [180 + Math.sin(time * 2) * 80, 820 + Math.cos(time * 1.6) * 120];
    glow.material.opacity = 0.08 + Math.sin(time * 1.8) * 0.03;

    setStageTransform();
    renderer.render(scene, camera);
    requestAnimationFrame(render);
  }

  window.addEventListener("resize", () => {
    resizeRenderer();
    ScrollTrigger.refresh();
  });

  render();
}

function setupZoomSequence() {
  const section = document.querySelector(".zoom-sequence");
  const cards = gsap.utils.toArray(".zoom-card");
  if (!section || !cards.length) {
    return;
  }

  gsap.set(cards, {
    autoAlpha: 0,
    scale: 0.3,
    z: -900,
    force3D: true
  });

  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: section,
      start: "top top",
      end: "+=220%",
      scrub: 1.1,
      pin: ".zoom-pin"
    }
  });

  tl.to(".zoom-line", {
    autoAlpha: 1,
    y: 0,
    stagger: 0.14,
    duration: 0.36,
    ease: "power2.out",
    onStart: () => {
      document.querySelectorAll(".zoom-line").forEach((line) => rapidCounter(line));
    }
  }, 0.02);

  cards.forEach((card, index) => {
    const start = 0.16 + index * 0.13;
    tl.to(card, {
      autoAlpha: 1,
      scale: 1,
      z: 0,
      duration: 0.4,
      ease: "power3.out"
    }, start);

    if (index >= 4) {
      tl.to(cards[index - 4], {
        autoAlpha: 0,
        scale: 0.68,
        z: 240,
        duration: 0.34,
        ease: "power2.inOut"
      }, start + 0.08);
    }
  });
}

function setupXTransition() {
  const section = document.querySelector(".x-transition");
  if (!section) {
    return;
  }

  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: section,
      start: "top top",
      end: "+=180%",
      scrub: 1,
      pin: ".x-pin"
    }
  });

  tl.to(".x-bleed", {
    opacity: 1,
    scale: 1,
    duration: 0.5,
    ease: "power1.out"
  }, 0)
    .to(".x-mark", {
      scale: 18,
      rotate: -14,
      duration: 1,
      ease: "none"
    }, 0.05)
    .to(".x-center-copy", {
      autoAlpha: 1,
      duration: 0.18
    }, 0.36)
    .to(".x-center-copy", {
      autoAlpha: 0,
      duration: 0.2
    }, 0.72)
    .to(".x-bleed", {
      opacity: 0,
      duration: 0.24
    }, 0.78);

  ScrollTrigger.create({
    trigger: section,
    start: "top 60%",
    once: true,
    onEnter: () => rapidCounter(document.querySelector(".x-center-copy"))
  });
}

function setupFooterReveal() {
  gsap.fromTo(
    ".site-footer",
    { autoAlpha: 0, y: 40 },
    {
      autoAlpha: 1,
      y: 0,
      duration: 1.2,
      ease: "power3.out",
      scrollTrigger: {
        trigger: ".site-footer",
        start: "top 82%",
        once: true,
        onEnter: () => triggerRapidWithin(document.querySelector(".site-footer"))
      }
    }
  );
}

setupRapidInteractions();
setupRevealAnimations();
setupCardHoverStates();
setupSphereStage();
setupZoomSequence();
setupXTransition();
setupFooterReveal();
