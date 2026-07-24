import './style.css'
import { gsap } from 'gsap'

// ===== Navbar Scroll Effect =====
const navbar = document.getElementById('navbar')
const menuBtn = document.getElementById('menu-btn')
const mobileMenu = document.getElementById('mobile-menu')

const setNavbarState = () => {
  navbar?.classList.toggle('scrolled', window.scrollY > 50)
}

const closeMobileMenu = () => {
  navbar?.classList.remove('menu-open')
  menuBtn?.classList.remove('is-active')
  menuBtn?.setAttribute('aria-expanded', 'false')
  menuBtn?.setAttribute('aria-label', 'Open menu')
  mobileMenu?.classList.add('hidden')
}

const toggleMobileMenu = () => {
  const isOpen = mobileMenu?.classList.contains('hidden')

  navbar?.classList.toggle('menu-open', isOpen)
  menuBtn?.classList.toggle('is-active', isOpen)
  menuBtn?.setAttribute('aria-expanded', String(isOpen))
  menuBtn?.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu')
  mobileMenu?.classList.toggle('hidden', !isOpen)
}

setNavbarState()
window.addEventListener('scroll', setNavbarState, { passive: true })
menuBtn?.addEventListener('click', toggleMobileMenu)

mobileMenu?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', closeMobileMenu)
})

window.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') closeMobileMenu()
})

window.addEventListener('resize', () => {
  if (window.innerWidth >= 768) closeMobileMenu()
})

// ===== GSAP Page Load Animations =====
window.addEventListener('DOMContentLoaded', () => {
  const tl = gsap.timeline({ defaults: { ease: 'power4.out', duration: 1.2 } })

  // Fade in the navbar
  tl.from('#navbar', {
    y: -20,
    opacity: 0,
    duration: 1
  })

  // Stagger animate text elements and buttons in the Hero section
  .from('.hero-pill', {
    y: 30,
    opacity: 0,
  }, '-=0.6')
  
  .from('.hero-title', {
    y: 40,
    opacity: 0,
  }, '-=1.0')
  
  .from('.hero-desc', {
    y: 30,
    opacity: 0,
  }, '-=1.0')
  
  .from('.hero-buttons a', {
    y: 20,
    opacity: 0,
    stagger: 0.15
  }, '-=1.0')

  // Smooth zoom-in slide-up for the hero image
  .from('.hero-image-wrapper', {
    y: 50,
    opacity: 0,
    scale: 0.95,
    duration: 1.5
  }, '-=1.2')
})
