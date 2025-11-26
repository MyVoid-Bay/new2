function showPopup(message, color = "#ef4444") {
  const modal = document.getElementById("modal");
  const modalContent = document.getElementById("modalContent");

  modalContent.textContent = message;
  modalContent.style.background = color;
  modal.classList.add("show");

  setTimeout(() => {
    modal.classList.remove("show");
  }, 2500);
}


const user = localStorage.getItem("user");

if (user && window.location.pathname.includes("index.html")) {
  window.location.href = "home.html";
}

if (!user && window.location.pathname.includes("home.html")) {
  window.location.href = "index.html";
}


const loginForm = document.getElementById("loginForm");

if (loginForm) {
  loginForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value.trim();

    if (password.length < 6) {
      showPopup("Password minimal 6 karakter!");
      return;
    }

    const user = { username };
    localStorage.setItem("user", JSON.stringify(user));

    showPopup("Login berhasil!", "#16a34a");

    setTimeout(() => {
      window.location.href = "home.html";
    }, 1200);
  });
}


const logoutBtn = document.getElementById("logoutBtn");

if (logoutBtn) {
  logoutBtn.addEventListener("click", () => {
    localStorage.removeItem("user");

    showPopup("Logout berhasil!", "#2563eb");

    setTimeout(() => {
      window.location.href = "index.html";
    }, 500);
  });
}
