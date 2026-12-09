export type Category = 'all' | 'portrait' | 'lifestyle' | 'moments';
export interface Photo { src: string; title: string; caption: string; alt: string; width: number; height: number; category: Exclude<Category, 'all'>; label?: string; tall: boolean; crop: boolean; }

export const photos: Photo[] = [
  {
    "src": `${import.meta.env.BASE_URL}assets/photos/portrait-coral.jpg`,
    "title": "Blazer coral",
    "caption": "Blazer coral, Retrato editorial",
    "alt": "Homem com blazer coral ajusta a lapela à luz do sol",
    "width": 736,
    "height": 919,
    "category": "portrait",
    "label": "Retrato editorial",
    "tall": true,
    "crop": false
  },
  {
    "src": `${import.meta.env.BASE_URL}assets/photos/lifestyle-palms.jpg`,
    "title": "No jardim",
    "caption": "No jardim, Lifestyle",
    "alt": "Homem com camisa azul caminha num jardim com palmeiras",
    "width": 607,
    "height": 934,
    "category": "lifestyle",
    "label": "Lifestyle",
    "tall": false,
    "crop": false
  },
  {
    "src": `${import.meta.env.BASE_URL}assets/photos/studio-blue.jpg`,
    "title": "Retrato em estúdio",
    "caption": "Retrato em estúdio",
    "alt": "Mulher de camisa verde sentada num banco em estúdio com fundo azul",
    "width": 604,
    "height": 970,
    "category": "portrait",
    "tall": true,
    "crop": true
  },
  {
    "src": `${import.meta.env.BASE_URL}assets/photos/lifestyle-garden.jpg`,
    "title": "Luz natural",
    "caption": "Luz natural, Lifestyle",
    "alt": "Retrato espontâneo de um homem rodeado de vegetação",
    "width": 681,
    "height": 915,
    "category": "lifestyle",
    "label": "Lifestyle",
    "tall": false,
    "crop": false
  },
  {
    "src": `${import.meta.env.BASE_URL}assets/photos/wedding-details.jpg`,
    "title": "Detalhes de casamento",
    "caption": "Detalhes de casamento",
    "alt": "Tiara, perfume, brincos e convite de casamento sobre uma textura escura",
    "width": 649,
    "height": 942,
    "category": "moments",
    "tall": true,
    "crop": false
  },
  {
    "src": `${import.meta.env.BASE_URL}assets/photos/portrait-denim.jpg`,
    "title": "Retrato no carro",
    "caption": "Retrato no carro, Retrato espontâneo",
    "alt": "Mulher de casaco de ganga sorri no interior de um carro",
    "width": 775,
    "height": 918,
    "category": "portrait",
    "label": "Retrato espontâneo",
    "tall": false,
    "crop": true
  },
  {
    "src": `${import.meta.env.BASE_URL}assets/photos/portrait-poolside.jpg`,
    "title": "Junto à piscina",
    "caption": "Junto à piscina, Retrato editorial",
    "alt": "Homem de blazer coral e calças azuis junto a uma piscina",
    "width": 679,
    "height": 912,
    "category": "portrait",
    "label": "Retrato editorial",
    "tall": false,
    "crop": false
  },
  {
    "src": `${import.meta.env.BASE_URL}assets/photos/studio-closeup.jpg`,
    "title": "Retrato aproximado",
    "caption": "Retrato aproximado, Retrato em estúdio",
    "alt": "Retrato aproximado de uma mulher de camisa às riscas sobre fundo azul",
    "width": 736,
    "height": 939,
    "category": "portrait",
    "label": "Retrato em estúdio",
    "tall": false,
    "crop": true
  }
];
