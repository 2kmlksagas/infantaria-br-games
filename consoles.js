// Cole abaixo o link base do seu bucket no Supabase (sem a barra no final)
// Exemplo: "https://supabase.co"
const SUPABASE_ISOS_URL = "https://oojqdqrhydsipmjbwvfe.supabase.co/storage/v1/object/public/isos/kof10th.zip";

const CONSOLES_DATA = [
  {
    id: "ps1",
    nome: "PlayStation (PS1 / PSX)",
    fabricante: "Sony",
    ano: "1994",
    core: "psx",
    extensoes: ".iso, .bin, .cue, .chd",
    img: "img/ps1.png",
    libretroDir: "Sony - PlayStation",
    jogos: []
  },
  {
    id: "3do",
    nome: "Multijogador Interativo 3DO",
    fabricante: "Outros",
    ano: "1993",
    core: "3do",
    extensoes: ".iso, .bin, .cue, .chd",
    img: "img/3do.png",
    libretroDir: "The 3DO Company - 3DO",
    jogos: []
  },
  {
    id: "megadrive",
    nome: "SEGA Genesis / Mega Drive",
    fabricante: "SEGA",
    ano: "1988",
    core: "segaMD",
    extensoes: ".md, .bin, .gen, .zip",
    img: "img/megadrive.png",
    libretroDir: "Sega - Mega Drive - Genesis",
    jogos: [
      {
        titulo: "Michael Jackson's Moonwalker (World)",
        genero: "Ação / Plataforma",
        arquivo: "Iso/megadrive/moonwalker.md"
      },
      {
        titulo: "Sonic The Hedgehog (USA, Europe)",
        genero: "Plataforma",
        arquivo: "Iso/megadrive/sonic_usa.md"
      }
    ]
  },
  {
    id: "segacd",
    nome: "SEGA CD / Mega-CD",
    fabricante: "SEGA",
    ano: "1991",
    core: "segaCD",
    extensoes: ".iso, .bin, .cue, .chd",
    img: "img/segacd.png",
    libretroDir: "Sega - Mega-CD - Sega CD",
    jogos: []
  },
  {
    id: "mastersystem",
    nome: "SEGA Master System",
    fabricante: "SEGA",
    ano: "1985",
    core: "segaMS",
    extensoes: ".sms, .zip",
    img: "img/mastersystem.png",
    libretroDir: "Sega - Master System - Mark III",
    jogos: []
  },
  {
    id: "gamegear",
    nome: "SEGA Game Gear",
    fabricante: "SEGA",
    ano: "1990",
    core: "segaGG",
    extensoes: ".gg, .zip",
    img: "img/gamegear.png",
    libretroDir: "Sega - Game Gear",
    jogos: []
  },
  {
    id: "saturn",
    nome: "SEGA Saturn",
    fabricante: "SEGA",
    ano: "1994",
    core: "segaSaturn",
    extensoes: ".iso, .bin, .cue, .chd",
    img: "img/saturn.png",
    libretroDir: "Sega - Saturn",
    jogos: []
  },
  {
    id: "sega32x",
    nome: "SEGA 32X",
    fabricante: "SEGA",
    ano: "1994",
    core: "sega32x",
    extensoes: ".32x, .bin, .zip",
    img: "img/sega32x.png",
    libretroDir: "Sega - 32X",
    jogos: []
  },
  {
    id: "nes",
    nome: "Nintendo (NES)",
    fabricante: "Nintendo",
    ano: "1983",
    core: "nes",
    extensoes: ".nes, .zip",
    img: "img/nes.png",
    libretroDir: "Nintendo - Nintendo Entertainment System",
    jogos: []
  },
  {
    id: "n64",
    nome: "Nintendo 64 (N64)",
    fabricante: "Nintendo",
    ano: "1996",
    core: "n64",
    extensoes: ".n64, .z64, .v64, .zip",
    img: "img/n64.png",
    libretroDir: "Nintendo - Nintendo 64",
    jogos: [
      {
        titulo: "Legend of Zelda, The - Ocarina of Time (USA)",
        genero: "Ação / Aventura",
        arquivo: `${SUPABASE_ISOS_URL}/zelda_oot.z64`
      },
      {
        titulo: "Super Mario 64 (USA)",
        genero: "Plataforma 3D",
        arquivo: "Iso/n64/mario64.z64"
      }
    ]
  },
  {
    id: "snes",
    nome: "Super Nintendo (SNES)",
    fabricante: "Nintendo",
    ano: "1990",
    core: "snes",
    extensoes: ".smc, .sfc, .zip",
    img: "img/snes.png",
    libretroDir: "Nintendo - Super Nintendo Entertainment System",
    jogos: [
      {
        titulo: "Super Mario World (USA)",
        genero: "Plataforma",
        arquivo: "Iso/snes/Super Mario World (USA).sfc"
      }
    ]
  },
  {
    id: "arcade",
    nome: "Máquinas de fliperama",
    fabricante: "Outros",
    ano: "Arcade",
    core: "arcade",
    extensoes: ".zip (MAME / FBNeo)",
    img: "img/arcade.png",
    libretroDir: "SNK - Neo Geo",
    jogos: [
      {
        titulo: "The King of Fighters '97 (NGM-2320)",
        genero: "Luta / Arcade",
        arquivo: `${SUPABASE_ISOS_URL}/kof97.zip`
      },
      {
        titulo: "The King of Fighters '98 - The Slugfest (NGM-2420)",
        genero: "Luta / Arcade",
        arquivo: `${SUPABASE_ISOS_URL}/kof98.zip`,
        capa: "img/capas/kof98.png"
      },
      {
        titulo: "The King of Fighters 2002 (NGM-2650)",
        genero: "Luta / Arcade",
        arquivo: `${SUPABASE_ISOS_URL}/kof2002.zip`,
        capa: "img/capas/kof2002.png"
      },
      {
        titulo: "The King of Fighters 10th Anniversary",
        genero: "Luta / Arcade",
        arquivo: `${SUPABASE_ISOS_URL}/kof10th.zip`,
        capa: "img/capas/kof10th.png"
      },
      {
        titulo: "Cadillacs and Dinosaurs",
        genero: "Beat 'em up / Arcade",
        arquivo: "Iso/arcade/dino.zip",
        capa: "img/capas/dino.jpg"
      }
    ]
  }
];
