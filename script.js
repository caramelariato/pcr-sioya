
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
      "The temperature is lowered so that primers can bind to their complementary sequences on the separated DNA strands.",
    label: "Primers bind to DNA",
    visual: "annealed"
  },
  {
    name: "Extension",
    temperature: 72,
    description:
      "Taq polymerase adds complementary nucleotides to the primers, building new DNA strands and producing DNA copies.",
    label: "New DNA strands are synthesized",
    visual: "annealed"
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

// Added in the updated HTML for accessibility
const cycleProgress = document.getElementById("cycle-progress");

const previousButton = document.getElementById("previous-button");
const nextButton = document.getElementById("next-button");
const completeButton = document.getElementById("complete-button");
const resetButton = document.getElementById("reset-button");


// CHECK THAT THE REQUIRED HTML ELEMENTS EXIST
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

if (requiredElements.some(element => !element)) {
  console.error(
    "PCR Simulator could not initialize. Check that the HTML element IDs match script.js."
  );
} else {

  // ==========================================
  // UPDATE THE SIMULATOR
  // ==========================================

  function updateSimulator() {

    const stage = stages[currentStage];

    // UPDATE TEMPERATURE
    temperature.textContent = stage.temperature;

    tempProgress.style.width =
      stage.temperature + "%";


    // UPDATE STAGE INFORMATION
    stageTitle.textContent = stage.name;

    stageDescription.textContent =
      stage.description;

    stageTemp.textContent =
      "Approximately " + stage.temperature + "°C";

    stageStatus.textContent =
      stage.name.toUpperCase();

    stepNumber.textContent =
      "STAGE 0" + (currentStage + 1);


    // UPDATE DNA ILLUSTRATION
    dnaVisual.className =
      "dna-visual " + stage.visual;

    dnaLabel.textContent =
      stage.label;


    // UPDATE STAGE BUTTONS
    document.querySelectorAll(".stage-button").forEach(
      (button, index) => {

        const isActive = index === currentStage;

        button.classList.toggle("active", isActive);

        button.setAttribute(
          "aria-pressed",
          String(isActive)
        );
      }
    );


    // UPDATE NAVIGATION BUTTONS
    previousButton.disabled =
      currentStage === 0;

    nextButton.disabled =
      currentStage === stages.length - 1;


    // UPDATE CYCLE DISPLAY
    cycleDisplay.textContent =
      `CYCLE ${String(completedCycles + 1).padStart(2, "0")} / ${String(totalCycles).padStart(2, "0")}`;


    // UPDATE PROGRESS
    const progress =
      (completedCycles / totalCycles) * 100;

    progressText.textContent =
      `${completedCycles} / ${totalCycles} cycles`;

    progressBar.style.width =
      progress + "%";

    // Keep the accessible progress indicator updated
    if (cycleProgress) {
      cycleProgress.setAttribute(
        "aria-valuenow",
        completedCycles
      );
    }


    // UPDATE IDEALIZED DNA COPY COUNT
    const copies = Math.pow(2, completedCycles);

    copyCount.textContent =
      copies.toLocaleString();

    if (completedCycles === 0) {

      copyCaption.textContent =
        "Ready to begin your experiment!";

    } else {

      copyCaption.textContent =
        `After ${completedCycles} completed cycle(s) · idealized estimate`;
    }


    // UPDATE COMPLETE CYCLE BUTTON
    completeButton.disabled =
      currentStage !== 2 ||
      completedCycles === totalCycles;


    // EXPERIMENT COMPLETION
    if (completedCycles === totalCycles) {

      cycleDisplay.textContent =
        "EXPERIMENT COMPLETE ♡";

      completeButton.textContent =
        "experiment complete!";

      copyCaption.textContent =
        "You've completed all five cycles. Wonderful work!";

    } else {

      completeButton.textContent =
        "complete cycle ♡";
    }
  }


  // ==========================================
  // STAGE SELECTION
  // ==========================================

  document.querySelectorAll(".stage-button").forEach(
    button => {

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
    }
  );


  // ==========================================
  // NEXT STAGE
  // ==========================================

  nextButton.addEventListener("click", () => {

    if (currentStage < stages.length - 1) {

      currentStage++;

      updateSimulator();
    }
  });


  // ==========================================
  // PREVIOUS STAGE
  // ==========================================

  previousButton.addEventListener("click", () => {

    if (currentStage > 0) {

      currentStage--;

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

      completedCycles++;

      // Start the next cycle at denaturation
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
