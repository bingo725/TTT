// header.js
document.addEventListener("DOMContentLoaded", () => {
  const navbar = document.getElementById("navbar");
  const currentUser = JSON.parse(localStorage.getItem("currentUser"));

  if (currentUser) {
    // 🔵 ถ้าล็อกอินอยู่ → สร้างเมนูใหม่แทน "เข้าสู่ระบบ"
    navbar.innerHTML += `
      <div class="user-menu">
        <span class="user-name">👤 ${currentUser.username} ▼</span>
        <div class="dropdown">
          <a href="#" id="logoutBtn">ออกจากระบบ</a>
        </div>
      </div>
    `;

    // ซ่อนปุ่ม login เดิม (ถ้ามี)
    const loginBtn = document.getElementById("loginBtn");
    if (loginBtn) loginBtn.style.display = "none";

    // 🔴 ปุ่มออกจากระบบ
    document.getElementById("logoutBtn").addEventListener("click", () => {
      localStorage.removeItem("currentUser");
      window.location.reload();
    });
  }
});
