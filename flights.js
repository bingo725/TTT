// โหลดเที่ยวบินจาก JSON
let flightData = [];

fetch("flights.json")
  .then(res => res.json())
  .then(data => {
    flightData = data;
    renderTable(flightData);
  });

const tbody = document.getElementById("flight-body");

// ฟังก์ชันแสดงข้อความสถานะ
function statusText(code) {
  if (code === "พร้อมเดินทาง") return "พร้อมเดินทาง";
  if (code === "ที่นั่งเหลือน้อย") return "ที่นั่งเหลือน้อย";
  if (code === "งดให้บริการ") return "งดให้บริการ";
  return "-";
}

// ฟังก์ชันแมปสถานะ → class สี
function statusClass(code) {
  if (code === "พร้อมเดินทาง") return "ontime";   // สีเขียว
  if (code === "ที่นั่งเหลือน้อย") return "full"; // สีแดง
  if (code === "งดให้บริการ") return "delay";      // สีส้ม
  return "";
}

// แสดงตารางเที่ยวบิน
function renderTable(data) {
  tbody.innerHTML = "";

  data.forEach(f => {
    tbody.innerHTML += `
      <tr>
        <td>${f.flight}<br><small>${f.airline}</small></td>
        <td>${f.from} → ${f.to}</td>
        <td>${f.date}</td>
        <td>${f.departTime} - ${f.arrivalTime}<br><small>${f.duration || ""}</small></td>
        <td>${f.price.toLocaleString()} ฿</td>

        <td>
          <span class="status ${statusClass(f.status)}">${statusText(f.status)}</span>
        </td>

        <td>${f.speed || "-"} km/h</td>

        <td>
          <button class="book-btn" data-flight='${JSON.stringify(f)}'>
            จองทันที
          </button>
        </td>
      </tr>
    `;
  });

  // ปุ่มจอง
  document.querySelectorAll(".book-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const flightData = JSON.parse(btn.dataset.flight);
      localStorage.setItem("selectedFlight", JSON.stringify(flightData));
      window.location.href = "booking.html";
    });
  });
}

// 🔍 ค้นหาเที่ยวบิน
document.getElementById("searchBtn").addEventListener("click", () => {
  const search = document.getElementById("searchInput").value.toLowerCase();
  const date = document.getElementById("departDate").value;
  const airline = document.getElementById("airlineFilter").value;
  const status = document.getElementById("statusFilter").value;

  const filtered = flightData.filter(f => {
    const matchText =
      f.flight.toLowerCase().includes(search) ||
      f.from.toLowerCase().includes(search) ||
      f.to.toLowerCase().includes(search);

    const matchDate = !date || f.date === date;
    const matchAirline = !airline || f.airline === airline;

    // ถ้าเลือกสถานะภาษาอังกฤษ → map ไปเป็นไทย
    const matchStatus = !status || statusClass(f.status) === status;

    return matchText && matchDate && matchAirline && matchStatus;
  });

  renderTable(filtered);
});

// 🔄 รีเซ็ต
document.getElementById("resetBtn").addEventListener("click", () => {
  document.getElementById("searchInput").value = "";
  document.getElementById("departDate").value = "";
  document.getElementById("airlineFilter").value = "";
  document.getElementById("statusFilter").value = "";

  renderTable(flightData);
});
