// @ts-ignore
import script from "./scripts/carousel.inline"
import { QuartzComponent, QuartzComponentConstructor } from "./types"

export default (() => {
  const VideoCarousel: QuartzComponent = () => null
  VideoCarousel.afterDOMLoaded = script
  return VideoCarousel
}) satisfies QuartzComponentConstructor
