// @ts-ignore
import script from "./scripts/letter.inline"
import { QuartzComponent, QuartzComponentConstructor } from "./types"

export default (() => {
  const LetterToggle: QuartzComponent = () => null
  LetterToggle.afterDOMLoaded = script
  return LetterToggle
}) satisfies QuartzComponentConstructor
