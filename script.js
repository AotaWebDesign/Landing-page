// Mobile Navigation Toggle
const navToggle = document.getElementById("nav-toggle")
const navMenu = document.getElementById("nav-menu")

navToggle.addEventListener("click", () => {
  navMenu.classList.toggle("active")
  navToggle.classList.toggle("active")
})

// Close mobile menu when clicking on a link
document.querySelectorAll(".nav-link").forEach((link) => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("active")
    navToggle.classList.remove("active")
  })
})

// Close mobile menu when clicking outside
document.addEventListener("click", (e) => {
  if (!navMenu.contains(e.target) && !navToggle.contains(e.target)) {
    navMenu.classList.remove("active")
    navToggle.classList.remove("active")
  }
})

// Navbar scroll effect
const navbar = document.getElementById("navbar")

window.addEventListener("scroll", () => {
  if (window.scrollY > 50) {
    navbar.classList.add("scrolled")
  } else {
    navbar.classList.remove("scrolled")
  }
})

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault()
    const target = document.querySelector(this.getAttribute("href"))
    if (target) {
      const offsetTop = target.offsetTop - 70 // Account for fixed navbar
      window.scrollTo({
        top: offsetTop,
        behavior: "smooth",
      })
    }
  })
})

// Intersection Observer for animations
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -50px 0px",
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = "1"
      entry.target.style.transform = "translateY(0)"
    }
  })
}, observerOptions)

// Observe elements for animation
document.querySelectorAll(".about-card, .initiative-card, .blog-card").forEach((el) => {
  el.style.opacity = "0"
  el.style.transform = "translateY(30px)"
  el.style.transition = "opacity 0.6s ease, transform 0.6s ease"
  observer.observe(el)
})

// Contact form handling
const contactForm = document.getElementById("contact-form")

contactForm.addEventListener("submit", function (e) {
  e.preventDefault()

  // Get form data
  const formData = new FormData(this)
  const name = formData.get("name")
  const email = formData.get("email")
  const message = formData.get("message")

  // Simple validation
  if (!name || !email || !message) {
    alert("Por favor, preencha todos os campos.")
    return
  }

  // Email validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!emailRegex.test(email)) {
    alert("Por favor, insira um email válido.")
    return
  }

  // Simulate form submission
  const submitButton = this.querySelector('button[type="submit"]')
  const originalText = submitButton.innerHTML

  submitButton.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Enviando...'
  submitButton.disabled = true

  setTimeout(() => {
    alert("Mensagem enviada com sucesso! Entraremos em contato em breve.")
    this.reset()
    submitButton.innerHTML = originalText
    submitButton.disabled = false
  }, 2000)
})

// Add hover effects to cards
document.querySelectorAll(".about-card, .initiative-card, .blog-card").forEach((card) => {
  card.addEventListener("mouseenter", function () {
    this.style.transform = "translateY(-8px) scale(1.02)"
    this.style.boxShadow = "0 20px 40px rgba(0,0,0,0.15)"
  })

  card.addEventListener("mouseleave", function () {
    this.style.transform = "translateY(0) scale(1)"
    this.style.boxShadow = "0 4px 6px rgba(0,0,0,0.1)"
  })
})

// Parallax effect for hero background
window.addEventListener("scroll", () => {
  const scrolled = window.pageYOffset
  const heroBackground = document.querySelector(".hero-background")
  if (heroBackground) {
    heroBackground.style.transform = `translateY(${scrolled * 0.5}px)`
  }
})

// Add loading animation
window.addEventListener("load", () => {
  document.body.classList.add("loaded")
})

// Counter animation for statistics (if needed)
function animateCounter(element, target, duration = 2000) {
  let start = 0
  const increment = target / (duration / 16)

  const timer = setInterval(() => {
    start += increment
    element.textContent = Math.floor(start)

    if (start >= target) {
      element.textContent = target
      clearInterval(timer)
    }
  }, 16)
}

// Initialize counters when they come into view
const counters = document.querySelectorAll(".counter")
const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      const target = Number.parseInt(entry.target.dataset.target)
      animateCounter(entry.target, target)
      counterObserver.unobserve(entry.target)
    }
  })
})

counters.forEach((counter) => {
  counterObserver.observe(counter)
})

// Add dynamic year to footer
const currentYear = new Date().getFullYear()
const footerYear = document.querySelector(".footer-bottom p")
if (footerYear) {
  footerYear.innerHTML = footerYear.innerHTML.replace("2024", currentYear)
}

// Lazy loading for images
const images = document.querySelectorAll("img[data-src]")
const imageObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      const img = entry.target
      img.src = img.dataset.src
      img.classList.remove("lazy")
      imageObserver.unobserve(img)
    }
  })
})

images.forEach((img) => {
  imageObserver.observe(img)
})

// Add scroll-to-top button
const scrollToTopBtn = document.createElement("button")
scrollToTopBtn.innerHTML = '<i class="fas fa-arrow-up"></i>'
scrollToTopBtn.className = "scroll-to-top"
scrollToTopBtn.setAttribute("aria-label", "Voltar ao topo")
scrollToTopBtn.style.cssText = `
    position: fixed;
    bottom: 20px;
    right: 20px;
    width: 50px;
    height: 50px;
    background: var(--primary-color);
    color: white;
    border: none;
    border-radius: 50%;
    cursor: pointer;
    opacity: 0;
    visibility: hidden;
    transition: all 0.3s ease;
    z-index: 1000;
    box-shadow: var(--shadow-lg);
    display: flex;
    align-items: center;
    justify-content: center;
`

document.body.appendChild(scrollToTopBtn)

window.addEventListener("scroll", () => {
  if (window.pageYOffset > 300) {
    scrollToTopBtn.style.opacity = "1"
    scrollToTopBtn.style.visibility = "visible"
  } else {
    scrollToTopBtn.style.opacity = "0"
    scrollToTopBtn.style.visibility = "hidden"
  }
})

scrollToTopBtn.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  })
})

// Add hover effect to scroll-to-top button
scrollToTopBtn.addEventListener("mouseenter", () => {
  scrollToTopBtn.style.transform = "scale(1.1)"
  scrollToTopBtn.style.background = "var(--accent-color)"
})

scrollToTopBtn.addEventListener("mouseleave", () => {
  scrollToTopBtn.style.transform = "scale(1)"
  scrollToTopBtn.style.background = "var(--primary-color)"
})

// Add funcionalidade para botão "Assista ao Vídeo"
const videoButton = document.querySelector(".hero-content .btn-secondary")
if (videoButton) {
  videoButton.addEventListener("click", (e) => {
    e.preventDefault()
    // Criar modal para vídeo
    const modal = document.createElement("div")
    modal.className = "video-modal"
    modal.innerHTML = `
      <div class="video-modal-content">
        <span class="video-modal-close">&times;</span>
        <iframe width="560" height="315" 
          src="" 
          frameborder="0" 
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
          allowfullscreen>
        </iframe>
      </div>
    `

    // Estilos do modal
    modal.style.cssText = `
      position: fixed;
      z-index: 10000;
      left: 0;
      top: 0;
      width: 100%;
      height: 100%;
      background-color: rgba(0,0,0,0.8);
      display: flex;
      justify-content: center;
      align-items: center;
    `

    const modalContent = modal.querySelector(".video-modal-content")
    modalContent.style.cssText = `
      position: relative;
      background: white;
      padding: 20px;
      border-radius: 10px;
      max-width: 90%;
      max-height: 90%;
    `

    const closeBtn = modal.querySelector(".video-modal-close")
    closeBtn.style.cssText = `
      position: absolute;
      top: 10px;
      right: 15px;
      font-size: 28px;
      font-weight: bold;
      cursor: pointer;
      color: #aaa;
    `

    document.body.appendChild(modal)

    // Fechar modal
    const closeModal = () => {
      document.body.removeChild(modal)
    }

    closeBtn.addEventListener("click", closeModal)
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeModal()
    })

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeModal()
    })
  })
}

// Add funcionalidade para botões "Saiba Mais" das iniciativas
document.querySelectorAll(".initiative-card .btn").forEach((button) => {
  button.addEventListener("click", (e) => {
    e.preventDefault()
    const card = button.closest(".initiative-card")
    const title = card.querySelector("h3").textContent

    // Criar modal informativo
    const modal = document.createElement("div")
    modal.className = "info-modal"
    modal.innerHTML = `
      <div class="info-modal-content">
        <span class="info-modal-close">&times;</span>
        <h2>${title}</h2>
        <p>Esta é uma iniciativa importante para a sustentabilidade. Aqui você encontrará mais detalhes sobre como participar e contribuir para um futuro mais verde.</p>
        <div class="modal-actions">
          <button class="btn btn-primary">Participar</button>
          <button class="btn btn-secondary">Compartilhar</button>
        </div>
      </div>
    `

    // Estilos do modal
    modal.style.cssText = `
      position: fixed;
      z-index: 10000;
      left: 0;
      top: 0;
      width: 100%;
      height: 100%;
      background-color: rgba(0,0,0,0.8);
      display: flex;
      justify-content: center;
      align-items: center;
    `

    const modalContent = modal.querySelector(".info-modal-content")
    modalContent.style.cssText = `
      background: white;
      padding: 30px;
      border-radius: 15px;
      max-width: 500px;
      max-height: 80%;
      overflow-y: auto;
      position: relative;
    `

    const closeBtn = modal.querySelector(".info-modal-close")
    closeBtn.style.cssText = `
      position: absolute;
      top: 15px;
      right: 20px;
      font-size: 28px;
      font-weight: bold;
      cursor: pointer;
      color: #aaa;
    `

    document.body.appendChild(modal)

    // Fechar modal
    const closeModal = () => {
      document.body.removeChild(modal)
    }

    closeBtn.addEventListener("click", closeModal)
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeModal()
    })

    // Funcionalidade dos botões do modal
    modal.querySelector(".btn-primary").addEventListener("click", () => {
      alert("Obrigado pelo interesse! Em breve entraremos em contato.")
      closeModal()
    })

    modal.querySelector(".btn-secondary").addEventListener("click", () => {
      if (navigator.share) {
        navigator.share({
          title: title,
          text: "Confira esta iniciativa sustentável!",
          url: window.location.href,
        })
      } else {
        // Fallback para navegadores sem Web Share API
        navigator.clipboard.writeText(window.location.href)
        alert("Link copiado para a área de transferência!")
      }
      closeModal()
    })
  })
})

// Add funcionalidade para botões "Leia Mais" do blog
document.querySelectorAll(".blog-card .btn").forEach((button) => {
  button.addEventListener("click", (e) => {
    e.preventDefault()
    const card = button.closest(".blog-card")
    const title = card.querySelector("h3").textContent
    const excerpt = card.querySelector("p").textContent

    // Simular navegação para artigo completo
    const modal = document.createElement("div")
    modal.className = "article-modal"
    modal.innerHTML = `
      <div class="article-modal-content">
        <span class="article-modal-close">&times;</span>
        <article>
          <h1>${title}</h1>
          <div class="article-meta">
            <span>📅 ${new Date().toLocaleDateString("pt-BR")}</span>
            <span>👤 Equipe EcoVerde</span>
            <span>⏱️ 5 min de leitura</span>
          </div>
          <p>${excerpt}</p>
          <p>Este é um artigo completo sobre sustentabilidade. Aqui você encontrará informações detalhadas, dicas práticas e insights valiosos para implementar práticas mais sustentáveis em sua vida cotidiana.</p>
          <p>A sustentabilidade não é apenas uma tendência, mas uma necessidade urgente para garantir um futuro melhor para as próximas gerações. Cada pequena ação conta e pode fazer a diferença.</p>
          <div class="article-actions">
            <button class="btn btn-primary">Curtir</button>
            <button class="btn btn-secondary">Compartilhar</button>
            <button class="btn btn-outline">Salvar</button>
          </div>
        </article>
      </div>
    `

    // Estilos do modal
    modal.style.cssText = `
      position: fixed;
      z-index: 10000;
      left: 0;
      top: 0;
      width: 100%;
      height: 100%;
      background-color: rgba(0,0,0,0.8);
      display: flex;
      justify-content: center;
      align-items: center;
      overflow-y: auto;
    `

    const modalContent = modal.querySelector(".article-modal-content")
    modalContent.style.cssText = `
      background: white;
      padding: 40px;
      border-radius: 15px;
      max-width: 800px;
      max-height: 90%;
      overflow-y: auto;
      position: relative;
      margin: 20px;
    `

    document.body.appendChild(modal)

    // Fechar modal
    const closeModal = () => {
      document.body.removeChild(modal)
    }

    modal.querySelector(".article-modal-close").addEventListener("click", closeModal)
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeModal()
    })
  })
})

// Add funcionalidade de busca (se houver campo de busca)
const searchInput = document.querySelector('input[type="search"]')
if (searchInput) {
  searchInput.addEventListener("input", (e) => {
    const searchTerm = e.target.value.toLowerCase()
    const searchableElements = document.querySelectorAll(".blog-card, .initiative-card")

    searchableElements.forEach((element) => {
      const text = element.textContent.toLowerCase()
      if (text.includes(searchTerm)) {
        element.style.display = "block"
        element.style.opacity = "1"
      } else {
        element.style.display = "none"
        element.style.opacity = "0"
      }
    })
  })
}

// Add notificações toast
function showToast(message, type = "success") {
  const toast = document.createElement("div")
  toast.className = `toast toast-${type}`
  toast.textContent = message
  toast.style.cssText = `
    position: fixed;
    top: 20px;
    right: 20px;
    background: ${type === "success" ? "var(--primary-color)" : "#e74c3c"};
    color: white;
    padding: 15px 20px;
    border-radius: 8px;
    z-index: 10001;
    opacity: 0;
    transform: translateX(100%);
    transition: all 0.3s ease;
    box-shadow: var(--shadow-lg);
  `

  document.body.appendChild(toast)

  // Animar entrada
  setTimeout(() => {
    toast.style.opacity = "1"
    toast.style.transform = "translateX(0)"
  }, 100)

  // Remover após 3 segundos
  setTimeout(() => {
    toast.style.opacity = "0"
    toast.style.transform = "translateX(100%)"
    setTimeout(() => {
      document.body.removeChild(toast)
    }, 300)
  }, 3000)
}

// Add funcionalidade de newsletter (se houver)
const newsletterForm = document.querySelector("form[data-newsletter]")
if (newsletterForm) {
  newsletterForm.addEventListener("submit", (e) => {
    e.preventDefault()
    const email = newsletterForm.querySelector('input[type="email"]').value

    if (email) {
      showToast("Obrigado por se inscrever na nossa newsletter!", "success")
      newsletterForm.reset()
    } else {
      showToast("Por favor, insira um email válido.", "error")
    }
  })
}
