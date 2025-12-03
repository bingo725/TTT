// register.js

const form = document.getElementById("registerForm");
const statusMsg = document.getElementById("statusMsg");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const username = document.getElementById("username").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();

  // โหลด users เดิม
  let users = JSON.parse(localStorage.getItem("users")) || [];

  // เช็ค username ซ้ำ
  const exist = users.find(u => u.username === username);
  if (exist) {
    statusMsg.textContent = "ชื่อผู้ใช้นี้ถูกใช้แล้ว";
    statusMsg.style.color = "red";
    return;
  }

  // เช็คความยาวรหัส
  if (password.length < 6) {
    statusMsg.textContent = "รหัสผ่านต้อง 6 ตัวขึ้นไป";
    statusMsg.style.color = "red";
    return;
  }

  // บันทึก
  const newUser = { username, email, password };
  users.push(newUser);

  localStorage.setItem("users", JSON.stringify(users));

  statusMsg.textContent = "สมัครสมาชิกสำเร็จ! กำลังพาไปหน้าเข้าสู่ระบบ...";
  statusMsg.style.color = "green";

  // หน่วง 1.5 วินาที แล้วไปหน้า login
  setTimeout(() => {
    window.location.href = "login.html";
  }, 1500);
});
