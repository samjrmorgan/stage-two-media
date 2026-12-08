export type HeroSlide = {
  src: string;
  /** Optional alternate image shown in place of `src` on narrow (mobile) viewports. */
  mobileSrc?: string;
  alt: string;
  /** Alt text for `mobileSrc`, when it depicts different content than `src`. */
  mobileAlt?: string;
  /** CSS object-position, to keep a subject clear of the headline. Defaults to centre. */
  focus?: string;
  award?: {
    label: string;
    detail: string;
    badges: { src: string; alt: string }[];
  };
};

export const heroSlides: HeroSlide[] = [
  {
    src: "/images/hero/primary-colours-senegal.jpg",
    mobileSrc: "/images/hero/world-vision-bangladesh-ruby.jpg",
    alt: "\"Primary Colours of Senegal\" - a man walking past a red curtained doorway in a Senegalese village",
    mobileAlt: "Portrait of a young woman in a teal shawl against a teal wall, partially framed by a curtain, Bangladesh",
    award: {
      label: "Award-winning photography",
      detail: "\"Primary Colours of Senegal\", shot on location with World Vision",
      badges: [
        {
          src: "/brand/awards/refocus-peoples-vote.png",
          alt: "People's Vote Award, Travel - reFocus Awards 2025 Color Photography Contest",
        },
        {
          src: "/brand/awards/refocus-honorable-mention.png",
          alt: "Honorable Mention, Street - reFocus Awards 2025 Color Photography Contest",
        },
        {
          src: "/brand/awards/chromatic-honorable-mention.png",
          alt: "Honorable Mention - Chromatic Photography Awards 2025",
        },
      ],
    },
  },
  {
    src: "/images/hero/world-vision-bangladesh-ruby.jpg",
    alt: "Portrait of a young woman in a teal shawl against a teal wall, partially framed by a curtain, Bangladesh",
  },
  {
    src: "/images/work/documentary-zero-to-100/documentary-zero-to-100-hero.jpg",
    alt: "A rider leaning into a corner on a vintage number 20 racing motorcycle, from Stage Two's documentary Zero to 100",
  },
  {
    src: "/images/hero/moldova-snow.jpg",
    focus: "50% 75%",
    alt: "A man in a navy winter jacket and black beanie carrying an axe over his shoulder as snow falls on a village path in Moldova",
  },
  {
    src: "/images/hero/ben-mirjam-upscaled.jpg",
    alt: "Bride and groom embracing in golden light",
  },
  {
    src: "/images/hero/world-vision-sierra-leone-eyes.jpg",
    alt: "Close portrait of a child's eyes, Sierra Leone",
  },
  {
    src: "/images/work/mca-wallaroos/mca-wallaroos-09.jpg",
    alt: "Three Wallaroos players standing arms crossed on the pitch at GIO Stadium, Canberra, in front of the 'A Career in Australian Mining' big screen",
  },
  {
    src: "/images/hero/mca-reef-snorkeler.jpg",
    alt: "A snorkeler resting in a life ring on calm blue water",
  },
];
