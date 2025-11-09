// Main JavaScript for beryl-architects website

document.addEventListener("DOMContentLoaded", () => {
  // Smooth scrolling for anchor links
  const links = document.querySelectorAll('a[href^="#"]')
  links.forEach((link) => {
    link.addEventListener("click", function (e) {
      e.preventDefault()
      const target = document.querySelector(this.getAttribute("href"))
      if (target) {
        target.scrollIntoView({
          behavior: "smooth",
          block: "start",
        })
      }
    })
  })

  // Navbar background on scroll
  const navbar = document.querySelector(".navbar")
  window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
      navbar.classList.add("bg-white", "shadow-sm")
    } else {
      navbar.classList.remove("bg-white", "shadow-sm")
    }
  })

  // Add fade-in animation to elements when they come into view
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px",
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("fade-in-up")
      }
    })
  }, observerOptions)

  // Observe all cards and sections
  const elementsToAnimate = document.querySelectorAll(".card, .team-card, section")
  elementsToAnimate.forEach((el) => observer.observe(el))

  // Active navigation link highlighting
  const navLinks = document.querySelectorAll(".nav-link")
  const currentPage = window.location.pathname.split("/").pop() || "index.html"

  navLinks.forEach((link) => {
    const href = link.getAttribute("href")
    if (href === currentPage || (currentPage === "" && href === "index.html")) {
      link.classList.add("active")
    }
  })
})

// Contact form handling (if contact form exists)
function handleContactForm(event) {
  event.preventDefault()

  // Get form data
  const formData = new FormData(event.target)
  const data = Object.fromEntries(formData)

  // Simple validation
  if (!data.name || !data.email || !data.message) {
    alert("Please fill in all required fields.")
    return
  }

  // Here you would typically send the data to a server
  console.log("Contact form data:", data)
  alert("Thank you for your message! We will get back to you soon.")

  // Reset form
  event.target.reset()
}

// Project filtering (for projects page)
function filterProjects(category) {
  const projects = document.querySelectorAll(".project-item")
  const buttons = document.querySelectorAll(".filter-btn")

  // Update active button
  buttons.forEach((btn) => btn.classList.remove("active"))
  event.target.classList.add("active")

  // Filter projects
  projects.forEach((project) => {
    if (category === "all" || project.dataset.category === category) {
      project.style.display = "block"
      project.classList.add("fade-in-up")
    } else {
      project.style.display = "none"
    }
  })
}

// Mobile menu handling
function toggleMobileMenu() {
  const navbarCollapse = document.querySelector(".navbar-collapse")
  navbarCollapse.classList.toggle("show")
}

// Lazy loading for images
function lazyLoadImages() {
  const images = document.querySelectorAll("img[data-src]")
  const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const img = entry.target
        img.src = img.dataset.src
        img.classList.remove("lazy")
        imageObserver.unobserve(img)
      }
    })
  })

  images.forEach((img) => imageObserver.observe(img))
}

// Initialize lazy loading
lazyLoadImages()
