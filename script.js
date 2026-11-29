// ===== 1. MOBILE MENU (every page) =====
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
if (menuToggle) {
  menuToggle.addEventListener("click", function () {
    navLinks.classList.toggle("show");
  });
}

// ===== 2. FAQ ACCORDION (faq.html) =====
document.querySelectorAll(".faq-q").forEach(function (btn) {
  btn.addEventListener("click", function () {
    btn.parentElement.classList.toggle("open");
  });
});

// ===== 3. FEE CALCULATOR (fees.html) =====
const calcBtn = document.getElementById("calcBtn");
if (calcBtn) {
  calcBtn.addEventListener("click", function () {
    const monthlyFee = Number(document.getElementById("course").value);
    const months = Number(document.getElementById("months").value);
    const result = document.getElementById("result");

    if (monthlyFee === 0) { result.textContent = "Please choose a course first."; return; }
    if (isNaN(months) || months < 1 || months > 18) { result.textContent = "Enter months between 1 and 18."; return; }

    const total = monthlyFee * months;
    let message = "Total fee: ₹" + total.toLocaleString("en-IN");
    if (months >= 6) {
      const discounted = total * 0.9;
      message = "Total fee: ₹" + discounted.toLocaleString("en-IN") +
                " (10% off, you save ₹" + (total - discounted).toLocaleString("en-IN") + ")";
    }
    result.textContent = message;
  });
}

// ===== 4. ENQUIRY FORM VALIDATION (contact.html) =====
const form = document.getElementById("enquiryForm");
if (form) {
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    const name = document.getElementById("name").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const email = document.getElementById("email").value.trim();

    const phonePattern = /^[6-9][0-9]{9}$/;
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    const nameErr = name.length < 2 ? "Enter the student's name." : "";
    const phoneErr = phonePattern.test(phone) ? "" : "Enter a valid 10-digit mobile number.";
    const emailErr = emailPattern.test(email) ? "" : "Enter a valid email like name@example.com.";

    document.getElementById("nameErr").textContent = nameErr;
    document.getElementById("phoneErr").textContent = phoneErr;
    document.getElementById("emailErr").textContent = emailErr;

    const ok = document.getElementById("formOk");
    if (!nameErr && !phoneErr && !emailErr) {
      ok.textContent = "Thanks " + name + "! We will call you within 24 hours.";
      form.reset();
    } else {
      ok.textContent = "";
    }
  });
}
