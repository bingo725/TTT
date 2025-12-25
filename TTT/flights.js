// ===============================
// AviationStack API
// ===============================
const API_KEY = "4e464f7a6a29f2ca0169e071ff6dba28";
let flightData = [];
const tbody = document.getElementById("flight-body");

// ===============================
// Fetch ข้อมูลเที่ยวบินจริง
// ===============================
fetch(`http://api.aviationstack.com/v1/flights?access_key=${API_KEY}&dep_iata=BKK&limit=15`)
  .then(res => res.json())
  .then(result => {
    flightData = result.data.map(f => ({
      flight: f.flight.iata || "-",
      airline: f.airline.name || "-",
      from: f.departure.airport || "-",
      to: f.arrival.airport || "-",
      date: formatDate(f.departure.scheduled),
      departTime: formatTime(f.departure.scheduled),
      arrivalTime: formatTime(f.arrival.scheduled),
      price: randomPrice(),
      status: mapStatus(f.flight_status),
      speed: randomSpeed()
    }));

    renderTable(flightData);
    loadAirlines(flightData);
  });

// ===============================
// Render ตาราง
// ===============================
function renderTable(data) {
  tbody.innerHTML = "";

  data.forEach(f => {
    tbody.innerHTML += `
      <tr>
        <td>${f.flight}<br><small>${f.airline}</small></td>
        <td>${f.from} → ${f.to}</td>
        <td>${f.date}</td>
        <td>${f.departTime} - ${f.arrivalTime}</td>
        <td>${f.price.toLocaleString()} ฿</td>
        <td><span class="status ${statusClass(f.status)}">${f.status}</span></td>
        <td>${f.speed} km/h</td>
        <td>
          <button class="book-btn" data-flight='${JSON.stringify(f)}'>จอง</button>
        </td>
      </tr>
    `;
  });

  document.querySelectorAll(".book-btn").forEach(btn => {
    btn.onclick = () => {
      localStorage.setItem("selectedFlight", btn.dataset.flight);
      window.location.href = "booking.html";
    };
  });
}

// ===============================
// Search / Filter
// ===============================
document.getElementById("searchBtn").onclick = () => {
  const text = searchInput.value.toLowerCase();
  const date = departDate.value;
  const airline = airlineFilter.value;
  const status = statusFilter.value;

  const filtered = flightData.filter(f =>
    (!text || f.flight.toLowerCase().includes(text) || f.from.includes(text)) &&
    (!date || f.date === date) &&
    (!airline || f.airline === airline) &&
    (!status || statusClass(f.status) === status)
  );

  renderTable(filtered);
};

document.getElementById("resetBtn").onclick = () => {
  searchInput.value = "";
  departDate.value = "";
  airlineFilter.value = "";
  statusFilter.value = "";
  renderTable(flightData);
};

// ===============================
// Helper Functions
// ===============================
function formatDate(d) {
  return d ? new Date(d).toISOString().split("T")[0] : "-";
}

function formatTime(d) {
  return d
    ? new Date(d).toLocaleTimeString("th-TH", { hour: "2-digit", minute: "2-digit" })
    : "-";
}

function randomPrice() {
  return Math.floor(Math.random() * 3000) + 2000;
}

function randomSpeed() {
  return Math.floor(Math.random() * 200) + 700;
}

function mapStatus(s) {
  if (s === "active") return "พร้อมเดินทาง";
  if (s === "cancelled") return "งดให้บริการ";
  return "ที่นั่งเหลือน้อย";
}

function statusClass(s) {
  if (s === "พร้อมเดินทาง") return "ontime";
  if (s === "งดให้บริการ") return "delay";
  return "full";
}

function loadAirlines(data) {
  const select = document.getElementById("airlineFilter");
  [...new Set(data.map(f => f.airline))].forEach(a => {
    select.innerHTML += `<option value="${a}">${a}</option>`;
  });
}
