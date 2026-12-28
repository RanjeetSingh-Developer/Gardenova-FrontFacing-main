/**
 * Centralized image catalog (Unsplash CDN).
 * Using `auto=format&fit=crop` for performance & responsive sizing.
 */

const u = (id, w = 1200, extra = "") =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=85${extra}`;

export const IMG = {
  heroBalcony: u("photo-1592419044706-39796d40f98c", 2000, "&h=1200"),
  photoBand: u("photo-1463936575829-25148e1db1b8", 2200, "&h=900"),
  wateringPlants: u("photo-1463936575829-25148e1db1b8", 2200, "&h=900"),
  handsInSoil: u("photo-1599598425947-5202aba6e5f4", 1600, "&h=900"),
  seedlingWater: u("photo-1416879595882-3373a0480b5b", 1200, "&h=900"),
  potsCloseup: u("photo-1485955900006-10f4d324d411", 1000, "&h=1200"),
  womanPlanting: u("photo-1416879595882-3373a0480b5b", 1200),
  vegetableGarden: u("photo-1592419044706-39796d40f98c", 1200),
  smilingGardener: u("photo-1530836369250-ef72a3f5cda8", 1200),
  greenLeaves: u("photo-1502672260266-1c1ef2d93688", 1200),

  beginnerGarden: u("photo-1459411552884-841db9b3cc2a", 800),
  balconyGarden: u("photo-1517255411923-21b1881d11ad", 800),
  passionateGardener: u("photo-1599598425947-5202aba6e5f4", 800),
  plantLover: u("photo-1463320726281-696a485928c7", 800),

  priya: "https://i.pravatar.cc/150?img=47",
  rajan: "https://i.pravatar.cc/150?img=33",
  aisha: "https://i.pravatar.cc/150?img=44",

  trust1: "https://i.pravatar.cc/80?img=12",
  trust2: "https://i.pravatar.cc/80?img=20",
  trust3: "https://i.pravatar.cc/80?img=32",
  trust4: "https://i.pravatar.cc/80?img=48",
  trust5: "https://i.pravatar.cc/80?img=56",

  blog1: u("photo-1490750841088-9d4338bcd1a1", 1000, "&h=700"),
  blog2: u("photo-1558904541-efa843a96f01", 1000, "&h=700"),
  blog3: u("photo-1588686704767-40706e5f9b6c", 1000, "&h=700"),
};
