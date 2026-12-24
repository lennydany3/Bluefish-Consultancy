// Pixel-art shapes extracted from the original Bluefish design file.
// Each layer is [fill colour, SVG path of 1x1 pixel squares].
export type PixelLayer = readonly [fill: string, d: string];
export type PixelArtData = { viewBox: string; layers: readonly PixelLayer[] };
export type ResponsiveArt = { desktop: PixelArtData; mobile: PixelArtData };

export const menuIcon: PixelArtData = {
  "viewBox": "0 0 6 5",
  "layers": [
    [
      "#0B1B4A",
      "M0 0h6v1h-6zM0 2h6v1h-6zM0 4h6v1h-6z"
    ]
  ]
};

export const heroWave: ResponsiveArt = {
  "desktop": {
    "viewBox": "0 0 120 22",
    "layers": [
      [
        "#8DB8F0",
        "M90 4h1v1h-1zM89 7h1v1h-1zM93 9h1v1h-1z"
      ],
      [
        "#CFE1FA",
        "M92 5h1v1h-1z"
      ],
      [
        "#FFFFFF",
        "M91 2h1v1h-1zM88 5h1v1h-1zM99 5h1v1h-1zM85 7h1v1h-1zM91 7h1v1h-1zM87 8h1v1h-1zM97 9h2v1h-2zM97 10h1v1h-1zM103 10h1v1h-1zM83 11h2v1h-2zM93 11h1v1h-1zM7 12h1v1h-1zM59 12h1v1h-1zM64 12h1v1h-1zM79 12h1v1h-1zM7 13h1v1h-1zM12 13h1v1h-1zM67 13h1v1h-1zM70 13h1v1h-1zM74 13h3v1h-3zM84 13h2v1h-2zM99 13h1v1h-1zM106 13h1v1h-1zM112 13h1v1h-1zM115 13h1v1h-1zM11 14h2v1h-2zM14 14h2v1h-2zM46 14h2v1h-2zM50 14h2v1h-2zM55 14h1v1h-1zM67 14h1v1h-1zM70 14h1v1h-1zM74 14h1v1h-1zM81 14h2v1h-2zM84 14h1v1h-1zM87 14h1v1h-1zM94 14h1v1h-1zM99 14h7v1h-7zM112 14h1v1h-1zM115 14h1v1h-1zM5 15h1v1h-1zM8 15h1v1h-1zM11 15h1v1h-1zM29 15h1v1h-1zM43 15h1v1h-1zM52 15h1v1h-1zM55 15h2v1h-2zM60 15h1v1h-1zM71 15h1v1h-1zM85 15h4v1h-4zM94 15h2v1h-2zM98 15h2v1h-2zM104 15h2v1h-2zM109 15h2v1h-2zM5 16h1v1h-1zM8 16h1v1h-1zM33 16h1v1h-1zM43 16h2v1h-2zM49 16h6v1h-6zM56 16h1v1h-1zM61 16h1v1h-1zM64 16h2v1h-2zM70 16h2v1h-2zM76 16h1v1h-1zM79 16h2v1h-2zM86 16h2v1h-2zM89 16h3v1h-3zM94 16h1v1h-1zM98 16h4v1h-4zM105 16h5v1h-5zM111 16h4v1h-4zM117 16h1v1h-1zM4 17h3v1h-3zM9 17h2v1h-2zM12 17h3v1h-3zM19 17h1v1h-1zM25 17h2v1h-2zM33 17h1v1h-1zM36 17h2v1h-2zM40 17h2v1h-2zM43 17h1v1h-1zM45 17h1v1h-1zM50 17h1v1h-1zM52 17h2v1h-2zM55 17h1v1h-1zM60 17h3v1h-3zM65 17h1v1h-1zM74 17h2v1h-2zM78 17h2v1h-2zM82 17h1v1h-1zM86 17h3v1h-3zM90 17h2v1h-2zM94 17h5v1h-5zM100 17h1v1h-1zM108 17h6v1h-6zM116 17h1v1h-1zM0 18h1v1h-1zM2 18h1v1h-1zM8 18h3v1h-3zM12 18h1v1h-1zM15 18h1v1h-1zM19 18h2v1h-2zM25 18h3v1h-3zM29 18h2v1h-2zM33 18h1v1h-1zM39 18h4v1h-4zM45 18h3v1h-3zM51 18h3v1h-3zM55 18h1v1h-1zM57 18h5v1h-5zM63 18h1v1h-1zM65 18h4v1h-4zM73 18h2v1h-2zM76 18h1v1h-1zM81 18h1v1h-1zM84 18h1v1h-1zM86 18h3v1h-3zM90 18h1v1h-1zM93 18h2v1h-2zM96 18h4v1h-4zM102 18h1v1h-1zM104 18h1v1h-1zM111 18h2v1h-2zM115 18h5v1h-5zM9 19h4v1h-4zM14 19h1v1h-1zM18 19h1v1h-1zM20 19h3v1h-3zM27 19h3v1h-3zM31 19h4v1h-4zM39 19h1v1h-1zM41 19h2v1h-2zM45 19h3v1h-3zM51 19h4v1h-4zM58 19h3v1h-3zM62 19h2v1h-2zM68 19h10v1h-10zM79 19h5v1h-5zM85 19h7v1h-7zM93 19h4v1h-4zM100 19h1v1h-1zM103 19h2v1h-2zM106 19h1v1h-1zM108 19h2v1h-2zM111 19h5v1h-5zM117 19h1v1h-1zM119 19h1v1h-1zM0 20h5v1h-5zM6 20h5v1h-5zM12 20h1v1h-1zM14 20h1v1h-1zM16 20h1v1h-1zM20 20h2v1h-2zM24 20h4v1h-4zM29 20h6v1h-6zM38 20h7v1h-7zM46 20h2v1h-2zM51 20h2v1h-2zM54 20h5v1h-5zM60 20h3v1h-3zM65 20h1v1h-1zM67 20h2v1h-2zM71 20h2v1h-2zM75 20h6v1h-6zM82 20h4v1h-4zM87 20h9v1h-9zM99 20h2v1h-2zM102 20h2v1h-2zM106 20h1v1h-1zM108 20h3v1h-3zM112 20h8v1h-8zM0 21h120v1h-120z"
      ]
    ]
  },
  "mobile": {
    "viewBox": "0 0 80 20",
    "layers": [
      [
        "#CFE1FA",
        "M55 4h1v1h-1z"
      ],
      [
        "#FFFFFF",
        "M54 2h1v1h-1zM52 3h1v1h-1zM47 5h1v1h-1zM50 5h2v1h-2zM53 5h1v1h-1zM11 7h2v1h-2zM50 7h2v1h-2zM11 8h1v1h-1zM48 8h1v1h-1zM71 8h2v1h-2zM79 8h1v1h-1zM22 9h2v1h-2zM25 9h2v1h-2zM45 9h2v1h-2zM51 9h1v1h-1zM58 9h1v1h-1zM62 9h1v1h-1zM79 9h1v1h-1zM23 10h1v1h-1zM31 10h1v1h-1zM35 10h1v1h-1zM43 10h2v1h-2zM47 10h1v1h-1zM56 10h1v1h-1zM58 10h1v1h-1zM62 10h1v1h-1zM72 10h1v1h-1zM76 10h2v1h-2zM2 11h1v1h-1zM4 11h1v1h-1zM11 11h1v1h-1zM13 11h1v1h-1zM26 11h1v1h-1zM42 11h1v1h-1zM49 11h2v1h-2zM56 11h1v1h-1zM58 11h1v1h-1zM62 11h1v1h-1zM65 11h1v1h-1zM67 11h1v1h-1zM72 11h3v1h-3zM0 12h1v1h-1zM2 12h1v1h-1zM5 12h1v1h-1zM10 12h2v1h-2zM13 12h1v1h-1zM27 12h2v1h-2zM33 12h1v1h-1zM43 12h3v1h-3zM51 12h3v1h-3zM67 12h1v1h-1zM70 12h1v1h-1zM77 12h2v1h-2zM0 13h1v1h-1zM2 13h1v1h-1zM4 13h1v1h-1zM13 13h1v1h-1zM27 13h1v1h-1zM29 13h2v1h-2zM39 13h1v1h-1zM45 13h4v1h-4zM53 13h8v1h-8zM64 13h3v1h-3zM72 13h2v1h-2zM75 13h1v1h-1zM78 13h1v1h-1zM3 14h4v1h-4zM10 14h1v1h-1zM12 14h1v1h-1zM18 14h2v1h-2zM32 14h2v1h-2zM39 14h3v1h-3zM46 14h1v1h-1zM48 14h6v1h-6zM55 14h1v1h-1zM58 14h1v1h-1zM61 14h2v1h-2zM67 14h3v1h-3zM75 14h1v1h-1zM79 14h1v1h-1zM3 15h2v1h-2zM6 15h1v1h-1zM8 15h2v1h-2zM14 15h1v1h-1zM17 15h2v1h-2zM21 15h3v1h-3zM26 15h1v1h-1zM28 15h4v1h-4zM37 15h3v1h-3zM44 15h1v1h-1zM46 15h1v1h-1zM55 15h2v1h-2zM60 15h1v1h-1zM63 15h3v1h-3zM67 15h8v1h-8zM76 15h1v1h-1zM4 16h1v1h-1zM6 16h1v1h-1zM8 16h1v1h-1zM18 16h3v1h-3zM23 16h6v1h-6zM35 16h1v1h-1zM37 16h2v1h-2zM40 16h2v1h-2zM43 16h1v1h-1zM45 16h1v1h-1zM47 16h2v1h-2zM50 16h21v1h-21zM72 16h1v1h-1zM74 16h1v1h-1zM2 17h2v1h-2zM5 17h2v1h-2zM8 17h3v1h-3zM13 17h1v1h-1zM15 17h1v1h-1zM17 17h1v1h-1zM19 17h3v1h-3zM23 17h10v1h-10zM35 17h4v1h-4zM41 17h3v1h-3zM45 17h4v1h-4zM50 17h1v1h-1zM52 17h3v1h-3zM56 17h1v1h-1zM59 17h4v1h-4zM64 17h12v1h-12zM77 17h1v1h-1zM0 18h2v1h-2zM3 18h4v1h-4zM9 18h2v1h-2zM12 18h1v1h-1zM15 18h3v1h-3zM19 18h5v1h-5zM26 18h12v1h-12zM40 18h2v1h-2zM43 18h1v1h-1zM45 18h9v1h-9zM55 18h2v1h-2zM60 18h2v1h-2zM63 18h7v1h-7zM71 18h5v1h-5zM78 18h2v1h-2zM0 19h80v1h-80z"
      ]
    ]
  }
};

export const servicesTopWave: ResponsiveArt = {
  "desktop": {
    "viewBox": "0 0 120 7",
    "layers": [
      [
        "#FFFFFF",
        "M0 0h120v1h-120zM2 1h5v1h-5zM15 1h5v1h-5zM24 1h3v1h-3zM30 1h3v1h-3zM39 1h4v1h-4zM46 1h1v1h-1zM49 1h2v1h-2zM54 1h2v1h-2zM59 1h3v1h-3zM64 1h2v1h-2zM67 1h7v1h-7zM78 1h5v1h-5zM87 1h1v1h-1zM90 1h2v1h-2zM97 1h2v1h-2zM102 1h4v1h-4zM107 1h1v1h-1zM109 1h1v1h-1zM112 1h2v1h-2zM115 1h3v1h-3zM7 2h1v1h-1zM21 2h3v1h-3zM26 2h1v1h-1zM38 2h1v1h-1zM41 2h2v1h-2zM54 2h2v1h-2zM59 2h1v1h-1zM73 2h4v1h-4zM81 2h2v1h-2zM84 2h1v1h-1zM86 2h4v1h-4zM92 2h2v1h-2zM95 2h1v1h-1zM103 2h1v1h-1zM109 2h1v1h-1zM116 2h1v1h-1zM21 3h1v1h-1zM36 3h2v1h-2zM59 3h1v1h-1zM94 3h1v1h-1zM100 3h2v1h-2zM103 3h1v1h-1zM108 3h3v1h-3zM117 3h1v1h-1zM114 4h3v1h-3z"
      ]
    ]
  },
  "mobile": {
    "viewBox": "0 0 80 9",
    "layers": [
      [
        "#FFFFFF",
        "M0 0h80v1h-80zM2 1h2v1h-2zM5 1h2v1h-2zM10 1h2v1h-2zM15 1h4v1h-4zM22 1h1v1h-1zM27 1h7v1h-7zM35 1h15v1h-15zM51 1h2v1h-2zM60 1h1v1h-1zM63 1h6v1h-6zM71 1h2v1h-2zM74 1h2v1h-2zM77 1h1v1h-1zM79 1h1v1h-1zM0 2h1v1h-1zM2 2h3v1h-3zM9 2h2v1h-2zM14 2h9v1h-9zM24 2h1v1h-1zM29 2h2v1h-2zM37 2h2v1h-2zM41 2h3v1h-3zM49 2h1v1h-1zM54 2h1v1h-1zM58 2h7v1h-7zM71 2h5v1h-5zM77 2h2v1h-2zM0 3h1v1h-1zM16 3h2v1h-2zM21 3h1v1h-1zM23 3h3v1h-3zM36 3h1v1h-1zM41 3h1v1h-1zM47 3h1v1h-1zM49 3h3v1h-3zM55 3h1v1h-1zM57 3h2v1h-2zM63 3h1v1h-1zM73 3h2v1h-2zM78 3h2v1h-2zM4 4h1v1h-1zM13 4h1v1h-1zM16 4h3v1h-3zM22 4h1v1h-1zM41 4h1v1h-1zM51 4h2v1h-2zM60 4h1v1h-1zM62 4h1v1h-1zM77 4h1v1h-1zM0 5h1v1h-1zM13 5h2v1h-2zM20 5h4v1h-4zM28 5h2v1h-2zM37 5h2v1h-2zM60 5h1v1h-1zM13 6h1v1h-1zM73 6h2v1h-2zM23 7h1v1h-1z"
      ]
    ]
  }
};

export const servicesBottomWave: ResponsiveArt = {
  "desktop": {
    "viewBox": "0 0 120 7",
    "layers": [
      [
        "#F3F6FA",
        "M78 1h1v1h-1zM80 1h1v1h-1zM98 1h1v1h-1zM99 2h1v1h-1zM10 3h2v1h-2zM17 3h2v1h-2zM28 3h2v1h-2zM47 3h2v1h-2zM56 3h3v1h-3zM60 3h1v1h-1zM70 3h3v1h-3zM80 3h2v1h-2zM99 3h3v1h-3zM119 3h1v1h-1zM3 4h3v1h-3zM8 4h1v1h-1zM12 4h2v1h-2zM23 4h2v1h-2zM27 4h2v1h-2zM38 4h2v1h-2zM44 4h3v1h-3zM57 4h2v1h-2zM60 4h1v1h-1zM62 4h2v1h-2zM65 4h1v1h-1zM73 4h1v1h-1zM77 4h1v1h-1zM80 4h4v1h-4zM86 4h3v1h-3zM90 4h1v1h-1zM98 4h6v1h-6zM111 4h1v1h-1zM115 4h2v1h-2zM6 5h2v1h-2zM12 5h1v1h-1zM15 5h3v1h-3zM20 5h2v1h-2zM24 5h2v1h-2zM29 5h5v1h-5zM36 5h3v1h-3zM44 5h1v1h-1zM51 5h1v1h-1zM54 5h2v1h-2zM58 5h1v1h-1zM63 5h1v1h-1zM68 5h3v1h-3zM73 5h1v1h-1zM77 5h4v1h-4zM85 5h1v1h-1zM87 5h5v1h-5zM93 5h1v1h-1zM97 5h3v1h-3zM101 5h4v1h-4zM111 5h2v1h-2zM115 5h5v1h-5zM0 6h120v1h-120z"
      ]
    ]
  },
  "mobile": {
    "viewBox": "0 0 80 9",
    "layers": [
      [
        "#F3F6FA",
        "M35 1h1v1h-1zM9 2h2v1h-2zM12 2h3v1h-3zM78 2h2v1h-2zM37 3h2v1h-2zM42 3h1v1h-1zM11 4h2v1h-2zM41 4h1v1h-1zM52 4h2v1h-2zM56 4h2v1h-2zM62 4h3v1h-3zM70 4h1v1h-1zM76 4h2v1h-2zM5 5h1v1h-1zM10 5h1v1h-1zM12 5h2v1h-2zM19 5h1v1h-1zM27 5h4v1h-4zM35 5h1v1h-1zM41 5h1v1h-1zM43 5h1v1h-1zM46 5h2v1h-2zM56 5h1v1h-1zM59 5h1v1h-1zM64 5h1v1h-1zM75 5h1v1h-1zM77 5h1v1h-1zM1 6h2v1h-2zM6 6h3v1h-3zM11 6h2v1h-2zM14 6h1v1h-1zM16 6h1v1h-1zM19 6h1v1h-1zM22 6h8v1h-8zM32 6h1v1h-1zM36 6h1v1h-1zM46 6h4v1h-4zM54 6h1v1h-1zM65 6h4v1h-4zM71 6h4v1h-4zM77 6h1v1h-1zM79 6h1v1h-1zM1 7h1v1h-1zM4 7h1v1h-1zM6 7h1v1h-1zM8 7h2v1h-2zM11 7h3v1h-3zM15 7h3v1h-3zM19 7h1v1h-1zM21 7h1v1h-1zM25 7h1v1h-1zM27 7h2v1h-2zM30 7h1v1h-1zM32 7h2v1h-2zM35 7h1v1h-1zM38 7h2v1h-2zM41 7h2v1h-2zM45 7h3v1h-3zM50 7h1v1h-1zM52 7h1v1h-1zM58 7h5v1h-5zM66 7h3v1h-3zM70 7h1v1h-1zM72 7h1v1h-1zM74 7h6v1h-6zM0 8h80v1h-80z"
      ]
    ]
  }
};

export const cardCorner: PixelArtData = {
  "viewBox": "0 0 8 5",
  "layers": [
    [
      "#2F66BF",
      "M7 0h1v1h-1z"
    ],
    [
      "#5A8FDD",
      "M6 0h1v1h-1zM7 1h1v1h-1z"
    ],
    [
      "#8DB8F0",
      "M5 0h1v1h-1zM7 2h1v1h-1z"
    ],
    [
      "#CFE1FA",
      "M3 0h1v1h-1zM6 1h1v1h-1zM7 4h1v1h-1z"
    ]
  ]
};

export const serviceIcons: Record<string, PixelArtData> = {
  "pf": {
    "viewBox": "0 0 16 16",
    "layers": [
      [
        "#0B1B4A",
        "M1 0h2v1h-2zM1 1h2v1h-2zM1 2h2v1h-2zM1 3h2v1h-2zM1 4h2v1h-2zM1 5h2v1h-2zM1 6h2v1h-2zM1 7h2v1h-2zM1 8h2v1h-2zM1 9h2v1h-2zM1 10h2v1h-2zM1 11h2v1h-2zM1 12h2v1h-2zM1 13h2v1h-2zM1 14h2v1h-2zM1 15h2v1h-2z"
      ],
      [
        "#2F66BF",
        "M3 0h11v1h-11zM3 1h11v1h-11zM3 2h2v1h-2zM12 2h2v1h-2zM3 3h6v1h-6zM10 3h4v1h-4zM3 4h2v1h-2zM12 4h2v1h-2zM3 5h6v1h-6zM10 5h4v1h-4zM3 6h2v1h-2zM9 6h5v1h-5zM3 7h3v1h-3zM7 7h7v1h-7zM3 8h4v1h-4zM8 8h6v1h-6zM3 9h5v1h-5zM9 9h5v1h-5zM3 10h6v1h-6zM10 10h4v1h-4zM3 11h11v1h-11zM3 12h11v1h-11zM3 13h2v1h-2zM12 13h2v1h-2zM3 14h11v1h-11zM3 15h11v1h-11z"
      ],
      [
        "#8DB8F0",
        "M14 1h1v1h-1zM14 2h1v1h-1zM14 3h1v1h-1zM14 4h1v1h-1zM14 5h1v1h-1zM14 6h1v1h-1zM14 7h1v1h-1zM14 8h1v1h-1zM14 9h1v1h-1zM14 10h1v1h-1zM14 11h1v1h-1zM14 12h1v1h-1zM5 13h7v1h-7zM14 13h1v1h-1zM14 14h1v1h-1z"
      ],
      [
        "#FFFFFF",
        "M5 2h7v1h-7zM9 3h1v1h-1zM5 4h7v1h-7zM9 5h1v1h-1zM5 6h4v1h-4zM6 7h1v1h-1zM7 8h1v1h-1zM8 9h1v1h-1zM9 10h1v1h-1z"
      ]
    ]
  },
  "payroll": {
    "viewBox": "0 0 16 16",
    "layers": [
      [
        "#0B1B4A",
        "M4 11h8v1h-8zM4 12h8v1h-8z"
      ],
      [
        "#2F66BF",
        "M2 0h12v1h-12zM2 1h2v1h-2zM8 1h6v1h-6zM2 2h12v1h-12zM10 5h2v1h-2zM10 7h2v1h-2zM10 9h2v1h-2z"
      ],
      [
        "#5A8FDD",
        "M4 5h4v1h-4zM4 7h5v1h-5zM4 9h3v1h-3z"
      ],
      [
        "#CFE1FA",
        "M2 3h12v1h-12zM2 4h12v1h-12zM2 5h2v1h-2zM8 5h2v1h-2zM12 5h2v1h-2zM2 6h12v1h-12zM2 7h2v1h-2zM9 7h1v1h-1zM12 7h2v1h-2zM2 8h12v1h-12zM2 9h2v1h-2zM7 9h3v1h-3zM12 9h2v1h-2zM2 10h12v1h-12zM2 11h2v1h-2zM12 11h2v1h-2zM2 12h2v1h-2zM12 12h2v1h-2zM2 13h12v1h-12zM2 14h2v1h-2zM5 14h2v1h-2zM9 14h2v1h-2zM12 14h2v1h-2z"
      ],
      [
        "#FFFFFF",
        "M4 1h4v1h-4z"
      ]
    ]
  },
  "labour": {
    "viewBox": "0 0 16 16",
    "layers": [
      [
        "#0B1B4A",
        "M7 2h2v1h-2zM7 4h2v1h-2zM7 5h2v1h-2zM7 6h2v1h-2zM7 7h2v1h-2zM7 8h2v1h-2zM7 9h2v1h-2zM7 10h2v1h-2zM7 11h2v1h-2zM7 12h2v1h-2zM7 13h2v1h-2z"
      ],
      [
        "#2F66BF",
        "M1 3h14v1h-14zM4 14h8v1h-8zM4 15h8v1h-8z"
      ],
      [
        "#5A8FDD",
        "M7 0h2v1h-2zM7 1h2v1h-2zM0 8h7v1h-7zM9 8h7v1h-7zM1 9h5v1h-5zM10 9h5v1h-5z"
      ],
      [
        "#8DB8F0",
        "M3 4h1v1h-1zM12 4h1v1h-1zM2 5h1v1h-1zM4 5h1v1h-1zM11 5h1v1h-1zM13 5h1v1h-1zM1 6h1v1h-1zM5 6h1v1h-1zM10 6h1v1h-1zM14 6h1v1h-1zM1 7h1v1h-1zM5 7h1v1h-1zM10 7h1v1h-1zM14 7h1v1h-1z"
      ]
    ]
  },
  "factory": {
    "viewBox": "0 0 16 16",
    "layers": [
      [
        "#0B1B4A",
        "M0 3h2v1h-2zM0 4h2v1h-2zM0 5h2v1h-2zM0 6h2v1h-2zM0 7h2v1h-2zM9 7h7v1h-7zM0 8h2v1h-2zM13 12h2v1h-2zM13 13h2v1h-2zM13 14h2v1h-2zM13 15h2v1h-2z"
      ],
      [
        "#2F66BF",
        "M3 7h1v1h-1zM6 7h1v1h-1zM3 8h2v1h-2zM6 8h2v1h-2zM9 8h1v1h-1zM11 8h1v1h-1zM13 8h1v1h-1zM15 8h1v1h-1zM0 9h8v1h-8zM9 9h1v1h-1zM11 9h1v1h-1zM13 9h1v1h-1zM15 9h1v1h-1zM0 10h8v1h-8zM0 11h1v1h-1zM3 11h2v1h-2zM7 11h1v1h-1zM0 12h1v1h-1zM3 12h2v1h-2zM7 12h1v1h-1zM0 13h8v1h-8zM0 14h8v1h-8zM0 15h8v1h-8z"
      ],
      [
        "#8DB8F0",
        "M1 1h2v1h-2zM9 10h7v1h-7zM9 11h7v1h-7zM9 12h1v1h-1zM12 12h1v1h-1zM15 12h1v1h-1zM9 13h1v1h-1zM12 13h1v1h-1zM15 13h1v1h-1zM9 14h4v1h-4zM15 14h1v1h-1zM9 15h4v1h-4zM15 15h1v1h-1z"
      ],
      [
        "#CFE1FA",
        "M3 0h2v1h-2zM10 8h1v1h-1zM12 8h1v1h-1zM14 8h1v1h-1zM10 9h1v1h-1zM12 9h1v1h-1zM14 9h1v1h-1zM1 11h2v1h-2zM5 11h2v1h-2zM1 12h2v1h-2zM5 12h2v1h-2z"
      ],
      [
        "#FFFFFF",
        "M10 12h2v1h-2zM10 13h2v1h-2z"
      ]
    ]
  }
};

export const claimIcons: readonly PixelArtData[] = [
  {
    "viewBox": "0 0 18 7",
    "layers": [
      [
        "#2F66BF",
        "M9 1h8v1h-8zM9 2h8v1h-8zM9 3h8v1h-8zM10 4h7v1h-7zM9 5h8v1h-8zM9 6h8v1h-8z"
      ],
      [
        "#5A8FDD",
        "M0 0h7v1h-7zM0 1h7v1h-7zM0 2h8v1h-8zM0 3h7v1h-7zM0 4h7v1h-7z"
      ],
      [
        "#8C7B62",
        "M8 2h1v1h-1z"
      ]
    ]
  },
  {
    "viewBox": "0 0 18 7",
    "layers": [
      [
        "#0B1B4A",
        "M1 0h2v1h-2zM1 1h2v1h-2zM0 3h4v1h-4zM0 4h4v1h-4zM0 5h4v1h-4zM0 6h4v1h-4z"
      ],
      [
        "#5A8FDD",
        "M10 0h8v1h-8zM10 1h1v1h-1zM16 1h2v1h-2zM10 2h8v1h-8zM10 4h8v1h-8zM10 5h1v1h-1zM16 5h2v1h-2zM10 6h8v1h-8z"
      ],
      [
        "#8C7B62",
        "M9 5h1v1h-1z"
      ],
      [
        "#8DB8F0",
        "M7 1h3v1h-3zM7 2h1v1h-1zM4 3h4v1h-4zM7 4h1v1h-1zM7 5h2v1h-2z"
      ],
      [
        "#CFE1FA",
        "M11 1h5v1h-5zM11 5h5v1h-5z"
      ]
    ]
  },
  {
    "viewBox": "0 0 18 7",
    "layers": [
      [
        "#2F66BF",
        "M0 0h8v1h-8zM10 0h8v1h-8zM0 1h1v1h-1zM7 1h1v1h-1zM10 1h1v1h-1zM17 1h1v1h-1zM0 2h8v1h-8zM10 2h8v1h-8zM0 3h1v1h-1zM5 3h3v1h-3zM10 3h1v1h-1zM14 3h4v1h-4zM0 4h8v1h-8zM10 4h8v1h-8zM0 5h1v1h-1zM6 5h2v1h-2zM10 5h1v1h-1zM16 5h2v1h-2zM0 6h8v1h-8zM10 6h8v1h-8z"
      ],
      [
        "#8C7B62",
        "M13 3h1v1h-1z"
      ],
      [
        "#CFE1FA",
        "M1 1h6v1h-6zM11 1h6v1h-6zM1 3h4v1h-4zM11 3h2v1h-2zM1 5h5v1h-5zM11 5h5v1h-5z"
      ]
    ]
  },
  {
    "viewBox": "0 0 18 7",
    "layers": [
      [
        "#0B1B4A",
        "M1 2h15v1h-15z"
      ],
      [
        "#2F66BF",
        "M2 3h6v1h-6zM9 3h6v1h-6zM2 4h13v1h-13zM2 5h13v1h-13zM2 6h13v1h-13z"
      ],
      [
        "#5A8FDD",
        "M1 1h15v1h-15z"
      ],
      [
        "#8C7B62",
        "M8 3h1v1h-1z"
      ],
      [
        "#8DB8F0",
        "M2 0h13v1h-13z"
      ]
    ]
  },
  {
    "viewBox": "0 0 18 7",
    "layers": [
      [
        "#5A8FDD",
        "M16 0h1v1h-1zM12 1h1v1h-1zM14 1h1v1h-1zM16 1h1v1h-1zM10 2h1v1h-1zM12 2h1v1h-1zM14 2h1v1h-1zM16 2h1v1h-1zM4 3h1v1h-1zM10 3h1v1h-1zM12 3h1v1h-1zM14 3h1v1h-1zM16 3h1v1h-1zM0 4h1v1h-1zM2 4h1v1h-1zM4 4h1v1h-1zM10 4h1v1h-1zM12 4h1v1h-1zM14 4h1v1h-1zM16 4h1v1h-1zM0 5h1v1h-1zM2 5h1v1h-1zM4 5h1v1h-1zM10 5h1v1h-1zM12 5h1v1h-1zM14 5h1v1h-1zM16 5h1v1h-1zM0 6h1v1h-1zM2 6h1v1h-1zM4 6h1v1h-1zM10 6h1v1h-1zM12 6h1v1h-1zM14 6h1v1h-1zM16 6h1v1h-1z"
      ],
      [
        "#8C7B62",
        "M7 6h1v1h-1z"
      ]
    ]
  }
];

export const founderOverlay: ResponsiveArt = {
  "desktop": {
    "viewBox": "0 0 11 11",
    "layers": [
      [
        "#FFFFFF",
        "M8 2h1v1h-1zM10 2h1v1h-1zM10 4h1v1h-1zM5 5h1v1h-1zM9 5h2v1h-2zM6 6h3v1h-3zM10 6h1v1h-1zM7 7h1v1h-1zM9 7h2v1h-2zM2 8h1v1h-1zM5 8h6v1h-6zM3 9h2v1h-2zM7 9h4v1h-4zM3 10h1v1h-1zM6 10h5v1h-5z"
      ]
    ]
  },
  "mobile": {
    "viewBox": "0 0 13 13",
    "layers": [
      [
        "#FFFFFF",
        "M10 1h2v1h-2zM11 2h2v1h-2zM8 4h1v1h-1zM12 4h1v1h-1zM7 5h1v1h-1zM11 5h2v1h-2zM9 6h1v1h-1zM12 6h1v1h-1zM4 7h2v1h-2zM10 7h2v1h-2zM6 8h1v1h-1zM9 8h2v1h-2zM12 8h1v1h-1zM5 9h2v1h-2zM9 9h1v1h-1zM11 9h2v1h-2zM8 10h2v1h-2zM11 10h2v1h-2zM6 11h1v1h-1zM10 11h3v1h-3zM4 12h4v1h-4zM9 12h4v1h-4z"
      ]
    ]
  }
};

export const founderSparkle: PixelArtData = {
  "viewBox": "0 0 4 8",
  "layers": [
    [
      "#2F66BF",
      "M0 5h1v1h-1z"
    ],
    [
      "#5A8FDD",
      "M1 2h1v1h-1z"
    ],
    [
      "#8DB8F0",
      "M3 4h1v1h-1z"
    ],
    [
      "#CFE1FA",
      "M2 7h1v1h-1z"
    ]
  ]
};

export const steps: readonly PixelArtData[] = [
  {
    "viewBox": "0 0 12 6",
    "layers": [
      [
        "#2F66BF",
        "M3 0h1v1h-1zM9 0h1v1h-1zM11 0h1v1h-1zM0 1h1v1h-1zM11 1h1v1h-1zM8 3h1v1h-1zM2 4h1v1h-1zM4 4h1v1h-1zM4 5h1v1h-1z"
      ],
      [
        "#5A8FDD",
        "M2 1h1v1h-1zM4 1h1v1h-1zM7 1h1v1h-1zM8 2h1v1h-1zM10 2h1v1h-1zM3 3h1v1h-1zM7 3h1v1h-1zM9 3h1v1h-1zM0 4h1v1h-1zM10 4h2v1h-2zM1 5h2v1h-2zM6 5h1v1h-1z"
      ],
      [
        "#8DB8F0",
        "M8 0h1v1h-1zM4 2h1v1h-1zM7 2h1v1h-1zM11 2h1v1h-1zM7 4h1v1h-1zM9 5h1v1h-1z"
      ],
      [
        "#CFE1FA",
        "M1 0h1v1h-1zM6 0h2v1h-2zM5 2h1v1h-1zM3 5h1v1h-1z"
      ]
    ]
  },
  {
    "viewBox": "0 0 12 6",
    "layers": [
      [
        "#2F66BF",
        "M8 1h1v1h-1zM0 4h1v1h-1zM2 4h3v1h-3zM0 5h3v1h-3zM4 5h2v1h-2z"
      ],
      [
        "#5A8FDD",
        "M9 0h1v1h-1zM10 1h1v1h-1zM0 2h1v1h-1zM2 2h3v1h-3zM0 3h3v1h-3zM4 3h2v1h-2zM8 5h3v1h-3z"
      ],
      [
        "#8DB8F0",
        "M0 0h1v1h-1zM2 0h3v1h-3zM7 0h1v1h-1zM0 1h3v1h-3zM4 1h2v1h-2zM10 2h2v1h-2zM9 3h1v1h-1zM8 4h1v1h-1zM10 4h1v1h-1zM7 5h1v1h-1z"
      ],
      [
        "#CFE1FA",
        "M1 0h1v1h-1zM5 0h1v1h-1zM3 1h1v1h-1zM1 2h1v1h-1zM5 2h1v1h-1zM3 3h1v1h-1zM1 4h1v1h-1zM5 4h1v1h-1zM3 5h1v1h-1z"
      ]
    ]
  },
  {
    "viewBox": "0 0 12 6",
    "layers": [
      [
        "#2F66BF",
        "M0 4h1v1h-1zM2 4h3v1h-3zM6 4h3v1h-3zM10 4h2v1h-2zM0 5h3v1h-3zM4 5h3v1h-3zM8 5h3v1h-3z"
      ],
      [
        "#5A8FDD",
        "M0 2h1v1h-1zM2 2h3v1h-3zM6 2h3v1h-3zM10 2h2v1h-2zM0 3h3v1h-3zM4 3h3v1h-3zM8 3h3v1h-3z"
      ],
      [
        "#8DB8F0",
        "M0 0h1v1h-1zM2 0h3v1h-3zM6 0h3v1h-3zM10 0h2v1h-2zM0 1h3v1h-3zM4 1h3v1h-3zM8 1h3v1h-3z"
      ],
      [
        "#CFE1FA",
        "M1 0h1v1h-1zM5 0h1v1h-1zM9 0h1v1h-1zM3 1h1v1h-1zM7 1h1v1h-1zM11 1h1v1h-1zM1 2h1v1h-1zM5 2h1v1h-1zM9 2h1v1h-1zM3 3h1v1h-1zM7 3h1v1h-1zM11 3h1v1h-1zM1 4h1v1h-1zM5 4h1v1h-1zM9 4h1v1h-1zM3 5h1v1h-1zM7 5h1v1h-1zM11 5h1v1h-1z"
      ]
    ]
  }
];

export const contactTopWave: ResponsiveArt = {
  "desktop": {
    "viewBox": "0 0 120 7",
    "layers": [
      [
        "#FFFFFF",
        "M0 0h120v1h-120zM2 1h6v1h-6zM9 1h1v1h-1zM13 1h5v1h-5zM23 1h1v1h-1zM25 1h3v1h-3zM30 1h1v1h-1zM35 1h1v1h-1zM37 1h2v1h-2zM40 1h2v1h-2zM45 1h3v1h-3zM49 1h3v1h-3zM55 1h1v1h-1zM57 1h1v1h-1zM59 1h1v1h-1zM61 1h1v1h-1zM63 1h3v1h-3zM70 1h2v1h-2zM74 1h1v1h-1zM77 1h1v1h-1zM79 1h1v1h-1zM85 1h3v1h-3zM92 1h2v1h-2zM95 1h5v1h-5zM103 1h2v1h-2zM109 1h7v1h-7zM117 1h3v1h-3zM2 2h3v1h-3zM8 2h2v1h-2zM17 2h2v1h-2zM23 2h5v1h-5zM38 2h1v1h-1zM45 2h1v1h-1zM47 2h1v1h-1zM52 2h1v1h-1zM54 2h11v1h-11zM66 2h2v1h-2zM70 2h3v1h-3zM79 2h1v1h-1zM82 2h2v1h-2zM85 2h1v1h-1zM88 2h7v1h-7zM101 2h1v1h-1zM104 2h1v1h-1zM106 2h2v1h-2zM114 2h1v1h-1zM8 3h1v1h-1zM10 3h2v1h-2zM14 3h2v1h-2zM19 3h2v1h-2zM31 3h5v1h-5zM38 3h2v1h-2zM66 3h2v1h-2zM80 3h2v1h-2zM84 3h5v1h-5zM90 3h6v1h-6zM99 3h2v1h-2zM103 3h1v1h-1zM108 3h1v1h-1zM112 3h2v1h-2zM15 4h1v1h-1zM56 4h1v1h-1zM65 4h1v1h-1zM70 4h1v1h-1zM81 4h2v1h-2zM56 5h2v1h-2zM108 5h2v1h-2zM112 5h1v1h-1zM115 5h1v1h-1zM107 6h1v1h-1z"
      ]
    ]
  },
  "mobile": {
    "viewBox": "0 0 80 9",
    "layers": [
      [
        "#FFFFFF",
        "M0 0h80v1h-80zM0 1h4v1h-4zM6 1h3v1h-3zM10 1h6v1h-6zM18 1h8v1h-8zM27 1h2v1h-2zM30 1h3v1h-3zM34 1h2v1h-2zM38 1h1v1h-1zM40 1h1v1h-1zM44 1h6v1h-6zM51 1h2v1h-2zM55 1h2v1h-2zM59 1h4v1h-4zM64 1h7v1h-7zM76 1h4v1h-4zM1 2h2v1h-2zM4 2h4v1h-4zM11 2h3v1h-3zM15 2h4v1h-4zM22 2h5v1h-5zM32 2h1v1h-1zM35 2h1v1h-1zM38 2h2v1h-2zM43 2h3v1h-3zM48 2h1v1h-1zM56 2h1v1h-1zM60 2h2v1h-2zM66 2h2v1h-2zM69 2h1v1h-1zM73 2h3v1h-3zM77 2h1v1h-1zM79 2h1v1h-1zM7 3h1v1h-1zM9 3h3v1h-3zM16 3h3v1h-3zM21 3h1v1h-1zM29 3h1v1h-1zM33 3h2v1h-2zM43 3h3v1h-3zM47 3h2v1h-2zM52 3h2v1h-2zM61 3h3v1h-3zM65 3h3v1h-3zM74 3h1v1h-1zM76 3h2v1h-2zM6 4h2v1h-2zM15 4h3v1h-3zM23 4h3v1h-3zM75 4h1v1h-1zM78 4h2v1h-2zM6 5h1v1h-1zM10 5h1v1h-1zM17 5h1v1h-1zM31 5h1v1h-1zM43 5h2v1h-2zM56 5h2v1h-2zM59 5h1v1h-1zM75 5h1v1h-1zM12 6h1v1h-1zM58 6h1v1h-1zM28 7h1v1h-1z"
      ]
    ]
  }
};

export const school: PixelArtData = {
  "viewBox": "0 0 28 15",
  "layers": [
    [
      "#0B1B4A",
      "M5 5h1v1h-1zM4 6h2v1h-2z"
    ],
    [
      "#2F66BF",
      "M4 10h4v1h-4zM9 10h8v1h-8zM24 10h2v1h-2zM5 11h3v1h-3zM9 11h5v1h-5zM15 11h1v1h-1zM26 11h1v1h-1zM6 12h8v1h-8zM26 12h1v1h-1zM9 13h3v1h-3z"
    ],
    [
      "#5A8FDD",
      "M6 6h3v1h-3zM10 6h6v1h-6zM1 7h8v1h-8zM10 7h3v1h-3zM14 7h2v1h-2zM17 7h3v1h-3zM21 7h2v1h-2zM1 8h8v1h-8zM10 8h9v1h-9zM22 8h2v1h-2zM2 9h7v1h-7zM10 9h2v1h-2zM13 9h2v1h-2zM16 9h2v1h-2zM23 9h2v1h-2z"
    ],
    [
      "#8DB8F0",
      "M9 1h3v1h-3zM6 2h8v1h-8zM26 2h1v1h-1zM5 3h3v1h-3zM9 3h5v1h-5zM15 3h1v1h-1zM25 3h2v1h-2zM4 4h4v1h-4zM9 4h8v1h-8zM24 4h2v1h-2zM2 5h2v1h-2zM6 5h3v1h-3zM10 5h2v1h-2zM13 5h2v1h-2zM16 5h2v1h-2zM23 5h2v1h-2zM1 6h3v1h-3zM16 6h3v1h-3zM22 6h2v1h-2z"
    ],
    [
      "#CFE1FA",
      "M8 3h1v1h-1zM14 3h1v1h-1zM8 4h1v1h-1zM9 5h1v1h-1zM12 5h1v1h-1zM15 5h1v1h-1zM9 6h1v1h-1zM9 7h1v1h-1zM13 7h1v1h-1zM16 7h1v1h-1zM9 8h1v1h-1zM9 9h1v1h-1zM12 9h1v1h-1zM15 9h1v1h-1zM8 10h1v1h-1zM8 11h1v1h-1zM14 11h1v1h-1z"
    ],
    [
      "#FFFFFF",
      "M9 0h3v1h-3zM6 1h3v1h-3zM12 1h2v1h-2zM27 1h1v1h-1zM5 2h1v1h-1zM14 2h2v1h-2zM24 2h2v1h-2zM27 2h1v1h-1zM4 3h1v1h-1zM16 3h1v1h-1zM27 3h1v1h-1zM2 4h2v1h-2zM17 4h1v1h-1zM23 4h1v1h-1zM26 4h1v1h-1zM1 5h1v1h-1zM4 5h1v1h-1zM18 5h1v1h-1zM22 5h1v1h-1zM25 5h1v1h-1zM0 6h1v1h-1zM19 6h1v1h-1zM21 6h1v1h-1zM24 6h1v1h-1zM0 7h1v1h-1zM20 7h1v1h-1zM23 7h1v1h-1zM0 8h1v1h-1zM19 8h1v1h-1zM21 8h1v1h-1zM24 8h1v1h-1zM1 9h1v1h-1zM18 9h1v1h-1zM22 9h1v1h-1zM25 9h1v1h-1zM2 10h2v1h-2zM17 10h1v1h-1zM23 10h1v1h-1zM26 10h1v1h-1zM4 11h1v1h-1zM16 11h1v1h-1zM24 11h1v1h-1zM27 11h1v1h-1zM5 12h1v1h-1zM14 12h2v1h-2zM24 12h2v1h-2zM27 12h1v1h-1zM6 13h3v1h-3zM12 13h2v1h-2zM27 13h1v1h-1zM9 14h3v1h-3z"
    ]
  ]
};

export const smallFish: PixelArtData = {
  "viewBox": "0 0 10 6",
  "layers": [
    [
      "#0B1B4A",
      "M1 2h1v1h-1z"
    ],
    [
      "#2F66BF",
      "M2 5h4v1h-4z"
    ],
    [
      "#5A8FDD",
      "M0 3h9v1h-9zM1 4h6v1h-6zM8 4h2v1h-2z"
    ],
    [
      "#8DB8F0",
      "M2 0h4v1h-4zM1 1h6v1h-6zM8 1h2v1h-2zM0 2h1v1h-1zM2 2h7v1h-7z"
    ]
  ]
};

/** Fish pixels: [x, y, fill, keyframe index 0-8, animation delay in seconds]. */
export type FishPixel = readonly [x: number, y: number, fill: string, k: number, delay: number];
export const fishPixels: readonly FishPixel[] = [
  [27,1,"#FFFFFF",6,0.05],
  [27,2,"#FFFFFF",6,0.03],
  [27,3,"#FFFFFF",8,0.04],
  [27,11,"#FFFFFF",2,0.01],
  [27,12,"#FFFFFF",0,0.08],
  [27,13,"#FFFFFF",1,0.02],
  [26,2,"#8DB8F0",6,0.05],
  [26,3,"#8DB8F0",8,0.08],
  [26,4,"#FFFFFF",8,0.08],
  [26,10,"#FFFFFF",2,0.11],
  [26,11,"#2F66BF",0,0.09],
  [26,12,"#2F66BF",2,0.07],
  [25,2,"#FFFFFF",6,0.13],
  [25,3,"#8DB8F0",6,0.08],
  [25,4,"#8DB8F0",8,0.07],
  [25,5,"#FFFFFF",3,0.14],
  [25,9,"#FFFFFF",4,0.11],
  [25,10,"#2F66BF",2,0.15],
  [25,12,"#FFFFFF",1,0.13],
  [24,2,"#FFFFFF",7,0.14],
  [24,4,"#8DB8F0",8,0.15],
  [24,5,"#8DB8F0",3,0.18],
  [24,6,"#FFFFFF",3,0.11],
  [24,8,"#FFFFFF",4,0.13],
  [24,9,"#5A8FDD",5,0.14],
  [24,10,"#2F66BF",2,0.18],
  [24,11,"#FFFFFF",1,0.15],
  [24,12,"#FFFFFF",1,0.16],
  [23,4,"#FFFFFF",8,0.19],
  [23,5,"#8DB8F0",5,0.16],
  [23,6,"#8DB8F0",4,0.2],
  [23,7,"#FFFFFF",3,0.22],
  [23,8,"#5A8FDD",5,0.2],
  [23,9,"#5A8FDD",3,0.2],
  [23,10,"#FFFFFF",1,0.23],
  [22,5,"#FFFFFF",5,0.23],
  [22,6,"#8DB8F0",5,0.23],
  [22,7,"#5A8FDD",5,0.25],
  [22,8,"#5A8FDD",5,0.2],
  [22,9,"#FFFFFF",3,0.18],
  [21,6,"#FFFFFF",5,0.3],
  [21,7,"#5A8FDD",3,0.24],
  [21,8,"#FFFFFF",3,0.25],
  [20,7,"#FFFFFF",3,0.25],
  [19,6,"#FFFFFF",4,0.35],
  [19,7,"#5A8FDD",3,0.29],
  [19,8,"#FFFFFF",5,0.35],
  [18,5,"#FFFFFF",4,0.38],
  [18,6,"#8DB8F0",4,0.37],
  [18,7,"#5A8FDD",4,0.36],
  [18,8,"#5A8FDD",3,0.34],
  [18,9,"#FFFFFF",3,0.33],
  [17,4,"#FFFFFF",8,0.35],
  [17,5,"#8DB8F0",3,0.44],
  [17,6,"#8DB8F0",4,0.41],
  [17,7,"#5A8FDD",3,0.41],
  [17,8,"#5A8FDD",4,0.38],
  [17,9,"#5A8FDD",3,0.43],
  [17,10,"#FFFFFF",1,0.39],
  [16,3,"#FFFFFF",8,0.42],
  [16,4,"#8DB8F0",8,0.45],
  [16,5,"#8DB8F0",3,0.44],
  [16,6,"#8DB8F0",5,0.41],
  [16,7,"#CFE1FA",5,0.45],
  [16,8,"#5A8FDD",3,0.47],
  [16,9,"#5A8FDD",4,0.48],
  [16,10,"#2F66BF",2,0.41],
  [16,11,"#FFFFFF",1,0.39],
  [15,2,"#FFFFFF",7,0.51],
  [15,3,"#8DB8F0",7,0.42],
  [15,4,"#8DB8F0",8,0.48],
  [15,5,"#CFE1FA",3,0.43],
  [15,6,"#5A8FDD",5,0.45],
  [15,7,"#5A8FDD",4,0.48],
  [15,8,"#5A8FDD",4,0.48],
  [15,9,"#CFE1FA",4,0.49],
  [15,10,"#2F66BF",0,0.48],
  [15,11,"#2F66BF",2,0.42],
  [15,12,"#FFFFFF",1,0.44],
  [14,2,"#FFFFFF",7,0.48],
  [14,3,"#CFE1FA",8,0.49],
  [14,4,"#8DB8F0",7,0.47],
  [14,5,"#8DB8F0",4,0.53],
  [14,6,"#5A8FDD",4,0.48],
  [14,7,"#5A8FDD",4,0.47],
  [14,8,"#5A8FDD",3,0.54],
  [14,9,"#5A8FDD",5,0.52],
  [14,10,"#2F66BF",1,0.5],
  [14,11,"#CFE1FA",2,0.53],
  [14,12,"#FFFFFF",0,0.49],
  [13,1,"#FFFFFF",8,0.53],
  [13,2,"#8DB8F0",8,0.5],
  [13,3,"#8DB8F0",8,0.52],
  [13,4,"#8DB8F0",7,0.55],
  [13,5,"#8DB8F0",3,0.53],
  [13,6,"#5A8FDD",3,0.5],
  [13,7,"#CFE1FA",5,0.55],
  [13,8,"#5A8FDD",5,0.53],
  [13,9,"#5A8FDD",3,0.56],
  [13,10,"#2F66BF",0,0.54],
  [13,11,"#2F66BF",0,0.52],
  [13,12,"#2F66BF",2,0.51],
  [13,13,"#FFFFFF",1,0.52],
  [12,1,"#FFFFFF",8,0.54],
  [12,2,"#8DB8F0",8,0.56],
  [12,3,"#8DB8F0",6,0.57],
  [12,4,"#8DB8F0",8,0.6],
  [12,5,"#CFE1FA",4,0.57],
  [12,6,"#5A8FDD",5,0.57],
  [12,7,"#5A8FDD",4,0.58],
  [12,8,"#5A8FDD",3,0.61],
  [12,9,"#CFE1FA",3,0.55],
  [12,10,"#2F66BF",1,0.61],
  [12,11,"#2F66BF",2,0.62],
  [12,12,"#2F66BF",1,0.58],
  [12,13,"#FFFFFF",2,0.55],
  [11,0,"#FFFFFF",8,0.6],
  [11,1,"#8DB8F0",8,0.63],
  [11,2,"#8DB8F0",7,0.61],
  [11,3,"#8DB8F0",6,0.64],
  [11,4,"#8DB8F0",8,0.65],
  [11,5,"#8DB8F0",3,0.64],
  [11,6,"#5A8FDD",3,0.57],
  [11,7,"#5A8FDD",5,0.61],
  [11,8,"#5A8FDD",3,0.64],
  [11,9,"#5A8FDD",4,0.61],
  [11,10,"#2F66BF",0,0.61],
  [11,11,"#2F66BF",0,0.58],
  [11,12,"#2F66BF",1,0.58],
  [11,13,"#2F66BF",0,0.61],
  [11,14,"#FFFFFF",1,0.57],
  [10,0,"#FFFFFF",8,0.61],
  [10,1,"#8DB8F0",6,0.62],
  [10,2,"#8DB8F0",8,0.64],
  [10,3,"#8DB8F0",6,0.63],
  [10,4,"#8DB8F0",6,0.61],
  [10,5,"#8DB8F0",3,0.61],
  [10,6,"#5A8FDD",4,0.68],
  [10,7,"#5A8FDD",3,0.67],
  [10,8,"#5A8FDD",3,0.64],
  [10,9,"#5A8FDD",5,0.68],
  [10,10,"#2F66BF",0,0.67],
  [10,11,"#2F66BF",0,0.62],
  [10,12,"#2F66BF",2,0.64],
  [10,13,"#2F66BF",0,0.64],
  [10,14,"#FFFFFF",0,0.68],
  [9,0,"#FFFFFF",6,0.64],
  [9,1,"#8DB8F0",6,0.64],
  [9,2,"#8DB8F0",6,0.71],
  [9,3,"#8DB8F0",6,0.68],
  [9,4,"#8DB8F0",7,0.66],
  [9,5,"#CFE1FA",4,0.64],
  [9,6,"#CFE1FA",4,0.69],
  [9,7,"#CFE1FA",5,0.66],
  [9,8,"#CFE1FA",4,0.65],
  [9,9,"#CFE1FA",4,0.67],
  [9,10,"#2F66BF",0,0.68],
  [9,11,"#2F66BF",2,0.7],
  [9,12,"#2F66BF",0,0.68],
  [9,13,"#2F66BF",0,0.67],
  [9,14,"#FFFFFF",2,0.69],
  [8,1,"#FFFFFF",8,0.7],
  [8,2,"#8DB8F0",6,0.72],
  [8,3,"#CFE1FA",7,0.67],
  [8,4,"#CFE1FA",8,0.71],
  [8,5,"#8DB8F0",5,0.7],
  [8,6,"#5A8FDD",5,0.71],
  [8,7,"#5A8FDD",3,0.69],
  [8,8,"#5A8FDD",5,0.69],
  [8,9,"#5A8FDD",5,0.67],
  [8,10,"#CFE1FA",1,0.69],
  [8,11,"#CFE1FA",0,0.75],
  [8,12,"#2F66BF",1,0.7],
  [8,13,"#FFFFFF",2,0.74],
  [7,1,"#FFFFFF",7,0.71],
  [7,2,"#8DB8F0",8,0.71],
  [7,3,"#8DB8F0",8,0.76],
  [7,4,"#8DB8F0",8,0.78],
  [7,5,"#8DB8F0",5,0.71],
  [7,6,"#5A8FDD",4,0.75],
  [7,7,"#5A8FDD",3,0.78],
  [7,8,"#5A8FDD",5,0.7],
  [7,9,"#5A8FDD",3,0.72],
  [7,10,"#2F66BF",1,0.71],
  [7,11,"#2F66BF",0,0.75],
  [7,12,"#2F66BF",2,0.78],
  [7,13,"#FFFFFF",0,0.78],
  [6,1,"#FFFFFF",7,0.81],
  [6,2,"#8DB8F0",6,0.74],
  [6,3,"#8DB8F0",6,0.8],
  [6,4,"#8DB8F0",8,0.82],
  [6,5,"#8DB8F0",5,0.77],
  [6,6,"#5A8FDD",3,0.74],
  [6,7,"#5A8FDD",5,0.78],
  [6,8,"#5A8FDD",5,0.76],
  [6,9,"#5A8FDD",5,0.81],
  [6,10,"#2F66BF",2,0.74],
  [6,11,"#2F66BF",1,0.82],
  [6,12,"#2F66BF",0,0.81],
  [6,13,"#FFFFFF",0,0.83],
  [5,2,"#FFFFFF",8,0.8],
  [5,3,"#8DB8F0",8,0.84],
  [5,4,"#8DB8F0",7,0.8],
  [5,5,"#0B1B4A",5,0.81],
  [5,6,"#0B1B4A",4,0.82],
  [5,7,"#5A8FDD",3,0.81],
  [5,8,"#5A8FDD",3,0.86],
  [5,9,"#5A8FDD",4,0.85],
  [5,10,"#2F66BF",0,0.81],
  [5,11,"#2F66BF",2,0.84],
  [5,12,"#FFFFFF",2,0.86],
  [4,3,"#FFFFFF",8,0.85],
  [4,4,"#8DB8F0",8,0.85],
  [4,5,"#FFFFFF",3,0.82],
  [4,6,"#0B1B4A",4,0.88],
  [4,7,"#5A8FDD",5,0.86],
  [4,8,"#5A8FDD",4,0.86],
  [4,9,"#5A8FDD",3,0.82],
  [4,10,"#2F66BF",0,0.82],
  [4,11,"#FFFFFF",2,0.84],
  [3,4,"#FFFFFF",6,0.92],
  [3,5,"#8DB8F0",5,0.93],
  [3,6,"#8DB8F0",4,0.9],
  [3,7,"#5A8FDD",4,0.9],
  [3,8,"#5A8FDD",5,0.9],
  [3,9,"#5A8FDD",4,0.92],
  [3,10,"#FFFFFF",1,0.85],
  [2,4,"#FFFFFF",7,0.95],
  [2,5,"#8DB8F0",3,0.9],
  [2,6,"#8DB8F0",4,0.9],
  [2,7,"#5A8FDD",4,0.95],
  [2,8,"#5A8FDD",3,0.92],
  [2,9,"#5A8FDD",5,0.92],
  [2,10,"#FFFFFF",2,0.9],
  [1,5,"#FFFFFF",5,0.99],
  [1,6,"#8DB8F0",5,0.96],
  [1,7,"#5A8FDD",4,1],
  [1,8,"#5A8FDD",3,0.99],
  [1,9,"#FFFFFF",4,0.99],
  [0,6,"#FFFFFF",3,0.99],
  [0,7,"#FFFFFF",3,1.03],
  [0,8,"#FFFFFF",5,1.01]
];

/** Eye pixels that blink occasionally. */
export const fishBlink: readonly PixelLayer[] = [["#8DB8F0","M4 5h2v1h-2z"],["#5A8FDD","M4 6h2v1h-2z"]];
