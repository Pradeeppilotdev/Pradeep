import Lanyard from './Lanyard'

// Place these three generated files into src/assets/lanyard/ (or your
// public/assets folder — adjust the paths below to match):
//
//   card-front.png       -> round photo cutout + "pradeeppilot.dev" + orange
//                            blast theme (used as the card's front face)
//   rope-logo-round.png  -> the standalone round logo (source crop, in case
//                            you want it elsewhere, e.g. favicon/avatar)
//   lanyard-band.png     -> tileable strip with the round logo repeated,
//                            used as the lanyard rope/band texture
//
// lanyardWidth is bumped up so the custom band texture has more room to read.

export default function LanyardSection() {
  return (
    <Lanyard
      position={[0, 0, 20]}
      gravity={[0, -40, 0]}
      frontImage="/assets/lanyard/card-front.png"
      imageFit="cover"
      lanyardImage="/assets/lanyard/lanyard-band.png"
      lanyardWidth={1.4}
    />
  )
}
