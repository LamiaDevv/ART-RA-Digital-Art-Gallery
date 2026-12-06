import cat from "@/assets/painting_cat.jpg";
import still from "@/assets/painting_still.jpg";
import figure from "@/assets/painting_figure.jpg";
import floral from "@/assets/painting_floral.jpg";
import dunes from "@/assets/painting_dunes.jpg";
import jasmine from "@/assets/painting_jasmine.jpg";

export const ARTIST = "LAMIA ALSHAMMARI";

export type Work = {
  slug: string;
  src: string;
  title: string;
  year: string;
  medium: string;
  size: string;
  note: string;
  quote: string;
  story: string[];
};

export const works: Work[] = [
  {
    slug: "night-garden", src: floral, title: "Night Garden", year: "2025", medium: "Oil on linen", size: "90 × 70 cm",
    note: "Red and violet blooms pushed out of a dark field with a palette knife.",
    quote: "I wanted flowers that glow without the sun.",
    story: [
      "Night Garden began on a sleepless night, when the garden outside the studio window turned into shapes without names. Only the brightest colours survived the dark — the reds, the deep violets, a hint of orange where a street lamp touched the petals.",
      "The painting was built in thick layers with a palette knife, scraped back and laid on again over three weeks. Every bloom is a small fight between the dark ground and the paint pushing through it.",
      "It is a painting about the things that stay beautiful when no one is watching.",
    ],
  },
  {
    slug: "still-life-blue-jug", src: still, title: "Still Life with Blue Jug", year: "2026", medium: "Oil on canvas", size: "60 × 80 cm",
    note: "Bottles, citrus and a borrowed jug, painted in a single afternoon of late light.",
    quote: "The jug belonged to my grandmother. It still holds the afternoon.",
    story: [
      "The blue jug came from a grandmother's kitchen, where it sat for years beside the oranges and the bottles of rose water. Placing it on the studio table felt like bringing the whole house along.",
      "The painting was made in one long afternoon, racing the light as it moved across the cloth. The warm glow on the left is the last hour of sun before evening.",
      "A still life, but full of memory: every object here was used, held and loved before it was painted.",
    ],
  },
  {
    slug: "walking-pink", src: figure, title: "Walking, Pink", year: "Undated", medium: "Gouache on paper", size: "40 × 55 cm",
    note: "A figure caught between steps, almost dissolving into the pale ground.",
    quote: "She is leaving, or arriving. I never decided.",
    story: [
      "This small gouache started as a quick sketch of a stranger crossing a street — a pink dress, a confident step, gone in a second.",
      "Back in the studio the background was washed away until only the figure remained, almost floating on the paper. Leaving the space empty made the movement louder.",
      "It is the quietest work in the gallery, and the one visitors stand in front of the longest.",
    ],
  },
  {
    slug: "desert-dusk", src: dunes, title: "Desert at Dusk", year: "2026", medium: "Oil on canvas", size: "100 × 75 cm",
    note: "Rose-gold dunes and a lone figure walking toward the last light.",
    quote: "The desert is never empty. It is full of waiting.",
    story: [
      "Desert at Dusk grew from childhood trips into the dunes, when the family would drive out just before sunset to watch the sand change colour from gold to rose to violet.",
      "The lone figure and the single palm are there to give the land its size. Without them, the dunes would just be colour; with them, they become a journey.",
      "This painting is a love letter to home — to the silence, the wind and the warmth that stays in the sand after dark.",
    ],
  },
  {
    slug: "jasmine", src: jasmine, title: "Jasmine", year: "2025", medium: "Oil on board", size: "50 × 65 cm",
    note: "A portrait with closed eyes, wrapped in white jasmine.",
    quote: "Some memories arrive as a scent before they arrive as a picture.",
    story: [
      "Jasmine is a portrait of remembering. The closed eyes are not sleep — they are the moment a scent brings back a whole summer.",
      "The flowers were painted first, then the face was found among them, slowly, in soft teal shadows. The work changed many times before the expression felt calm enough.",
      "It is the most personal work in the collection, and it is not for sale.",
    ],
  },
  {
    slug: "passenger", src: cat, title: "Passenger", year: "2026", medium: "Oil on board", size: "80 × 60 cm",
    note: "The gallery's last wall — a cat in a car window, watching you leave.",
    quote: "He looks at everyone as if they owe him a story.",
    story: [
      "Passenger was painted from a photo taken in a parking lot: a grey cat sitting perfectly still in the window of an old orange car, judging every person who walked by.",
      "The loose, fast brushwork keeps the moment alive — the reflections, the chrome of the mirror, the patience in the cat's face.",
      "It hangs on the last wall of the gallery on purpose. As you leave, he watches you go.",
    ],
  },
];
