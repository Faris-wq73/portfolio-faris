document.addEventListener('DOMContentLoaded', () => {
  const reveals = document.querySelectorAll('.reveal');

  const revealOnScroll = () => {
    for (let i = 0; i < reveals.length; i++) {
      const windowHeight = window.innerHeight;
      const elementTop = reveals[i].getBoundingClientRect().top;
      const elementVisible = 150;

      if (elementTop < windowHeight - elementVisible) {
        reveals[i].classList.add('active');
      }
    }
  };

  window.addEventListener('scroll', revealOnScroll);
  // Initial check
  revealOnScroll();
});

document.addEventListener('DOMContentLoaded', () => {
  // Scroll Reveal
  const reveals = document.querySelectorAll('.reveal');
  const observerOptions = {
    threshold: 0.15
  };

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
      }
    });
  }, observerOptions);

  reveals.forEach(el => revealObserver.observe(el));

  // Video Auto-play on Viewport  

  const videos = document.querySelectorAll('.auto-play-video');
  const videoObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.play().catch(e => console.log("Autoplay blocked"));
      } else {
        entry.target.pause();
      }
    });
  }, { threshold: 0.5 });

  videos.forEach(v => videoObserver.observe(v));

  // Smooth Scroll behavior
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      document.querySelector(this.getAttribute('href')).scrollIntoView({
        behavior: 'smooth'
      });
    });
  });
});




  // Reveal animation
  const reveals = document.querySelectorAll(".reveal");
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) entry.target.classList.add("show");
      });
    },
    { threshold: 0.15 }
  );

  reveals.forEach((sec) => revealObserver.observe(sec));


// autoplay one by one

  const videos = document.querySelectorAll(".auto-play-video");

let currentPlaying = null;

// Stop all videos
function stopAllVideos() {
  videos.forEach((v) => {
    v.pause();
    v.currentTime = 0; // optional (remove if you want resume)
  });
}

// Play only one video
function playVideo(video) {
  if (currentPlaying && currentPlaying !== video) {
    currentPlaying.pause();
  }

  currentPlaying = video;
  video.play().catch(() => {});
}

// Intersection Observer (Play the most visible one)
const videoObserver = new IntersectionObserver(
  (entries) => {
    // Find the most visible video
    let mostVisible = null;
    let maxRatio = 0;

    entries.forEach((entry) => {
      if (entry.intersectionRatio > maxRatio) {
        maxRatio = entry.intersectionRatio;
        mostVisible = entry.target;
      }
    });

    // If something is visible enough, play it and stop others
    if (mostVisible && maxRatio > 0.55) {
      videos.forEach((v) => {
        if (v !== mostVisible) v.pause();
      });

      playVideo(mostVisible);
    }
  },
  {
    threshold: [0.2, 0.4, 0.55, 0.7, 0.9],
  }
);

// Setup
videos.forEach((v) => {
  v.muted = false; // MUST be true for autoplay in browser
  v.playsInline = false;
  videoObserver.observe(v);
});


// 🎯 Hover Play (Desktop)
videos.forEach((video) => {
  video.addEventListener("mouseenter", () => {
    videos.forEach((v) => {
      if (v !== video) v.pause();
    });
    playVideo(video);
  });

  video.addEventListener("mouseleave", () => {
    video.pause();
  });
});


document.querySelector(".contact-pro-form").addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.querySelector('input[placeholder="Your name"]').value;
  const email = document.querySelector('input[placeholder="yourmail@gmail.com"]').value;
  const subject = document.querySelector('input[placeholder="Reels Editing / Video Project"]').value;
  const message = document.querySelector("textarea").value;

  const phoneNumber = "919600461559"; // ✅ put your WhatsApp number with country code

  const whatsappMessage = 
`Hi Vimal! 

 My Name: ${name}
 Email: ${email}
 Subject: ${subject}

 Message:
${message}`;

  const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(whatsappMessage)}`;

  window.open(url, "_blank");
});