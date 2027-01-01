const collections = {
  spicy: {
    title: "TOP",
    items: [
      { id: "none", name: "No top", bg1: "#d7a985", bg2: "#815545" },
      { id: "sport", name: "Sports top", light: "#182746", dark: "#08142e", bg1: "#48526d", bg2: "#10182b" },
      { id: "bikini", name: "Bikini 🔥", light: "#20b56f", dark: "#075238", bg1: "#df9a70", bg2: "#6f4334" }
    ]
  },
  outfit: {
    title: "OUTFITS",
    items: [
      { id: "none", name: "No top", bg1: "#d7a985", bg2: "#815545" },
      { id: "linen", name: "Linen set", light: "#ded0b2", dark: "#897a60", bg1: "#c7b998", bg2: "#70674f" },
      { id: "sport", name: "Sports top", light: "#406596", dark: "#172c4e", bg1: "#586c85", bg2: "#243850" },
      { id: "bikini", name: "Resort swim", light: "#20b56f", dark: "#075238", bg1: "#d99770", bg2: "#6b4435" },
      { id: "evening", name: "Evening look", light: "#6b4a83", dark: "#261a3d", bg1: "#7b6388", bg2: "#352a46" }
    ]
  },
  body: {
    title: "SKIN TONES",
    items: [
      { id: "skin-1", name: "Porcelain", skin: ["#f4c9a9", "#dda17f", "#a97059"], bg1: "#efc8aa", bg2: "#ae795f" },
      { id: "skin-2", name: "Sun-kissed", skin: ["#e5ae83", "#c8835e", "#975b47"], bg1: "#e0a77f", bg2: "#965b45" },
      { id: "skin-3", name: "Golden", skin: ["#ca9168", "#a5684b", "#734733"], bg1: "#c18b63", bg2: "#6e4935" },
      { id: "skin-4", name: "Deep", skin: ["#a76d4d", "#80503a", "#51362c"], bg1: "#9c674c", bg2: "#4b342d" }
    ]
  },
  scene: {
    title: "SCENES",
    items: [
      { id: "pool", name: "Poolside", scene: ["#d99368", "#b76540", "#614336"], bg1: "#b9724e", bg2: "#5b483c" },
      { id: "sunset", name: "Golden hour", scene: ["#f2b064", "#d56c54", "#70414c"], bg1: "#edaf66", bg2: "#78444c" },
      { id: "garden", name: "Garden", scene: ["#9bc38a", "#4b906a", "#264a43"], bg1: "#8da57b", bg2: "#335144" },
      { id: "night", name: "Moonlight", scene: ["#596b9c", "#354368", "#1b2341"], bg1: "#526181", bg2: "#202640" }
    ]
  },
  effects: {
    title: "MOOD",
    items: [
      { id: "fresh", name: "Fresh out of the pool", light: "#20b56f", dark: "#075238", bg1: "#529e83", bg2: "#233e3d" },
      { id: "glow", name: "Golden glow", light: "#ee9c45", dark: "#853d3e", bg1: "#d99b62", bg2: "#774944" },
      { id: "cool", name: "Cool breeze", light: "#5698a1", dark: "#1f5560", bg1: "#8bb2b4", bg2: "#435f67" },
      { id: "dream", name: "Soft focus", light: "#a779c3", dark: "#584078", bg1: "#aa94b8", bg2: "#524659" }
    ]
  }
};

const swatches = [
  ["#153027", "#315f4b"], ["#c64b7b", "#712d58"], ["#b38b48", "#503a28"],
  ["#455b85", "#1e2947"], ["#536b3b", "#233222"], ["#8e5942", "#452b28"]
];

const scene = document.getElementById("scene");
const wardrobe = document.getElementById("wardrobe");
const grid = document.getElementById("outfitGrid");
const toast = document.getElementById("toast");
const colors = { fabric: ["#20b56f", "#075238"], skin: ["#e5ae83", "#c8835e", "#975b47"] };
let activeCategory = "spicy";
let currentLook = "bikini";
let toastTimer;

function updateFabricColors(light, dark) {
  colors.fabric = [light, dark];
  document.getElementById("fabricLightPicker").value = light;
  document.getElementById("fabricDarkPicker").value = dark;
  document.getElementById("fabricLight").setAttribute("stop-color", light);
  document.getElementById("fabricDark").setAttribute("stop-color", dark);
  const tint = document.querySelector(".outfit-tint");
  tint.style.background = `linear-gradient(135deg, ${light}ee, ${dark}cc)`;
  tint.style.opacity = currentLook === "bikini" ? ".18" : ".72";
}

function jiggleAvatar(side) {
  const photo = document.querySelector(".scene-photo");
  const hit = document.querySelector(`.breast-hit.${side}`);
  photo.classList.remove("jiggle");
  hit.classList.remove("pulse");
  void photo.offsetWidth;
  photo.classList.add("jiggle");
  hit.classList.add("pulse");
  document.getElementById("jiggles").textContent =
    (Number(document.getElementById("jiggles").textContent.replace(",", "")) + 1).toLocaleString();
  setTimeout(() => {
    photo.classList.remove("jiggle");
    hit.classList.remove("pulse");
  }, 620);
}

document.querySelectorAll(".breast-hit").forEach(hit => {
  hit.addEventListener("click", () => jiggleAvatar(hit.classList.contains("left") ? "left" : "right"));
  hit.addEventListener("pointermove", event => {
    if (event.buttons === 1) jiggleAvatar(hit.classList.contains("left") ? "left" : "right");
  });
});

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 1800);
}

function setColors(item) {
  const tint = document.querySelector(".outfit-tint");
  if (item.id === "none") {
    scene.classList.add("no-clothing");
    tint.style.opacity = "0";
    document.querySelector(".print-overlay").style.opacity = "0";
    return;
  }
  if (["sport", "bikini", "linen", "evening"].includes(item.id)) {
    scene.classList.remove("no-clothing");
  }
  if (item.light) {
    updateFabricColors(item.light, item.dark);
    if (item.id === "sport" || item.id === "linen" || item.id === "evening") {
      tint.style.background = `linear-gradient(135deg, ${item.light}ee, ${item.dark}cc)`;
      tint.style.opacity = ".72";
    } else if (item.id === "bikini") {
      tint.style.background = "linear-gradient(135deg, #20b56fdd, #075238cc)";
      tint.style.opacity = ".18";
    } else {
      tint.style.opacity = "0";
    }
  }
  if (item.skin) {
    colors.skin = item.skin;
    ["skinLight", "skinBase", "skinShade"].forEach((id, i) => {
      document.getElementById(id).setAttribute("stop-color", item.skin[i]);
    });
  }
  if (item.scene) {
    ["pool", "sunset", "garden", "night"].forEach(name => scene.classList.toggle(`scene-${name}`, item.id === name));
  }
}

function drawCards(category) {
  const collection = collections[category];
  document.getElementById("sectionTitle").textContent = collection.title;
  grid.replaceChildren();

  collection.items.forEach(item => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "outfit-card";
    card.dataset.look = item.id;
    card.style.setProperty("--card-light", item.bg1);
    card.style.setProperty("--card-dark", item.bg2);
    card.style.setProperty("--fabric-a", item.light || colors.fabric[0]);
    card.style.setProperty("--fabric-b", item.dark || colors.fabric[1]);
    card.setAttribute("aria-pressed", String(item.id === currentLook));
    if (item.id === currentLook) card.classList.add("selected");
    const title = document.createElement("span");
    title.textContent = item.name;
    card.appendChild(title);
    card.addEventListener("click", () => {
      grid.querySelectorAll(".outfit-card").forEach(el => {
        el.classList.remove("selected");
        el.setAttribute("aria-pressed", "false");
      });
      card.classList.add("selected");
      card.setAttribute("aria-pressed", "true");
      currentLook = item.id;
      setColors(item);
      if (item.scene) showToast(`${item.name} scene selected`);
      else showToast(`${item.name} selected`);
    });
    grid.appendChild(card);
  });
}

function drawPrints() {
  const container = document.getElementById("printOptions");
  swatches.forEach(([light, dark], index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = `print-chip${index === 0 ? " selected" : ""}`;
    button.style.setProperty("--chip", `linear-gradient(135deg, ${light}, ${dark})`);
    button.setAttribute("aria-label", `Fabric print ${index + 1}`);
    button.addEventListener("click", () => {
      container.querySelectorAll(".print-chip").forEach(chip => chip.classList.remove("selected"));
      button.classList.add("selected");
      updateFabricColors(light, dark);
      const overlay = document.querySelector(".print-overlay");
      overlay.style.background =
        `radial-gradient(circle at 24% 34%, ${light}99 0 8%, transparent 9%),` +
        `radial-gradient(circle at 72% 58%, ${dark}aa 0 10%, transparent 11%),` +
        `linear-gradient(135deg, ${light}88, ${dark}88)`;
      overlay.style.opacity = ".6";
      showToast("Print updated");
    });
    container.appendChild(button);
  });
}

["fabricLightPicker", "fabricDarkPicker"].forEach((id, index) => {
  document.getElementById(id).addEventListener("input", event => {
    const updatedColors = [...colors.fabric];
    updatedColors[index] = event.target.value;
    updateFabricColors(updatedColors[0], updatedColors[1]);
    showToast("Fabric color updated");
  });
});

document.querySelectorAll(".category").forEach(tab => {
  tab.addEventListener("click", () => {
    activeCategory = tab.dataset.category;
    document.querySelectorAll(".category").forEach(button => {
      const selected = button === tab;
      button.classList.toggle("active", selected);
      button.setAttribute("aria-selected", String(selected));
    });
    drawCards(activeCategory);
  });
});

document.getElementById("collapseButton").addEventListener("click", () => {
  const collapsed = wardrobe.classList.toggle("collapsed");
  document.getElementById("collapseButton").setAttribute("aria-label", collapsed ? "Expand wardrobe" : "Collapse wardrobe");
});

document.getElementById("wetToggle").addEventListener("change", event => {
  document.getElementById("wetOverlay").style.opacity = event.target.checked ? "1" : "0";
  document.getElementById("droplets").style.opacity = event.target.checked ? "1" : "0";
  scene.classList.toggle("dry", !event.target.checked);
});
document.getElementById("glowToggle").addEventListener("change", event => {
  scene.classList.toggle("glossy", event.target.checked);
});

document.getElementById("zoomButton").addEventListener("click", () => scene.classList.toggle("zoomed"));
document.getElementById("upButton").addEventListener("click", () => {
  if (scene.classList.contains("camera-low")) {
    scene.classList.remove("camera-low");
    scene.classList.add("camera-level");
  } else if (scene.classList.contains("camera-level")) {
    scene.classList.remove("camera-level");
    scene.classList.add("lifted");
  } else if (scene.classList.contains("lifted")) {
    scene.classList.remove("lifted");
  } else {
    scene.classList.add("camera-low");
  }
  showToast("Camera position updated");
});
document.getElementById("soundButton").addEventListener("click", event => {
  const muted = scene.classList.toggle("muted");
  event.currentTarget.setAttribute("aria-label", muted ? "Turn sound on" : "Turn sound off");
  showToast(muted ? "Sound off" : "Sound on");
});
document.getElementById("settingsButton").addEventListener("click", () => showToast("Customize your look below"));
document.getElementById("homeButton").addEventListener("click", () => {
  wardrobe.classList.remove("collapsed");
  document.querySelector('[data-category="spicy"]').click();
  showToast("Back to your avatar");
});
document.getElementById("looksButton").addEventListener("click", () => showToast("4 saved looks"));
document.getElementById("addButton").addEventListener("click", () => {
  const jiggles = document.getElementById("jiggles");
  jiggles.textContent = (Number(jiggles.textContent.replace(",", "")) + 1).toLocaleString();
  showToast("New look added");
});

document.getElementById("cameraButton").addEventListener("click", () => {
  const link = document.createElement("a");
  link.href = "assets/mirava-scene.png";
  link.download = "mirava-look.png";
  link.click();
  showToast("Avatar image saved");
});

drawCards(activeCategory);
drawPrints();
