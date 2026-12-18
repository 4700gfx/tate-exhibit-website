// One place for every photo's title, caption and screen-reader description,
// so the hero, About and Gallery sections always describe a photo the same way.
// Years and categories drive the Gallery filters.
import creative from '../components/images/creative.jpg'
import painting from '../components/images/painting.jpg'
import sunrise from '../components/images/sunrise-bw.jpeg'
import market from '../components/images/market-color.jpeg'
import slickBw from '../components/images/slick-bw.jpeg'
import loColor from '../components/images/lo-color.jpeg'
import makeMoney from '../components/images/make-money-color.jpeg'
import blackSuit from '../components/images/blacksuit-bw.jpeg'
import blackWoman from '../components/images/blackwoman-bw.jpeg'
import slickColor from '../components/images/slick-1-color.jpeg'

export const PHOTOS = {
  firstStrokes: {
    src: creative,
    title: 'First Strokes',
    category: 'Process',
    style: 'Color',
    year: '2024',
    alt: 'A hand holding a brush over a watercolor palette, beside an open sketchbook with a few test strokes',
    description: 'A sketchbook, a watercolor palette and a brush caught mid-stroke. A quiet look at where every painting starts.',
  },
  paletteTests: {
    // Same photo as First Strokes until Tate sends a painting to use here
    src: painting,
    title: 'Palette Tests',
    category: 'Process',
    style: 'Color',
    year: '2024',
    alt: 'Watercolor paints in a palette next to a sketchbook page with green and red test marks',
    description: 'Soft greens and reds tried out on paper first, before a single mark goes on the canvas.',
  },
  firstLight: {
    src: sunrise,
    title: 'First Light',
    category: 'Landscape',
    style: 'Black & White',
    year: '2023',
    alt: 'Black and white photo of the sun breaking through clouds over the ocean, its reflection stretching across the water',
    description: 'The sun breaks through low clouds over the water, and its reflection runs all the way to the shore.',
  },
  marketDay: {
    src: market,
    title: 'Market Day',
    category: 'Street',
    style: 'Color',
    year: '2024',
    alt: 'Two smiling women at a market stall covered in handmade necklaces and jewelry',
    description: 'Two vendors share a laugh over a table of handmade jewelry, the whole stall full of color, beads and conversation.',
  },
  roots: {
    src: slickBw,
    title: 'Roots',
    category: 'Portrait',
    style: 'Black & White',
    year: '2023',
    alt: 'Black and white photo of a man seen from behind, his long locs lit by the sun against leafy trees',
    description: 'Shot from behind, long locs catch the sunlight against the trees. A portrait that tells its story without a face.',
  },
  smokeBreak: {
    src: loColor,
    title: 'Smoke Break',
    category: 'Street',
    style: 'Color',
    year: '2024',
    alt: 'A man in glasses and a yellow trucker cap breathing out a cloud of smoke, lit by a camera flash',
    description: 'Glasses, a yellow trucker cap and a cloud of smoke, lit hard by the flash against the dark.',
  },
  makeMoney: {
    src: makeMoney,
    title: 'Make Money Not Friends',
    category: 'Portrait',
    style: 'Color',
    year: '2024',
    alt: 'Friends on stone steps at night, one wearing a jacket that reads Make Money Not Friends',
    description: 'Friends gather on the steps after dark, with the message on the back of the jacket front and center.',
  },
  twoInBlack: {
    src: blackSuit,
    title: 'Two in Black',
    category: 'Portrait',
    style: 'Black & White',
    year: '2023',
    alt: 'Two people in dark suits and sunglasses, shot from below against a bright sky',
    description: 'Two figures in dark suits and sunglasses, shot from low so they stand tall against a blown-out sky.',
  },
  sunlitSmile: {
    src: blackWoman,
    title: 'Sunlit Smile',
    category: 'Portrait',
    style: 'Black & White',
    year: '2023',
    alt: 'Black and white portrait of a smiling woman with her hair up and a beaded necklace, backlit by the sky',
    description: 'Backlit by a bright sky, she smiles straight into the lens while her beaded necklace catches the light.',
  },
  standingGround: {
    src: slickColor,
    title: 'Standing Ground',
    category: 'Portrait',
    style: 'Color',
    alt: 'A man with locs in a graphic T-shirt standing in a store aisle, looking straight into the camera',
    description: 'Locs, chains and a graphic tee, standing calm in the middle of a busy store aisle.',
  },
}
