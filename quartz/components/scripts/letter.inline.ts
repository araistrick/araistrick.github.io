const letter = document.getElementById("letter")
const letterLink = document.querySelector<HTMLAnchorElement>('a[href="#letter"]')

if (letter && letterLink) {
  const setOpen = (open: boolean) => {
    letter.classList.toggle("open", open)
    letterLink.setAttribute("aria-expanded", String(open))
  }
  setOpen(location.hash === "#letter")
  letterLink.addEventListener("click", (event) => {
    event.preventDefault()
    setOpen(!letter.classList.contains("open"))
  })
}
