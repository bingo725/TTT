// โหลด Header และ Footer ให้ใช้ร่วมกันทุกหน้า
document.addEventListener("DOMContentLoaded", () => {
  const header = document.getElementById("main-header");
  const footer = document.getElementById("main-footer");

  if (header) {
    header.innerHTML = `
      <nav>
        <ul>
          <li><a href="index.html">หน้าแรก</a></li>
          <li><a href="flights.html">เที่ยวบิน</a></li>
          <li><a href="booking.html">จองตั๋ว</a></li>
          <li><a href="contact.html">ติดต่อเรา</a></li>
        </ul>
      </nav>
    `;
  }

  if (footer) {
    footer.innerHTML = `
      <p>© 2025 TravelMate. Your Journey, Our Mission.</p>
    `;
  }
});
