export interface CrewMember {
  id: string;
  name: string;
  epithet: string;
  role: string;
  bounty: string;
  image: string;
  devilFruit?: string;
  fruitType?: "Logia" | "Paramecia" | "Zoan";
}

export const captain: CrewMember = {
  id: "luffy",
  name: "MONKEY D. LUFFY",
  epithet: "Straw Hat",
  role: "Captain",
  bounty: "3,000,000,000",
  image: "/images/crew/luffy.jpg",
  devilFruit: "Hito Hito no Mi, Model: Nika",
  fruitType: "Paramecia",
};

export const crew: CrewMember[] = [
  {
    id: "zoro",
    name: "RORONOA ZORO",
    epithet: "Pirate Hunter",
    role: "Swordsman / First Mate",
    bounty: "1,111,000,000",
    image: "/images/crew/zoro.webp",
  },
  {
    id: "nami",
    name: "NAMI",
    epithet: "Cat Burglar",
    role: "Navigator",
    bounty: "366,000,000",
    image: "/images/crew/nami.jpg",
  },
  {
    id: "usopp",
    name: "USOPP",
    epithet: "God Usopp / Sogeking",
    role: "Sniper",
    bounty: "500,000,000",
    image: "/images/crew/usopp.jpg",
  },
  {
    id: "sanji",
    name: "VINSMOKE SANJI",
    epithet: "Black Leg",
    role: "Cook",
    bounty: "1,032,000,000",
    image: "/images/crew/sanji.webp",
  },
  {
    id: "chopper",
    name: "TONY TONY CHOPPER",
    epithet: "Cotton Candy Lover",
    role: "Doctor",
    bounty: "1,000",
    image: "/images/crew/chopper.jpg",
    devilFruit: "Hito Hito no Mi",
    fruitType: "Zoan",
  },
  {
    id: "robin",
    name: "NICO ROBIN",
    epithet: "Devil Child",
    role: "Archaeologist",
    bounty: "930,000,000",
    image: "/images/crew/robin.jpg",
    devilFruit: "Hana Hana no Mi",
    fruitType: "Paramecia",
  },
  {
    id: "franky",
    name: "FRANKY",
    epithet: "Iron Man / Cyborg",
    role: "Shipwright",
    bounty: "394,000,000",
    image: "/images/crew/franky.jpg",
  },
  {
    id: "brook",
    name: "BROOK",
    epithet: "Soul King",
    role: "Musician",
    bounty: "383,000,000",
    image: "/images/crew/brook.jpg",
    devilFruit: "Yomi Yomi no Mi",
    fruitType: "Paramecia",
  },
  {
    id: "jinbe",
    name: "JINBE",
    epithet: "Knight of the Sea",
    role: "Helmsman",
    bounty: "1,100,000,000",
    image: "/images/crew/jinbe.jpg",
  },
];

export const allMembers: CrewMember[] = [captain, ...crew];

export const devilFruitUsers = allMembers.filter((m) => m.devilFruit);

export interface ShipStat {
  label: string;
  value: string;
}

export const shipStats: ShipStat[] = [
  { label: "Class", value: "Brigantine" },
  { label: "Shipwright", value: "Franky" },
  { label: "Wood", value: "Adam Wood (Treasure Tree)" },
  { label: "Jolly Roger", value: "Straw Hat Pirates" },
  { label: "Figurehead", value: "Lion — Soldier Dock System" },
  { label: "Power Source", value: "Cola (Coup de Burst)" },
];

export interface GrandLineFeature {
  id: string;
  title: string;
  subtitle: string;
  body: string;
  branches: string[];
}

export const grandLineFeatures: GrandLineFeature[] = [
  {
    id: "haki",
    title: "HAKI",
    subtitle: "The Will Made Manifest",
    body: "A latent power dwelling in every living soul. Few awaken it; fewer master all three forms. The strongest impose their will upon the world itself.",
    branches: [
      "Conqueror's — Haoshoku, the king's overwhelming spirit",
      "Armament — Busoshoku, the unseen armor",
      "Observation — Kenbunshoku, the sight beyond sight",
    ],
  },
  {
    id: "devil-fruits",
    title: "DEVIL FRUITS",
    subtitle: "Power at the Price of the Sea",
    body: "Cursed fruits of the sea that grant inhuman abilities — at the cost of the ocean's favor. Eat one, and the waters forever claim your strength.",
    branches: [
      "Logia — become and command the elements",
      "Paramecia — alter the body or the world around it",
      "Zoan — transform into beast and ancient forms",
    ],
  },
  {
    id: "will-of-d",
    title: "THE WILL OF D.",
    subtitle: "The Storm That Is Coming",
    body: "A hidden initial carried by scattered souls across history. Those who bear it laugh in the face of death and bend the tides of an age the World Government fears.",
    branches: [
      "Carriers — Luffy, Roger, Teach, Law, Garp",
      "The natural enemy of the World Government",
      "A name erased from history — until now",
    ],
  },
];
