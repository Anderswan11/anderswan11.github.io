// One { ... } block = one project. They appear on the site in this order.
const projects = [
  {
    title: "Mirage Avionics Bay + Fins",
    where: "Florida Rocket Lab",
    tools: "ANSYS Mechanical",
    images: [
      ["mirage-fea.jpg", "FEA of the avionics bay"],
      ["mirage-assembly.jpg", "Rocket and fins in the shop"],
      ["mirage-launch.jpg", "Launch in Mojave, CA"],
    ],
    points: [
      "Conducted Finite Element Analysis (FEA) via ANSYS Mechanical on the avionics bay to verify structural integrity.",
      "Researched carbon fiber layup processes for the fins, presenting the findings at Critical Design Review and securing approval for final production.",
    ],
    result: "Contributed to the successful launch of the first liquid rocket in UF history, with an apogee of 7646 feet.",
  },

  {
    title: "Vertigo Thrust Structure",
    where: "Florida Rocket Lab",
    tools: "Excel",
    images: [
      ["TS-parts.png", "Thrust Structure Parts CAD"],
      ["TS-fea.jpg", "FEA Analysis"],
      ["Vertigo-Aft-Bay.jpg", "Thrust Structure Integration into Vertigo"],
    ],
    points: [
      "Rapidly designed and iterated through 5+ preliminary designs for the Vertigo rocket's thrust structure.",
      "Performed hand calculations and FEA to mitigate buckling failures under a 1800 lbf load.",
      "Collaborated with 4+ Vertigo sub-teams to ensure proper system integration of the thrust structure.",
    ],
    result: "Currently finalizing design in preparation for further FEA analysis and internal Preliminary Design Review (PDR).",
  },

  {
    title: "Prototype Drone",
    where: "Aerogator",
    tools: "Fusion 360, Ansys Fluent",
    images: [
      ["drone-cfd.jpg", "Airflow in Ansys Fluent"],
      ["drone-model.jpg", "Fusion 360 model"],
    ],
    points: [
      "Designed and modeled a complete drone assembly in Fusion 360 for an internal challenge project.",
      "Optimized aerodynamics by using Ansys Fluent Computational Fluid Dynamics (CFD), reducing drag by over 12%.",
      "Utilized sources from NASA NTRS to find optimal nose cone geometries for drag reduction.",
    ],
    result: "Presented our final assembly to the e-board, passing all the requirements needed to complete the challenge.",
  },

  {
    title: "Air Engine Design & Manufacturing",
    where: "Class project",
    tools: "SolidWorks, CNC, mill, lathe",
    images: [
      ["engine-drawing.png", "Part drawing with GD&T"],
      ["engine-assembled.jpg", "Finished engine"],
    ],
    points: [
      "Designed an air engine assembly in SolidWorks using Design for Manufacturing (DFM) principles.",
      "Drafted comprehensive CAD drawings using strict Geometric Dimensioning and Tolerancing (GD&T) standards.",
      "Machined each individual component using CNC machines, mills, and lathes.",
      "Conducted quality assurance by measuring tolerances to ensure adherence to design specifications.",
    ],
    result: "Successfully assembled the manufactured components with no fitment issues and perfect functionality, passing all objectives in the class project.",
  },

  {
    title: "Wildfire UAV",
    where: "Real World Design Challenge 2025",
    tools: "Fusion 360, XFLR5",
    images: [
      ["uav-sketch.jpg", "Hand-drawn sketches"],
      ["uav-xflr5.jpg", "XFLR5 airfoil analysis"],
      ["uav-model.jpg", "Final 3D model"],
    ],
    points: [
      "Directed a high school team to design an Unmanned Aircraft System (UAS) for the Real World Design Challenge 2025.",
      "Created the 3D model in Fusion 360 based on hand-drawn sketches.",
      "Utilized XFLR5 for aerodynamics analysis of the airfoils.",
    ],
    result: "Design won the state level competition, allowing for advancement to national level competition. Recognition from local school district was also given.",
  },

  {
    title: "Rocket Design",
    where: "Personal project",
    tools: "OpenRocket, Excel",
    images: [
      ["rocket-trajectory.png", "1D trajectory simulator in Excel"],
      ["rocket-design.png", "OpenRocket"],
      ["rocket-results.png", "Simulation results"],
    ],
    points: [
      "Designed a 1.5 kg sounding rocket in OpenRocket.",
      "Calculated the center of gravity and pressure to maintain safe flight characteristics.",
      "Utilized built-in simulation tools to achieve a peak apogee of 5253 meters and a max velocity of 858 m/s.",
      "Created and implemented a 1D flight trajectory simulator in Excel, mapping time-stepped mass loss, thrust, atmospheric drag, altitude, and velocity change.",
    ],
    result: "Rocket successfully achieved my personal goal of a 5000 feet apogee (max altitude) and was able to land safely via the parachutes.",
  },
];