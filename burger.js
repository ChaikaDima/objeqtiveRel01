// function toggleMenu() {
//   const sidebar = document.querySelector('.sidebar')

//   if (sidebar.classList.contains('open')) {
//     sidebar.classList.remove('open')
//     sidebar.classList.add('close')

//     setTimeout(() => {
//       sidebar.classList.remove('close')
//       sidebar.style.display = 'none'
//     }, 300) // время совпадает с animation-duration
//   } else {
//     sidebar.style.display = 'flex'
//     sidebar.classList.remove('close')
//     sidebar.classList.add('open')
//   }
// }
function toggleMenu() {
  const sidebar = document.querySelector('.sidebar')
  const burger = document.querySelector('.burger')
  const opening = !sidebar.classList.contains('open')

  if (opening) {
    sidebar.style.display = 'flex'
    sidebar.classList.remove('close')
    sidebar.classList.add('open')
  } else {
    sidebar.classList.remove('open')
    sidebar.classList.add('close')
    setTimeout(() => {
      sidebar.classList.remove('close')
      sidebar.style.display = 'none'
    }, 300)
  }

  burger.classList.toggle('is-open', opening) // <-- важно
  burger.setAttribute('aria-expanded', opening ? 'true' : 'false')
}

/* Мгновенная обратная связь при нажатии (для iOS/Android) */
document.addEventListener('DOMContentLoaded', () => {
  const burger = document.querySelector('.burger')
  if (!burger) return

  // «press» класс
  const pressOn = () => burger.classList.add('is-pressing')
  const pressOff = () => burger.classList.remove('is-pressing')

  burger.addEventListener('pointerdown', pressOn)
  burger.addEventListener('pointerup', pressOff)
  burger.addEventListener('pointerleave', pressOff)
  burger.addEventListener('blur', pressOff)

  // поддержка клавиатуры, если burger останется <div role="button">
  burger.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      toggleMenu()
    }
  })
})
