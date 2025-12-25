// ฟังก์ชันโหลด user จาก localStorage
function getUser() {
  return JSON.parse(localStorage.getItem("user"));
}

function updateNavbar() {
  const nav = document.querySelector("header nav"); 
  if (!nav) return;

  const user = getUser(); // โหลดใหม่ทุกครั้งที่เรียก

  // ถ้ายังไม่ล็อกอิน
  if (!user) {
    nav.innerHTML = `
      <a href="index.html">หน้าแรก</a>
      <a href="flights.html">เที่ยวบิน</a>
      <a href="booking.html">จองตั๋ว</a>
      <a href="contact.html">ติดต่อเรา</a>
      <a href="login.html" id="loginBtn">เข้าสู่ระบบ</a>
    `;
    return;
  }

  // ถ้าล็อกอินแล้ว
  nav.innerHTML = `
    <a href="index.html">หน้าแรก</a>
    <a href="flights.html">เที่ยวบิน</a>
    <a href="booking.html">จองตั๋ว</a>
    <a href="contact.html">ติดต่อเรา</a>

    <div class="user-menu">
      👤 ${user.username} ▼
      <div class="dropdown">
        <a href="#" id="logoutBtn">ออกจากระบบ</a>
      </div>
    </div>
  `;

  // ปุ่มออกจากระบบ
  const logoutBtn = document.querySelector("#logoutBtn");
  if (logoutBtn) {
    logoutBtn.addEventListener("click", () => {
      localStorage.removeItem("user");
      window.location.reload();
    });
  }
}

// เรียกเมื่อ DOM โหลดเสร็จ
document.addEventListener("DOMContentLoaded", updateNavbar);
