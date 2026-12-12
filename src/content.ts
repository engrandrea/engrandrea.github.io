/* =====================================================================
   PORTFOLIO CONTENT — edit this file to change text and pictures.

   PICTURES: put the image file inside  public/images/...  and write its
   path below, e.g.  "images/thesis/prototype.jpg".
   Leave a picture as  null  to show a labelled placeholder instead.
   ===================================================================== */

export const profile = {
  firstName: "Andrea Kate",
  fullName: "Andrea Kate B. Dinopol",
  cardName: "ANDREA KATE DINOPOL",
  title: "Mechanical Engineer",
  degree: "BS Mechanical Engineering",
  university: "Pamantasan ng Lungsod ng Maynila",
  location: "Philippines",
  focus: ["Mechanical Engineering", "HVAC / MEP Engineering"],
  portfolioId: "AKD-001",
  // Your photo, e.g. "images/portrait/andrea.jpg". null = placeholder.
  portrait: "images/portrait/andrea.jpg" as string | null,
  email: "dinopolandrea15@gmail.com",
  linkedin: "https://www.linkedin.com/in/andreakatedinopol",
};

export const hero = {
  label: "Mechanical Engineering Portfolio / 2026",
  headline: ["Engineering ideas", "into systems", "that"],
  // The last word of the headline types itself, cycling through these:
  typedWords: ["work.", "perform.", "last."],
  intro:
    "I'm Andrea Kate Dinopol, a Mechanical Engineer interested in mechanical systems, HVAC engineering, and practical design solutions.",
  support:
    "Exploring the intersection of engineering principles, technical design, and real-world applications.",
};

export const about = {
  heading: ["Curious by nature.", "Engineer by training."],
  paragraphs: [
    "Growing up in Dumaguete, Philippines, I was always curious about how things work. As a kid I built toys from scrap materials like coconut shells, and that's where my love for building and design began.",
    "Today I'm a Mechanical Engineering graduate of Pamantasan ng Lungsod ng Maynila, with a strong interest in mechanical systems, HVAC engineering, and technical design — especially where they support energy efficiency and sustainability.",
    "I enjoy understanding how systems work and turning engineering concepts into practical designs, and I keep developing my technical skills along the way.",
  ],
};

/** Shown on the opening screen for about 2 seconds. */
export const loaderQuote = {
  before: "I want to leave behind things that once existed only in the ",
  accent: "audacity",
  after: " of someone's imagination.",
  by: "Andrea Kate Dinopol",
};

export const interests = [
  "Mechanical Design",
  "HVAC Systems",
  "Thermodynamics",
  "Fluid Mechanics",
  "CAD Development",
  "Engineering Analysis",
];

/* ---------------------------- THESIS ---------------------------- */

export type Figure = { src: string | null; caption: string; tag: string };

export const thesis = {
  title: "Energy-Harvesting Treadmill",
  subtitle:
    "Design and Optimization of a Spring-Damper Mechanism for Treadmills Using Piezoelectric Energy System-Integrated Harvesting for Battery Storage.",
  meta: [
    "Academic research project",
    "2025",
    "Pamantasan ng Lungsod ng Maynila",
    "Collaborative team project",
  ],
  overview: [
    "A treadmill deck on a spring-damper mechanism with piezoelectric sensors underneath — built to turn the energy of each footstep into electrical output while keeping the platform stable and vibration under control.",
  ],
  categories: [
    "Mechanical Design",
    "Vibration Control",
    "Piezoelectric Energy Harvesting",
    "Prototype Testing",
  ],
  // Main featured picture (prototype photo or CAD assembly from the thesis).
  featuredImage: "images/thesis/render-1.jpg" as string | null,

  page1: {
    heading: "Designing a system that transforms mechanical impact into electrical output.",
    challenge:
      "Treadmill decks take repeated footfall impacts. The goal: capture some of that energy without losing platform stability or vibration control.",
    approach:
      "Design the suspension to do two jobs at once — support the walker comfortably and pass each step's force into piezoelectric sensors.",
    configuration: [
      ["4 spring-damper units", "One per corner · 94 mm OD, 133 mm free length"],
      ["36 piezoelectric sensors", "9 under each unit, wired in parallel"],
      ["Bridge rectifier + capacitor", "Turns the AC output into steady DC"],
      ["Monitoring circuit + LCD", "Shows output voltage and step count"],
    ] as [string, string][],
    // SolidWorks static FEA of one spring
    fea: {
      setup: "SolidWorks static simulation of one spring · alloy steel · 2,355 N worst-case load",
      results: [
        ["346.7 MPa", "Max. von Mises stress"],
        ["≈ 1.8", "Factor of safety (yield 620.4 MPa)"],
        ["7.7 mm", "Max. displacement"],
      ] as [string, string][],
      takeaway: "The spring is safe but very stiff — the same result the walking tests showed.",
      images: [
        { src: "images/thesis/fea-stress.jpg", tag: "FEA", caption: "Von Mises stress plot" },
        { src: "images/thesis/fea-displacement.jpg", tag: "FEA", caption: "Displacement plot" },
      ] as Figure[],
    },
    figures: [
      { src: "images/thesis/render-2.jpg", tag: "FIG. 01", caption: "3D model of the spring-damper platform" },
      { src: "images/thesis/assembly-drawing.jpg", tag: "FIG. 02", caption: "Orthographic assembly drawing" },
      { src: "images/thesis/spring-design.jpg", tag: "FIG. 03", caption: "Spring design — 4 coils, 2 active" },
      { src: "images/thesis/piezo-layout.jpg", tag: "FIG. 04", caption: "9 piezo sensors under each unit" },
    ] as Figure[],
  },

  page2: {
    heading: "From engineering concept to experimental prototype.",
    photos: [
      { src: "images/thesis/prototype.jpg", tag: "PHOTO 01", caption: "Completed prototype" },
      { src: "images/thesis/piezo-pads.jpg", tag: "PHOTO 02", caption: "4 sensor pads · 9 piezo discs each" },
      { src: "images/thesis/multimeter-test.jpg", tag: "PHOTO 03", caption: "Checking output with a multimeter" },
      { src: "images/thesis/fabrication-cutting.jpg", tag: "PHOTO 04", caption: "Cutting the frame parts" },
      { src: "images/thesis/base-assembly.jpg", tag: "PHOTO 05", caption: "Assembling the base" },
    ] as Figure[],
    video: {
      src: "video/walking-test.mp4",
      poster: "images/thesis/walking-test-poster.jpg",
      caption: "Walking test on the finished prototype",
    },
    testSetup: "3 walking speeds × 3 loads (55, 60, 65 kg) · 30-second trials",
    findings: [
      "More speed and more load gave more voltage.",
      "Dampers kept vibration in check at moderate and fast speeds.",
      "Stiff springs limited deck movement at slow speeds.",
      "Fast walking gave the most steps: 80–89 per 30 s.",
    ],
    futureWork:
      "Softer springs, measuring current to report energy, and building the battery-charging circuit.",
  },

  // TODO: confirm your own responsibilities, then replace these lines.
  info: [
    ["Project type", "Academic research / prototype"],
    ["Year", "2025"],
    ["Discipline", "Mechanical eng. / energy harvesting"],
    ["Team", "Collaborative, 7 members"],
  ] as [string, string][],
};
/* Experimental results — average voltage output from 30-second trials. */
export const results = {
  loads: ["55 kg", "60 kg", "65 kg"],
  rows: [
    { speed: "Slow", values: [0.04, 0.055, 0.09] },
    { speed: "Moderate", values: [0.25, 0.45, 0.5] },
    { speed: "Fast", values: [0.57, 0.75, 0.9] },
  ],
};

/* -------------------------- OTHER PROJECTS ------------------------- */

export type SideProject = {
  id: string;
  number: string;
  title: string;
  kind: "pump" | "exchanger" | "fan" | "duct";
  blurb: string;
  focus: string[];
  // Add Fusion 360 screenshots here later, e.g. ["images/projects/pump-1.png"]
  images: string[];
};

export const projects: SideProject[] = [
  {
    id: "pump",
    number: "01",
    title: "Centrifugal Pump Assembly",
    kind: "pump",
    blurb:
      "A full Fusion 360 model of a centrifugal pump — from impeller geometry to an exploded assembly — paired with basic flow and pump calculations.",
    focus: ["Impeller", "Pump casing", "Shaft and bearings", "Exploded assembly", "Basic flow and pump calculations"],
    images: [],
  },
  {
    id: "exchanger",
    number: "02",
    title: "Shell-and-Tube Heat Exchanger",
    kind: "exchanger",
    blurb:
      "Modelling a shell-and-tube heat exchanger component by component, and documenting the heat-transfer principles and flow arrangement behind it.",
    focus: ["Shell and tubes", "Tube sheets", "Baffles", "Heat-transfer principles", "Flow arrangement"],
    images: [],
  },
  {
    id: "fan",
    number: "03",
    title: "HVAC Centrifugal Fan",
    kind: "fan",
    blurb:
      "Designing a centrifugal fan for HVAC use — impeller, scroll housing and airflow path — with basic fan performance calculations.",
    focus: ["Impeller design", "Fan housing", "Airflow", "Basic fan performance calculations"],
    images: [],
  },
  {
    id: "duct",
    number: "04",
    title: "HVAC Ductwork Design",
    kind: "duct",
    blurb:
      "Laying out a duct system with elbows and transitions, and working through airflow and duct sizing calculations.",
    focus: ["Duct layout", "Elbows and transitions", "Airflow calculations", "Duct sizing"],
    images: [],
  },
];

/* ------------------------------ SKILLS ------------------------------ */

export const skills = [
  {
    group: "Engineering Fundamentals",
    items: [
      "Engineering mechanics",
      "Thermodynamics",
      "Fluid mechanics",
      "Heat transfer",
      "Mechanical design",
      "Strength of materials",
      "Vibration and dynamics",
    ],
  },
  {
    group: "Design & Software",
    items: ["Autodesk AutoCAD", "Autodesk Fusion 360", "Microsoft Excel"],
  },
  {
    group: "Technical Development",
    items: [
      "3D modeling",
      "Mechanical assembly",
      "Technical drawings",
      "Engineering calculations",
      "Prototype development",
      "Experimental testing",
      "Technical documentation",
    ],
  },
];

export const contact = {
  heading: ["Let's build something", "that works."],
  text: "I'm interested in engineering opportunities where I can contribute, learn, and continue developing practical engineering skills.",
};
