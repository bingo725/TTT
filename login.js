// login.js

const form = document.getElementById("loginForm");
const statusMsg = document.getElementById("statusMsg");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value.trim();

  // โหลด user จาก localStorage
  const users = JSON.parse(localStorage.getItem("users")) || [];

  // ค้นหาผู้ใช้
  const user = users.find(u => u.username === username && u.password === password);

  if (!user) {
    statusMsg.textContent = "ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง";
    statusMsg.style.color = "red";
    return;
  }

  // เก็บสถานะผู้ใช้ที่ล็อกอินอยู่
  localStorage.setItem("currentUser", JSON.stringify({ username: user.username }));

  statusMsg.textContent = "เข้าสู่ระบบสำเร็จ! กำลังไปหน้าแรก...";
  statusMsg.style.color = "green";

  setTimeout(() => {
    window.location.href = "index.html";
  }, 1200);
});
