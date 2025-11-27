// contact.js

const form = document.getElementById("contact-form");
const status = document.getElementById("form-status");

form.addEventListener("submit", function (e) {
  e.preventDefault(); // ป้องกันหน้ารีเฟรช

  // เก็บค่าจาก form
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  if (!name || !email || !message) {
    status.textContent = "กรุณากรอกข้อมูลให้ครบทุกช่อง";
    status.style.color = "red";
    return;
  }

  // ตัวอย่างส่งข้อมูล (ตอนนี้เป็นแค่การแสดงผล)
  status.textContent = `ขอบคุณ ${name}! เราได้รับข้อความของคุณแล้ว.`;
  status.style.color = "green";

  // ล้างค่า form
  form.reset();
});
