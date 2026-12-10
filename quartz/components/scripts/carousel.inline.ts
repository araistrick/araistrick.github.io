const pauseCommand = JSON.stringify({ event: "command", func: "pauseVideo", args: [] })

function pauseMedia(slide: Element) {
  for (const video of slide.querySelectorAll("video")) {
    video.pause()
  }
  for (const frame of slide.querySelectorAll<HTMLIFrameElement>("iframe.youtube")) {
    frame.contentWindow?.postMessage(pauseCommand, "https://www.youtube.com")
  }
}

function navButton(label: string, text: string): HTMLButtonElement {
  const button = document.createElement("button")
  button.type = "button"
  button.setAttribute("aria-label", label)
  button.textContent = text
  return button
}

function setupCarousel(heading: HTMLElement, track: HTMLElement) {
  const slides = [...track.children]
  if (slides.length < 2) {
    return
  }

  const prev = navButton("Previous video", "←")
  const next = navButton("Next video", "→")
  const counter = document.createElement("span")
  const nav = document.createElement("span")
  nav.className = "carousel-nav"
  nav.append(prev, counter, next)
  heading.append(nav)

  let current = 0
  const render = () => {
    counter.textContent = `${current + 1} / ${slides.length}`
  }
  const show = (index: number) => {
    const wrapped = (index + slides.length) % slides.length
    track.scrollTo({ left: wrapped * track.clientWidth, behavior: "smooth" })
  }
  const onScroll = () => {
    const index = Math.round(track.scrollLeft / track.clientWidth)
    if (index === current || index < 0 || index >= slides.length) {
      return
    }
    pauseMedia(slides[current])
    current = index
    render()
  }

  prev.addEventListener("click", () => show(current - 1))
  next.addEventListener("click", () => show(current + 1))
  track.addEventListener("scroll", onScroll, { passive: true })
  render()
}

const heading = document.getElementById("research")
const track = heading?.nextElementSibling
if (heading && track instanceof HTMLUListElement) {
  setupCarousel(heading, track)
}
