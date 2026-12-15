// ==========================================
// SIOYA BIO — PCR SIMULATOR
// where science blooms ♡
// ==========================================

// PCR STAGES

const stages = [
  {
    name: "Denaturation",
    temperature: 95,
    description:
      "The DNA is heated, causing the hydrogen bonds between complementary bases to break. The double-stranded DNA separates into two strands.",
    label: "Double-stranded DNA separates",
    visual: "separated"
  },
  {
    name: "Annealing",
    temperature: 55,
    description:
      "The temperature is lowered so that short primers can attach to their complementary sequences on the separated DNA strands.",
    label: "Primers bind to the separated strands",
    visual: "annealed"
  },
  {
    name: "Extension",
    temperature: 72,
    description:
      "Taq polymerase adds complementary nucleotides to the primers, extending them to build new DNA strands.",
    label: "New DNA strands are extended",
    visual: "extension"
  }
];


// SIMULATOR SETTINGS

let currentStage = 0;
let completedCycles = 0;

const totalCycles = 5;


// HTML ELEMENTS

const temperature = document.getElementById("temperature");
const tempProgress = document.getElementById("temp-progress");
const stageStatus = document.getElementById("stage-status");

const stageTitle = document.getElementById("stage-title");
const stageDescription = document.getElementById("stage-description");
const stageTemp = document.getElementById("stage-temp");
const stepNumber = document.getElementById("step-number");

const dnaVisual = document.getElementById("dna-visual");
const dnaLabel = document.getElementById("dna-label");

const copyCount = document.getElementById("copy-count");
const copyCaption = document.getElementById("copy-caption");

const cycleDisplay = document.getElementById("cycle-display");
const progressText = document.getElementById("progress-text");
const progressBar = document.getElementById("progress-bar");

const cycleProgress = document.getElementById("cycle-progress");

const previousButton = document.getElementById("previous-button");
const nextButton = document.getElementById("next-button");
const completeButton = document.getElementById("complete-button");
const resetButton = document.getElementById("reset-button");

const stageButtons = Array.from(
  document.querySelectorAll(".stage-button")
);


// CHECK REQUIRED HTML ELEMENTS

const requiredElements = [
  temperature,
  tempProgress,
  stageStatus,
  stageTitle,
  stageDescription,
  stageTemp,
  stepNumber,
  dnaVisual,
  dnaLabel,
  copyCount,
  copyCaption,
  cycleDisplay,
  progressText,
  progressBar,
  previousButton,
  nextButton,
  completeButton,
  resetButton
];

if (requiredElements.some((element) => !element)) {
  console.error(
    "PCR Simulator could not initialize. Check that the HTML element IDs match script.js."
  );
} else {

  // ==========================================
  // UPDATE THE SIMULATOR
  // ==========================================

  function updateSimulator() {

    const stage = stages[currentStage];
    const experimentComplete = completedCycles === totalCycles;


    // UPDATE TEMPERATURE

    temperature.textContent = stage.temperature;

    tempProgress.style.width =
      `${stage.temperature}%`;


    // UPDATE STAGE INFORMATION

    stageTitle.textContent = stage.name;

    stageDescription.textContent =
      stage.description;

    stageTemp.textContent =
      `Approximately ${stage.temperature}°C`;

    stageStatus.textContent =
      stage.name.toUpperCase();

    stepNumber.textContent =
      `STAGE 0${currentStage + 1}`;


    // UPDATE DNA ILLUSTRATION

    // Annealing keeps the DNA strands separated
    // and displays primer markers.
    //
    // Extension lengthens those markers to represent
    // new DNA strand synthesis.

    dnaVisual.className =
      `dna-visual ${stage.visual}`;

    dnaLabel.textContent =
      stage.label;


    // UPDATE STAGE BUTTONS

    stageButtons.forEach((button, index) => {

      const isActive = index === currentStage;

      button.classList.toggle("active", isActive);

      button.setAttribute(
        "aria-pressed",
        String(isActive)
      );
    });


    // UPDATE NAVIGATION BUTTONS

    previousButton.disabled =
      currentStage === 0;

    nextButton.disabled =
      currentStage === stages.length - 1;


    // UPDATE CYCLE DISPLAY

    if (experimentComplete) {

      cycleDisplay.textContent =
        "EXPERIMENT COMPLETE ♡";

    } else {

      cycleDisplay.textContent =
        `CYCLE ${String(completedCycles + 1).padStart(2, "0")} / ` +
        `${String(totalCycles).padStart(2, "0")}`;
    }


    // UPDATE PROGRESS

    const progress =
      (completedCycles / totalCycles) * 100;

    progressText.textContent =
      `${completedCycles} / ${totalCycles} cycles`;

    progressBar.style.width =
      `${progress}%`;

    if (cycleProgress) {

      cycleProgress.setAttribute(
        "aria-valuenow",
        String(completedCycles)
      );
    }


    // UPDATE IDEALIZED DNA COPY COUNT

    const copies = Math.pow(2, completedCycles);

    copyCount.textContent =
      copies.toLocaleString();

    if (experimentComplete) {

      copyCaption.textContent =
        "All five demonstration cycles are complete.";

    } else if (completedCycles === 0) {

      copyCaption.textContent =
        "Ready to begin your experiment!";

    } else {

      copyCaption.textContent =
        `After ${completedCycles} completed cycle(s) · idealized estimate`;
    }


    // UPDATE COMPLETE CYCLE BUTTON

    completeButton.disabled =
      currentStage !== stages.length - 1 ||
      experimentComplete;

    completeButton.textContent = experimentComplete
      ? "experiment complete!"
      : "complete cycle ♡";
  }


  // ==========================================
  // STAGE SELECTION
  // ==========================================

  stageButtons.forEach((button) => {

    button.addEventListener("click", () => {

      const selectedStage =
        Number(button.dataset.stage);

      if (
        Number.isInteger(selectedStage) &&
        selectedStage >= 0 &&
        selectedStage < stages.length
      ) {

        currentStage = selectedStage;

        updateSimulator();
      }
    });
  });


  // ==========================================
  // NEXT STAGE
  // ==========================================

  nextButton.addEventListener("click", () => {

    if (currentStage < stages.length - 1) {

      currentStage += 1;

      updateSimulator();
    }
  });


  // ==========================================
  // PREVIOUS STAGE
  // ==========================================

  previousButton.addEventListener("click", () => {

    if (currentStage > 0) {

      currentStage -= 1;

      updateSimulator();
    }
  });


  // ==========================================
  // COMPLETE A PCR CYCLE
  // ==========================================

  completeButton.addEventListener("click", () => {

    if (
      currentStage === stages.length - 1 &&
      completedCycles < totalCycles
    ) {

      completedCycles += 1;

      // Start the next cycle at denaturation.
      currentStage = 0;

      updateSimulator();
    }
  });


  // ==========================================
  // RESET EXPERIMENT
  // ==========================================

  resetButton.addEventListener("click", () => {

    currentStage = 0;

    completedCycles = 0;

    updateSimulator();
  });


  // ==========================================
  // INITIALIZE SIMULATOR
  // ==========================================

  updateSimulator();

}