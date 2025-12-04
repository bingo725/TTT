document.addEventListener("DOMContentLoaded", () => {

  const form = document.getElementById("registerForm");
  const statusText = document.getElementById("reg_status");

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const username = document.getElementById("reg_username").value.trim();
    const email = document.getElementById("reg_email").value.trim();
    const password = document.getElementById("reg_password").value.trim();

    // โหลด users ทั้งหมดจาก localStorage
    let users = JSON.parse(localStorage.getItem("users")) || [];

    // ตรวจสอบชื่อผู้ใช้ซ้ำ
    const exists = users.find(u => u.username === username);
    if (exists) {
      statusText.style.color = "red";
      statusText.textContent = "❌ ชื่อผู้ใช้นี้ถูกใช้แล้ว!";
      return;
    }

    // สร้างผู้ใช้ใหม่
    const newUser = {
      username,
      email,
      password
    };

    users.push(newUser);

    // บันทึกลง localStorage
    localStorage.setItem("users", JSON.stringify(users));

    statusText.style.color = "green";
    statusText.textContent = "✔ สมัครสมาชิกสำเร็จ! กำลังนำไปยังหน้าเข้าสู่ระบบ...";

    setTimeout(() => {
      window.location.href = "login.html";
    }, 1500);
  });

});
