// ----------------- LOAD FLIGHTS JSON -----------------
let flightsData = [];

fetch("flights.json")
  .then(r => r.json())
  .then(data => {
    flightsData = data;
    filterFlights();     // โหลดเที่ยวบินอัตโนมัติ
    updateTotalPrice();  // คำนวณราคาเมื่อเปิดหน้า
  });

// ----------------- ELEMENTS -----------------
const fromInput = document.getElementById("from");
const toInput = document.getElementById("to");
const departInput = document.getElementById("depart");
const flightOptions = document.getElementById("flightOptions");
const passengerInput = document.getElementById("passenger");
const totalPriceInput = document.getElementById("totalPrice");

const summaryBox = document.getElementById("summaryBox");
const summary = document.getElementById("summary");

const selected = JSON.parse(localStorage.getItem("selectedFlight"));

// ----------------- SHOW SUMMARY IF SELECTED -----------------
if (selected) {
  fromInput.value = selected.from;
  toInput.value = selected.to;
  departInput.value = selected.date;

  summaryBox.style.display = "block";
  summary.innerHTML = `
    <p><strong>${selected.flight} - ${selected.airline}</strong></p>
    <p>${selected.from} → ${selected.to}</p>
    <p>วันที่เดินทาง: ${selected.date}</p>
    <p>เวลา: ${selected.departTime} - ${selected.arrivalTime}</p>
    <p>ราคา: ${selected.price} ฿</p>
    <p class="status">${selected.status}</p>
    <p>ความเร็ว: ${selected.speed} km/h</p>
  `;
}

// ----------------- FILTER FLIGHTS -----------------
function filterFlights() {
  if (!fromInput.value || !toInput.value || !departInput.value) return;

  const list = flightsData.filter(f =>
    f.from === fromInput.value &&
    f.to === toInput.value &&
    f.date === departInput.value
  );

  flightOptions.innerHTML = "";

  if (list.length === 0) {
    flightOptions.innerHTML = `<option>ไม่มีเที่ยวบินในวันดังกล่าว</option>`;
    return;
  }

  list.forEach(f => {
    const opt = document.createElement("option");
    opt.value = f.flight;
    opt.textContent = `${f.flight} | ${f.airline} | ${f.departTime} - ${f.arrivalTime} | ${f.price}฿`;
    flightOptions.appendChild(opt);
  });

  if (selected) flightOptions.value = selected.flight;
}

// ----------------- GET PRICE -----------------
function getSelectedFlightPrice() {
  const code = flightOptions.value;
  const flight = flightsData.find(f => f.flight === code);
  return flight ? Number(flight.price) : 0;
}

// ----------------- UPDATE TOTAL PRICE -----------------
function updateTotalPrice() {
  const price = getSelectedFlightPrice();
  const p = Number(passengerInput.value);
  totalPriceInput.value = `${price * p} บาท`;
}

// ----------------- EVENT LISTENERS -----------------
fromInput.addEventListener("change", filterFlights);
toInput.addEventListener("change", filterFlights);
departInput.addEventListener("change", filterFlights);

flightOptions.addEventListener("change", updateTotalPrice);
passengerInput.addEventListener("input", updateTotalPrice);

// ----------------- BOOKING → PAYMENT -----------------
document.getElementById("nextBtn").addEventListener("click", () => {
  if (!bookingForm.checkValidity()) return bookingForm.reportValidity();

  bookingSection.classList.add("hidden");
  paymentSection.classList.remove("hidden");
});

// ----------------- PAYMENT FORMS -----------------
const paymentMethod = document.getElementById("paymentMethod");
const paymentForms = document.querySelectorAll(".paymentForm");

paymentMethod.addEventListener("change", () => {
  paymentForms.forEach(f => f.classList.add("hidden"));
  document.getElementById(paymentMethod.value + "Form").classList.remove("hidden");
});

paymentForms.forEach(f => {
  f.addEventListener("submit", e => {
    e.preventDefault();
    paymentForms.forEach(ff => ff.classList.add("hidden"));
    document.getElementById("successMsg").classList.remove("hidden");
  });
});
