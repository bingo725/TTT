const nextBtn = document.getElementById("nextBtn");
const bookingForm = document.getElementById("bookingForm");
const paymentSection = document.getElementById("paymentSection");
const paymentMethod = document.getElementById("paymentMethod");
const successMsg = document.getElementById("successMsg");

const forms = {
  card: document.getElementById("cardForm"),
  bank: document.getElementById("bankForm"),
  truemoney: document.getElementById("truemoneyForm")
};

// ไปหน้าชำระเงิน
nextBtn.addEventListener("click", () => {
  if (bookingForm.checkValidity()) {
    bookingForm.classList.add("hidden");
    paymentSection.classList.remove("hidden");
    window.scrollTo(0, 0);
  } else {
    bookingForm.reportValidity();
  }
});

// เปลี่ยนช่องทางชำระเงิน
paymentMethod.addEventListener("change", () => {
  const selected = paymentMethod.value;
  for (let key in forms) {
    forms[key].classList.add("hidden");
  }
  forms[selected].classList.remove("hidden");
});

// ฟอร์มบัตรเครดิต
forms.card.addEventListener("submit", (e) => {
  e.preventDefault();
  const cardNumber = document.getElementById("cardNumber").value.trim();
  if (cardNumber.length !== 16 || isNaN(cardNumber)) {
    alert("หมายเลขบัตรไม่ถูกต้อง (ต้อง 16 หลัก)");
    return;
  }
  showSuccess();
});

// ฟอร์มธนาคาร
forms.bank.addEventListener("submit", (e) => {
  e.preventDefault();
  showSuccess();
});

// ฟอร์ม TrueMoney
forms.truemoney.addEventListener("submit", (e) => {
  e.preventDefault();
  const phone = document.getElementById("tmPhone").value;
  if (phone.length !== 10) {
    alert("กรุณากรอกเบอร์โทรให้ถูกต้อง (10 หลัก)");
    return;
  }
  showSuccess();
});

function showSuccess() {
  Object.values(forms).forEach(f => f.classList.add("hidden"));
  successMsg.classList.remove("hidden");
}
