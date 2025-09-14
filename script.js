// Highlight active nav link
const links = document.querySelectorAll('.nav-link')
const current = window.location.href

links.forEach((link) => {
  if (current.includes(link.getAttribute('href'))) {
    link.classList.add('active')
  } else {
    link.classList.remove('active')
  }
})
