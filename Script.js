// === SIGNUP LOGIC ===
const signupForm = document.getElementById("signupForm");
if (signupForm) {
  signupForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const username = document.getElementById("signupUsername").value.trim();
    const email = document.getElementById("signupEmail").value.trim();
    const password = document.getElementById("signupPassword").value.trim();
    const confirmPassword = document.getElementById("signupConfirmPassword").value.trim();

    if (password !== confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    if (!username || !email || !password) {
      alert("Please fill out all fields!");
      return;
    }

    // Store user info in localStorage
    const user = { username, email, password };
    localStorage.setItem("user", JSON.stringify(user));
    alert("Account created successfully!");

    // Redirect to login page
    window.location.href = "login.html";
  });
}

// === LOGIN LOGIC ===
const loginForm = document.getElementById("loginForm");
if (loginForm) {
  loginForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const username = document.getElementById("loginUsername").value.trim();
    const password = document.getElementById("loginPassword").value.trim();

    const storedUser = JSON.parse(localStorage.getItem("user"));

    if (!storedUser) {
      alert("No account found. Please sign up first!");
      return;
    }

    if (username === storedUser.username && password === storedUser.password) {
      alert("Login successful!");
      window.location.href = "home.html"; // ✅ Go to home after login
    } else {
      alert("Incorrect username or password!");
    }
  });
}

// === HOME PAGE WELCOME + LOGOUT ===
document.addEventListener("DOMContentLoaded", () => {
  const welcomeUser = document.getElementById("welcomeUser");
  const logoutBtn = document.getElementById("logoutBtn");

  const storedUser = JSON.parse(localStorage.getItem("user"));

  // Check login
  if (welcomeUser && storedUser) {
    welcomeUser.textContent = `Welcome, ${storedUser.username}! 👋`;
  } else if (welcomeUser && !storedUser) {
    alert("Please login first!");
    window.location.href = "login.html";
  }

  // Logout
  if (logoutBtn) {
    logoutBtn.addEventListener("click", () => {
      localStorage.removeItem("user");
      alert("You’ve been logged out.");
      window.location.href = "login.html";
    });
  }
});

// === PROFILE PAGE LOGIC ===
const profileForm = document.getElementById("profileForm");
if (profileForm) {
  const countrySelect = document.getElementById("country");
  const phoneCode = document.getElementById("phoneCode");
  const rankSelect = document.getElementById("rank");
  const clanSelect = document.getElementById("clanName");
  const avatarPicInput = document.getElementById("avatarPic");
  const avatarPreview = document.getElementById("avatarPreview");

  // Full country list with codes
  const countries = [
    { name: "Nigeria", code: "+234" },
    { name: "United States", code: "+1" },
    { name: "United Kingdom", code: "+44" },
    { name: "India", code: "+91" },
    { name: "Brazil", code: "+55" },
    { name: "Canada", code: "+1" },
    { name: "Germany", code: "+49" },
    { name: "France", code: "+33" },
    { name: "South Africa", code: "+27" },
    { name: "Australia", code: "+61" },
    { name: "Japan", code: "+81" },
    { name: "Philippines", code: "+63" },
    { name: "Indonesia", code: "+62" },
    { name: "Russia", code: "+7" },
  ];

  const ranks = [
    "Recruit", "Private", "Sergeant", "Lieutenant",
    "Captain", "Major", "Colonel", "General", "Legend"
  ];

  const clans = ["Solo", "Night Hawks", "Phantom Ops", "Dyna Squad", "WWMMCGC"];

  countries.forEach((c) => {
    const option = document.createElement("option");
    option.value = c.name;
    option.textContent = c.name;
    countrySelect.appendChild(option);
  });

  ranks.forEach((r) => {
    const option = document.createElement("option");
    option.value = r;
    option.textContent = r;
    rankSelect.appendChild(option);
  });

  clans.forEach((clan) => {
    const option = document.createElement("option");
    option.value = clan;
    option.textContent = clan;
    clanSelect.appendChild(option);
  });

  // Auto phone code change
  countrySelect.addEventListener("change", () => {
    const selected = countries.find(c => c.name === countrySelect.value);
    phoneCode.value = selected ? selected.code : "";
  });

  // Show avatar preview immediately
  avatarPicInput.addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = function (event) {
        avatarPreview.src = event.target.result; // Base64 image
      };
      reader.readAsDataURL(file); // ✅ Convert image to Base64
    }
  });

  // Save profile
  profileForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const profileData = {
      name: document.getElementById("profileName").value.trim(),
      age: document.getElementById("profileAge").value.trim(),
      country: countrySelect.value,
      phoneCode: phoneCode.value,
      phone: document.getElementById("phoneNumber").value.trim(),
      avatarName: document.getElementById("avatarName").value.trim(),
      rank: rankSelect.value,
      clanName: clanSelect.value,
      avatarPic: avatarPreview.src || "default-avatar.png" // ✅ Store Base64 image
    };

    localStorage.setItem("profileData", JSON.stringify(profileData));
    alert("Profile saved successfully!");
  });
}

// === DISPLAY PROFILE INFO ON HOME PAGE ===
document.addEventListener("DOMContentLoaded", () => {
  const profileData = JSON.parse(localStorage.getItem("profileData"));
  if (profileData) {
    const avatar = document.getElementById("homeAvatar");
    const name = document.getElementById("homeName");
    const age = document.getElementById("homeAge");
    const country = document.getElementById("homeCountry");
    const phone = document.getElementById("homePhone");
    const avatarName = document.getElementById("homeAvatarName");
    const rank = document.getElementById("homeRank");
    const clan = document.getElementById("homeClan");

    if (avatar) avatar.src = profileData.avatarPic || "default-avatar.png";
    if (name) name.textContent = profileData.name || "N/A";
    if (age) age.textContent = profileData.age || "N/A";
    if (country) country.textContent = profileData.country || "N/A";
    if (phone) phone.textContent = `${profileData.phoneCode || ""} ${profileData.phone || ""}`;
    if (avatarName) avatarName.textContent = profileData.avatarName || "N/A";
    if (rank) rank.textContent = profileData.rank || "N/A";
    if (clan) clan.textContent = profileData.clanName || "N/A";
  }
});

// === FORUM LOGIC ===
const topicForm = document.getElementById("topicForm");
const topicsContainer = document.getElementById("topicsContainer");

if (topicForm) {
  const storedUser = JSON.parse(localStorage.getItem("user"));
  const savedTopics = JSON.parse(localStorage.getItem("topics")) || [];

  // Render existing topics
  function renderTopics() {
    topicsContainer.innerHTML = "";
    savedTopics.forEach((t) => {
      const li = document.createElement("li");
      li.classList.add("topic-item");
      li.innerHTML = `
        <h3>${t.title}</h3>
        <small>By ${t.author} — ${t.date}</small>
        <p>${t.content}</p>
      `;
      topicsContainer.prepend(li);
    });
  }

  renderTopics();

  // Add new topic
  topicForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const title = document.getElementById("topicTitle").value.trim();
    const content = document.getElementById("topicContent").value.trim();

    if (!title || !content) return alert("Please fill out all fields!");

    const newTopic = {
      title,
      content,
      author: storedUser?.username || "Anonymous",
      date: new Date().toLocaleString(),
    };

    savedTopics.push(newTopic);
    localStorage.setItem("topics", JSON.stringify(savedTopics));

    topicForm.reset();
    renderTopics();
  });
}
