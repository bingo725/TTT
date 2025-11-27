// ----------------- Booking to Payment -----------------
const nextBtn = document.getElementById("nextBtn");
const bookingForm = document.getElementById("bookingForm");
const paymentSection = document.getElementById("paymentSection");

nextBtn.addEventListener("click", () => {
  if (bookingForm.checkValidity()) {
    bookingForm.classList.add("hidden");
    paymentSection.classList.remove("hidden");
    window.scrollTo({ top: 0, behavior: 'smooth' });
  } else {
    bookingForm.reportValidity();
  }
});

// ----------------- Payment method toggle -----------------
const paymentMethod = document.getElementById("paymentMethod");
const paymentForms = document.querySelectorAll(".paymentForm");

paymentMethod.addEventListener("change", () => {
  paymentForms.forEach(f => f.classList.add("hidden"));
  if (paymentMethod.value === "card") document.getElementById("cardForm").classList.remove("hidden");
  if (paymentMethod.value === "bank") document.getElementById("bankForm").classList.remove("hidden");
  if (paymentMethod.value === "truemoney") document.getElementById("truemoneyForm").classList.remove("hidden");
});

// ----------------- Success message -----------------
paymentForms.forEach(form => {
  form.addEventListener("submit", e => {
    e.preventDefault();
    paymentForms.forEach(f => f.classList.add("hidden"));
    document.getElementById("successMsg").classList.remove("hidden");
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
});

// ----------------- Filter flights by departure -----------------
const flightOptions = document.getElementById("flightOptions");
const fromInput = document.getElementById("from");
const toInput = document.getElementById("to");
const departInput = document.getElementById("depart");

let flightsData = [];

// โหลดไฟล์ flights.json
fetch('flights.json')
  .then(res => res.json())
  .then(data => flightsData = data)
  .catch(err => console.error(err));

function filterFlights() {
  const from = fromInput.value.trim();
  const to = toInput.value.trim();
  const date = departInput.value;

  flightOptions.innerHTML = "";

  if (!from || !to || !date) {
    flightOptions.innerHTML = `<option value="">กรุณาเลือกต้นทาง ปลายทาง และวันที่</option>`;
    return;
  }

  const filtered = flightsData.filter(f =>
    f.from === from && f.to === to && f.date === date
  );

  if (filtered.length === 0) {
    flightOptions.innerHTML = `<option value="">ไม่มีเที่ยวบินตรง</option>`;
  } else {
    filtered.forEach(f => {
      flightOptions.innerHTML += `<option value="${f.flight}">
        ${f.flight} | ${f.airline} | ${f.departTime} - ${f.arrivalTime} | ราคา ${f.price} ฿
      </option>`;
    });
  }
}

// เรียก filter ทุกครั้งที่ผู้ใช้เปลี่ยนค่า
fromInput.addEventListener("change", filterFlights);
toInput.addEventListener("change", filterFlights);
departInput.addEventListener("change", filterFlights);
