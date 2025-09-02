const data = [
  {
    id: 1,
    name: "DevLens",
    desc: "Quickly inspect page layouts and visualize element boundaries.",
    color: "#CDE6CC",
    icon: "assets/images/logo-devlens.svg",
    active: true,
  },
  {
    id: 2,
    name: "StyleSpy",
    desc: "Instantly analyze and copy CSS from any webpage element.",
    color: "#CDECF5",
    icon: "assets/images/logo-style-spy.svg",
    active: true,
  },
  {
    id: 3,
    name: "JSONWizard",
    desc: "Formats, validates, and prettifies JSON responses in-browser.",
    color: "#F5D6F2",
    icon: "assets/images/logo-json-wizard.svg",
    active: false,
  },
  {
    id: 4,
    name: "TabMaster Pro",
    desc: "Organizes browser tabs into groups and sessions.",
    color: "#D9CFFA",
    icon: "assets/images/logo-tab-master-pro.svg",
    active: true,
  },
  {
    id: 5,
    name: "Markup Notes",
    desc: "Enables annotation and notes directly onto webpages for collaborative debugging.",
    color: "#F6E2B3",
    icon: "assets/images/logo-markup-notes.svg",
    active: false,
  },
  {
    id: 6,
    name: "Palette Picker",
    desc: "Instantly extracts color palettes from any webpage.",
    color: "#C2F3E2",
    icon: "",
    active: true,
  },
  {
    id: 7,
    name: "LinkChecker",
    desc: "Scans and highlights broken links on any page.",
    color: "#F7E3CC",
    icon: "assets/icons/linkchecker.svg",
    active: false,
  },
  {
    id: 8,
    name: "ConsolePlus",
    desc: "Enhanced developer console with advanced filtering and logging.",
    color: "#D7E8FA",
    icon: "assets/icons/consoleplus.svg",
    active: true,
  },
];

// --------------- THEME SWITCHING ----------------
const themeBtns = document.querySelectorAll(".theme-btn");

function applyTheme(theme) {
  document.body.classList.remove("theme-dark", "theme-light");
  document.body.classList.add(theme === "light" ? "theme-light" : "theme-dark");
  themeBtns.forEach((btn) =>
    btn.setAttribute("aria-pressed", btn.dataset.theme === theme)
  );
  localStorage.setItem("theme", theme);
}

themeBtns.forEach((btn) =>
  btn.addEventListener("click", () => applyTheme(btn.dataset.theme))
);

// load saved theme
(function initTheme() {
  const savedTheme = localStorage.getItem("theme") || "dark";
  applyTheme(savedTheme);
})();

let extensions = [...data];
const grid = document.getElementById("extensions-grid");
const tabs = document.querySelectorAll(".tab");

function buildCard(ext) {
  const card = document.createElement("article");
  card.className = "card";
  if (!ext.active) card.classList.add("inactive");
  card.dataset.id = ext.id;

  card.innerHTML = `
    <div class="card-header">
      <div class="icon" style="background:${ext.color}">
        <img src="${ext.icon}" alt="${ext.name}">
      </div>
      <div>
        <div class="title">${ext.name}</div>
        <div class="desc">${ext.desc}</div>
      </div>
    </div>
    <div class="card-actions">
      <button class="btn-remove">Remove</button>
      <div class="toggle ${ext.active ? "on" : ""}" role="switch" aria-checked="${ext.active}">
        <div class="knob"></div>
      </div>
    </div>
  `;

  card.querySelector(".btn-remove").addEventListener("click", () => {
    extensions = extensions.filter((e) => e.id !== ext.id);
    render();
  });

  const toggle = card.querySelector(".toggle");
  toggle.addEventListener("click", () => {
    ext.active = !ext.active;
    render();
  });

  return card;
}

function render(filter = "all") {
  grid.innerHTML = "";
  extensions
    .filter((ext) => {
      if (filter === "active") return ext.active;
      if (filter === "inactive") return !ext.active;
      return true;
    })
    .forEach((ext) => grid.appendChild(buildCard(ext)));
}

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    tabs.forEach((t) => t.classList.remove("active"));
    tab.classList.add("active");
    render(tab.dataset.filter);
  });
});

render();
