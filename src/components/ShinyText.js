export default function ShinyText({ text, speed, color, shineColor }) {
  return <span className="shiny-text" style={{
    '--shine-speed': speed+'s', '--shine-base':color, '--shine-highlight':shineColor
  }}>{text}</span>
}
