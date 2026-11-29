// ===== 1. MOBILE MENU TOGGLE =====
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", function () {
  navLinks.classList.toggle("show");   // adds "show" if missing, removes if present
});

// ===== 2. FAQ ACCORDION =====
const questions = document.querySelectorAll(".faq-q");   // all question buttons

questions.forEach(function (btn) {
  btn.addEventListener("click", function () {
    btn.parentElement.classList.toggle("open");          // parent = .faq-item
  });
});

// ===== 3. FEE CALCULATOR =====
document.getElementById("calcBtn").addEventListener("click", function () {
  const monthlyFee = Number(document.getElementById("course").value);
  const months = Number(document.getElementById("months").value);
  const result = document.getElementById("result");

  if (monthlyFee === 0) {
    result.textContent = "Please choose a course first.";
    return;
  }
  if (months < 1 || months > 18 || isNaN(months)) {
    result.textContent = "Enter months between 1 and 18.";
    return;
  }

  let total = monthlyFee * months;
  let message = "Total fee: ₹" + total.toLocaleString("en-IN");

  if (months >= 6) {                       // 10% discount for 6+ months
    const discounted = total - total * 0.10;
    message = "Total fee: ₹" + discounted.toLocaleString("en-IN") +
              " (10% discount applied, you save ₹" + (total - discounted).toLocaleString("en-IN") + ")";
  }
  result.textContent = message;
});

// ===== 4. ENQUIRY FORM VALIDATION =====
document.getElementById("enquiryForm").addEventListener("submit", function (e) {
  e.preventDefault();                      // stop the page from reloading

  const name = document.getElementById("name").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const email = document.getElementById("email").value.trim();

  const phonePattern = /^[6-9][0-9]{9}$/;                 // Indian mobile: 10 digits starting 6-9
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;      // text@text.text

  const nameErr = name.length < 2 ? "Enter the student's name." : "";
  const phoneErr = phonePattern.test(phone) ? "" : "Enter a valid 10-digit mobile number.";
  const emailErr = emailPattern.test(email) ? "" : "Enter a valid email like name@example.com.";

  document.getElementById("nameErr").textContent = nameErr;
  document.getElementById("phoneErr").textContent = phoneErr;
  document.getElementById("emailErr").textContent = emailErr;

  const ok = document.getElementById("formOk");
  if (nameErr === "" && phoneErr === "" && emailErr === "") {
    ok.textContent = "Thanks " + name + "! We will call you within 24 hours.";
    e.target.reset();
  } else {
    ok.textContent = "";
  }
});
