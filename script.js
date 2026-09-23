let menuBtn = document.querySelector(".menu-btn");
let menuIcon = document.querySelector(".menu-btn i");
let navbar = document.querySelector(".navbar");

menuBtn.onclick = () => {
  navbar.classList.toggle("active");
  menuBtn.classList.toggle("btn-active");
  if (navbar.classList.contains("active")) {
    menuIcon.classList.replace("bx-menu", "bx-x");
  } else {
    menuIcon.classList.replace("bx-x", "bx-menu");
  }
};

let sections = document.querySelectorAll("section");
let navLinks = document.querySelectorAll("header nav a");

window.onscroll = () => {
  sections.forEach((sec) => {
    let top = window.scrollY;
    let offset = sec.offsetTop - 150;
    let height = sec.offsetHeight;
    let id = sec.getAttribute("id");

    if (top >= offset && top < offset + height) {
      navLinks.forEach((links) => {
        links.classList.remove("active");
        document
          .querySelector("header nav a[href*=" + id + "]")
          .classList.add("active");
      });
    }
  });
  navbar.classList.remove("active");
};

document.querySelectorAll(".btn").forEach((button) => {
  button.addEventListener("click", function (e) {
    let x = e.clientX - e.target.offsetLeft;
    let y = e.clientY - e.target.offsetTop;
    let ripple = document.createElement("span");
    ripple.style.left = `${x}px`;
    ripple.style.top = `${y}px`;
    ripple.classList.add("ripple");
    this.appendChild(ripple);
    setTimeout(() => {
      ripple.remove();
    }, 600);
  });
});

const stars = document.getElementById("stars");
if (stars) {
  for (let i = 0; i < 60; i++) {
    let star = document.createElement("div");
    star.className = "star";
    star.style.left = Math.random() * 100 + "vw";
    star.style.top = Math.random() * 50 + "vh";
    star.style.animationDelay = Math.random() * 5 + "s";
    stars.appendChild(star);
  }
  for (let i = 0; i < 150; i++) {
    let dot = document.createElement("div");
    dot.className = "dot-star";
    dot.style.left = Math.random() * 100 + "vw";
    dot.style.top = Math.random() * 100 + "vh";
    stars.appendChild(dot);
  }
}

document
  .getElementById("contact-form")
  .addEventListener("submit", function (e) {
    e.preventDefault();
    const result = document.getElementById("form-result");
    const submitBtn = document.getElementById("submit-btn");

    result.innerHTML = "Sending...";
    result.style.color = "orange";
    submitBtn.disabled = true;

    const token = document.getElementById("access_key").value;
    const name = document.getElementById("user_name").value;
    const email = document.getElementById("user_email").value;
    const message = document.getElementById("user_message").value;

    const json = JSON.stringify({
      access_key: token,
      name: name,
      email: email,
      message: message,
    });

    fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: json,
    })
      .then(async (response) => {
        let res = await response.json();
        if (response.status == 200) {
          result.innerHTML = "Success! Message sent successfully.";
          result.style.color = "green";
          document.getElementById("contact-form").reset();
        } else {
          result.innerHTML = "Error: " + res.message;
          result.style.color = "red";
        }
      })
      .catch((error) => {
        console.log(error);
        result.innerHTML = "Something went wrong! Please try again.";
        result.style.color = "red";
      })
      .finally(() => {
        submitBtn.disabled = false;
      });
  });

let words = document.querySelectorAll(".word");
words.forEach((word) => {
  let letters = word.textContent.split("");
  word.textContent = "";
  letters.forEach((letter) => {
    let span = document.createElement("span");

    span.innerHTML = letter === " " ? "&nbsp;" : letter;
    span.className = "letter";
    word.append(span);
  });
});

let currentWordIndex = 0;
let maxWordIndex = words.length - 1;
words[currentWordIndex].style.opacity = "1";

let changeText = () => {
  let currentWord = words[currentWordIndex];
  let nextWord =
    currentWordIndex === maxWordIndex ? words[0] : words[currentWordIndex + 1];

  Array.from(currentWord.children).forEach((letter, i) => {
    setTimeout(() => {
      letter.className = "letter out";
    }, i * 80);
  });

  nextWord.style.opacity = "1";
  Array.from(nextWord.children).forEach((letter, i) => {
    letter.className = "letter behind";
    setTimeout(
      () => {
        letter.className = "letter in";
      },
      340 + i * 80,
    );
  });

  currentWordIndex =
    currentWordIndex === maxWordIndex ? 0 : currentWordIndex + 1;
};

setInterval(changeText, 3000);

const cursor = document.querySelector(".custom-cursor");

document.addEventListener("mousemove", (e) => {
  cursor.style.left = e.clientX + "px";
  cursor.style.top = e.clientY + "px";
});

document
  .querySelectorAll("a, .btn, .menu-btn, .services-box, .portfolio-box")
  .forEach((link) => {
    link.addEventListener("mouseenter", () => {
      cursor.classList.add("cursor-hover");
    });
    link.addEventListener("mouseleave", () => {
      cursor.classList.remove("cursor-hover");
    });
  });

if (typeof VanillaTilt !== "undefined") {
  VanillaTilt.init(document.querySelectorAll(".portfolio-box, .services-box"), {
    max: 15,
    speed: 400,
    glare: true,
    "max-glare": 0.2,
  });
}

document.addEventListener("mousemove", (e) => {
  if (Math.random() < 0.15) {
    const trailStar = document.createElement("div");
    trailStar.className = "star-dust";

    trailStar.style.left = e.clientX + "px";
    trailStar.style.top = e.clientY + "px";

    const size = Math.random() * 4 + 2;
    trailStar.style.width = `${size}px`;
    trailStar.style.height = `${size}px`;

    document.body.appendChild(trailStar);

    setTimeout(() => {
      trailStar.remove();
    }, 800);
  }
});

window.addEventListener("load", function () {
    document.getElementById("loader").classList.add("hide");
});