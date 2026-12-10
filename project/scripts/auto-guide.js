const year = document.querySelector("#currentyear");
const today = new Date();
year.textContent = today.getFullYear();
document.getElementById("lastModified").textContent = `Last Modification: ${document.lastModified}`;



const hamButton = document.querySelector('#menu');
const navigation = document.querySelector('#navigation');
hamButton.addEventListener('click', () => {
    navigation.classList.toggle('open');
    hamButton.classList.toggle('open');
});

const warningLights = [
    {
        name: "Engine Oil Pressure",
        category: "urgent",
        color: "Red",
        meaning: "Low oil pressure or oil pump failure.",
        action: "Pull over safely right away and turn off the engine to prevent severe engine damage."

    },
    {
        name: "Engine Temperature",
        category: "urgent",
        color: "Red",
        meaning: "The engine coolant is overheating.",
        action: "Stop driving immediately, let the engine cool completely, and check coolant levels."
    },
    {
        name: "Battery / Charging System",
        category: "urgent",
        color: "Red",
        meaning: "The alternator is not charging the battery.",
        action: "Turn off non-essential electronics and drive directly to a repair shop before the car stalls."
    },
    {
        name: "Check Engine Light",
        category: "caution",
        color: "Amber",
        meaning: "An emissions, sensor, or engine fault was detected.",
        action: "Check that your gas cap is tight. If steady, schedule a diagnostic scan soon; if flashing, pull over."
    },
    {
        name: "Tire Pressure (TPMS)",
        category: "caution",
        color: "Amber",
        meaning: "One or more tires are significantly under-inflated.",
        action: "Check all tire pressures with a gauge and inflate to the PSI listed inside your driver door."
    },
    {
        name: "ABS Warning Light",
        category: "caution",
        color: "Amber",
        meaning: "Anti-lock Braking System needs inspection.",
        action: "Normal braking still works, but avoid hard stops on wet roads and have the system checked."
    }
];

const lightsContainer = document.querySelector("#lights-container");
const filterButtons = document.querySelectorAll(".light-btn");

function displayLights(lightsList) {
  if (!lightsContainer) return;

  lightsContainer.innerHTML = lightsList
    .map(
      (light) => `
      <article class="light-card ${light.category}">
        <h3>${light.name}</h3>
        <p><strong>Status:</strong> ${light.color}</p>
        <p><strong>Meaning:</strong> ${light.meaning}</p>
        <p><strong>What to Do:</strong> ${light.action}</p>
      </article>
    `
    )
    .join("");
}

if (lightsContainer) {
  displayLights(warningLights);

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      filterButtons.forEach((btn) => btn.classList.remove("active"));
      button.classList.add("active");

      const filter = button.dataset.filter;
      if (filter === "all") {
        displayLights(warningLights);
      } else {
        const filtered = warningLights.filter((item) => item.category === filter);
        displayLights(filtered);
      }
    });
  });
}

const maintenanceForm = document.querySelector("#maintenance-form");
const savedRecordsContainer = document.querySelector("#saved-records");

function loadRecords() {
  if (!savedRecordsContainer) return;

  const records = JSON.parse(localStorage.getItem("carMaintenanceRecords")) || [];
  if (records.length === 0) {
    savedRecordsContainer.innerHTML = "<p>No maintenance records saved yet.</p>";
    return;
  }

  savedRecordsContainer.innerHTML = records
    .map(
      (record) => `
      <article class="record-card">
        <h3>${record.service}</h3>
        <p><strong>Date:</strong> ${record.date} | <strong>Mileage:</strong> ${record.mileage} miles</p>
        ${record.notes ? `<p><strong>Notes:</strong> ${record.notes}</p>` : ""}
      </article>
    `
    )
    .join("");
}

if (maintenanceForm) {
  loadRecords();

  maintenanceForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const serviceInput = document.querySelector("#service-type");
    const mileageInput = document.querySelector("#mileage");
    const dateInput = document.querySelector("#service-date");
    const notesInput = document.querySelector("#notes");

    const newRecord = {
      service: serviceInput.value,
      mileage: mileageInput.value,
      date: dateInput.value,
      notes: notesInput.value.trim()
    };

    const records = JSON.parse(localStorage.getItem("carMaintenanceRecords")) || [];
    records.push(newRecord);
    localStorage.setItem("carMaintenanceRecords", JSON.stringify(records));

    maintenanceForm.reset();
    loadRecords();
  });
}