document.getElementById("searchBtn").addEventListener("click", () => {
  const search = document.getElementById("searchInput").value.toLowerCase();
  const departDate = document.getElementById("departDate").value;
  const airline = document.getElementById("airlineFilter").value;
  const status = document.getElementById("statusFilter").value;

  const rows = document.querySelectorAll("#flightsTable tbody tr");

  rows.forEach(row => {
    const cells = row.querySelectorAll("td");
    const [date, id, airlineName, from, to, , , , flightStatus] = Array.from(cells).map(td => td.textContent.toLowerCase());

    const matchSearch =
      id.includes(search) ||
      from.includes(search) ||
      to.includes(search);

    const matchDate = !departDate || date === departDate;
    const matchAirline = !airline || airlineName.includes(airline.toLowerCase());
    const matchStatus = !status || flightStatus.includes(status.toLowerCase());

    if (matchSearch && matchDate && matchAirline && matchStatus) {
      row.style.display = "";
    } else {
      row.style.display = "none";
    }
  });
});

document.getElementById("resetBtn").addEventListener("click", () => {
  document.getElementById("searchInput").value = "";
  document.getElementById("departDate").value = "";
  document.getElementById("returnDate").value = "";
  document.getElementById("airlineFilter").value = "";
  document.getElementById("statusFilter").value = "";

  const rows = document.querySelectorAll("#flightsTable tbody tr");
  rows.forEach(row => row.style.display = "");
});
