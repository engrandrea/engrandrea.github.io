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
  // Photo on the small card in the very first screen.
  heroPortrait: "images/portrait/andrea-site.jpg" as string | null,
  email: "dinopolandrea15@gmail.com",
  linkedin: "https://www.linkedin.com/in/andreakatedinopol",
};

export const hero = {
  label: "Mechanical Engineering Portfolio / 2026",
  headline: ["Engineering ideas", "into systems", "that"],
  // The last word of the headline types itself, cycling through these:
  typedWords: ["work.", "perform.", "last."],
  intro:
    "I'm Andrea, a Mechanical Engineer fascinated by how things work, why they work, and how they could work better.",
  support:
    "From mechanical systems to technical design, I enjoy turning complex engineering principles into practical solutions. Always curious, occasionally questioning why something was designed that way in the first place.",
};

export const about = {
  heading: ["Built on curiosity.", "Driven by better ideas."],
  paragraphs: [
    "Before I knew what engineering was, I was already building things. Growing up in Dumaguete, I'd turn coconut shells and scrap materials into little toys. I didn't have fancy tools or blueprints, just an endless curiosity about what I could make out of what I had.",
    "That curiosity eventually led me to Mechanical Engineering at Pamantasan ng Lungsod ng Maynila. Today, I'm especially interested in sustainable energy, resource efficiency, and engineering solutions that make everyday systems work better without wasting what we have.",
    "I enjoy understanding how systems work and turning engineering concepts into practical designs. I believe there's always room to improve, rethink, and build something better, and that's what keeps me learning and developing my technical skills.",
  ],
};

/** Shown on the opening screen for about 4 seconds. */
export const loaderQuote = {
  before: "I want to leave behind things that once existed only in the ",
  accent: "audacity",
  after: " of someone's imagination.",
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
    number: "03",
    title: "Centrifugal Pump Assembly",
    kind: "pump",
    blurb:
      "A full Fusion 360 model of a centrifugal pump — from impeller geometry to an exploded assembly — paired with basic flow and pump calculations.",
    focus: ["Impeller", "Pump casing", "Shaft and bearings", "Exploded assembly", "Basic flow and pump calculations"],
    images: [],
  },
  {
    id: "exchanger",
    number: "04",
    title: "Shell-and-Tube Heat Exchanger",
    kind: "exchanger",
    blurb:
      "Modelling a shell-and-tube heat exchanger component by component, and documenting the heat-transfer principles and flow arrangement behind it.",
    focus: ["Shell and tubes", "Tube sheets", "Baffles", "Heat-transfer principles", "Flow arrangement"],
    images: [],
  },
  {
    id: "fan",
    number: "05",
    title: "HVAC Centrifugal Fan",
    kind: "fan",
    blurb:
      "Designing a centrifugal fan for HVAC use — impeller, scroll housing and airflow path — with basic fan performance calculations.",
    focus: ["Impeller design", "Fan housing", "Airflow", "Basic fan performance calculations"],
    images: [],
  },
  {
    id: "duct",
    number: "06",
    title: "HVAC Ductwork Design",
    kind: "duct",
    blurb:
      "Laying out a duct system with elbows and transitions, and working through airflow and duct sizing calculations.",
    focus: ["Duct layout", "Elbows and transitions", "Airflow calculations", "Duct sizing"],
    images: [],
  },
];

/* ----------------------- PROJECT 02 — PISTON ENGINE ----------------------- */

export const piston = {
  number: "02",
  kind: "Self-directed CAD project",
  title: ["Slider-Crank", "Piston Engine"],
  summary:
    "Designed and simulated in Autodesk Fusion: a mechanism that turns the rotation of a flywheel into a straight, 60 mm piston stroke.",
  tool: "Autodesk Fusion · Education licence",
  video: {
    src: "video/piston-sim.mp4",
    poster: "images/piston/sim-poster.jpg",
    caption: "Motion study: the flywheel driven through full revolutions in Fusion",
  },
  stats: [
    ["60 mm", "Piston stroke (= 2 × crank throw)"],
    ["4.0", "Rod-to-crank ratio, L / r"],
    ["1", "Degree of freedom"],
    ["5", "Joints: 3 revolute, 1 cylindrical, 1 slider"],
  ] as [string, string][],
  why: {
    lead: "The slider-crank is the motion system behind piston engines, reciprocating pumps and compressors.",
    text: "Reciprocating compressors are used in refrigeration and air-conditioning, which ties this mechanism to HVAC work. The model was built to demonstrate and simulate how rotary motion is converted into linear reciprocating motion, and to verify it as a working assembly.",
    checks: [
      "The connecting rod stays pinned to the crank and the piston at all times",
      "The piston slides cleanly along its rails without lifting or binding",
      "One input, the flywheel, drives the whole mechanism",
      "The piston travel equals exactly twice the crank throw",
    ],
  },
  theory: {
    formula: "x(θ) = r·cos θ + √(L² − r²·sin² θ)",
    note: "Piston position x measured from the crank centre, with crank throw r = 30 mm and rod length L = 120 mm. Stroke = 2r = 60 mm. An L/r ratio of 4.0 keeps the rod angle small and the motion smooth, which is typical of real engine proportions.",
  },
  renders: [
    { src: "images/piston/render-iso.jpg", caption: "Final render · isometric view" },
    { src: "images/piston/render-front.jpg", caption: "Final render · front view" },
  ],
  drawing: { src: "images/piston/drawing-2d.jpg", caption: "Dimensioned 2D drawing: front elevation, top and right side views" },
  workflow: [
    ["Model the parts", "Base, bearing post, flywheel, connecting rod, piston and guide-rail table, each as its own component, using sketches, extrudes and bores."],
    ["Check clearances", "Made sure the connecting rod never strikes the base or rails through a full revolution."],
    ["Assemble with joints", "Revolute joints at the flywheel axle and both rod pins, a slider joint for the piston, and a small offset to place the rod in front of the flywheel."],
    ["Ground the frame", "Fixed the base, post and rail table so only the moving parts animate."],
    ["Simulate the motion", "Dragged the flywheel to test the linkage, then built a motion study driving the crank through 360°."],
    ["Document", "Applied metal appearances and produced rendered stills and a dimensioned 2D drawing."],
  ] as [string, string][],
  specs: [
    ["Base plate", "Fixed frame", "240 × 60 × 10"],
    ["Bearing post", "Supports flywheel axle", "16 × 10, axis 70 above base"],
    ["Flywheel / crank", "Rotary input", "Ø80 × 10, crank throw R30"],
    ["Connecting rod", "Links crank to piston", "120 c-c, 16 × 8"],
    ["Crosshead (piston)", "Reciprocating output", "Rides guide rails, Ø8 wrist pin"],
    ["Guide rails + table", "Keep the piston in line", "110 × 12 × 5 rails, 40 legs"],
    ["All pin bores", "Joint centres", "Ø8"],
  ] as [string, string, string][],
  skills: ["Parametric 3D CAD", "Assembly & mechanism design", "Kinematic joints", "Degrees of freedom", "Motion simulation", "Clearance checking", "Engineering drawing", "Rendering"],
  next: [
    "Plot piston displacement, velocity and acceleration against crank angle",
    "Run a static stress study on the connecting rod",
    "Parameterise the dimensions so the stroke can be changed in one place",
  ],
};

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
