document.addEventListener("DOMContentLoaded", () => {

  // HEADER LOAD
  const header = document.getElementById("main-header");
  if (header) {
    header.innerHTML = `
      <div class="logo">✈️ TravelMate</div>
      <nav>
        <a href="index.html">หน้าแรก</a>
        <a href="flights.html">เที่ยวบิน</a>
        <a href="booking.html">จองตั๋ว</a>
        <a href="contact.html">ติดต่อเรา</a>
        <a href="login.html" id="loginBtn">เข้าสู่ระบบ</a>
      </nav>
    `;
  }

  // FOOTER LOAD
  const footer = document.getElementById("main-footer");
  if (footer) {
    footer.innerHTML = `
      <p>© 2025 TravelMate | วางแผนการเดินทางของคุณได้ที่นี่</p>
    `;
  }

});
