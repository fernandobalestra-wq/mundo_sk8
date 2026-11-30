export type Spot = {
  id: string
  name: string
  kind: string
  area: string
  address: string
  distance: string
  surface: string
  lighting: string
  rating: number
  reviews: number
  img: string
  cats: string[]
  trending: boolean
  pin: { left: string; top: number }
}

export const MAP_IMG =
  'https://assets.genvibe.app/figma/1bacde5eeeb54baa1ee71d255d698d5cd758d218a23175a07d96f88d8ebf18a3.png'
export const MY_AVATAR =
  'https://assets.genvibe.app/figma/66321d62183a0d518997e300e71bb4bb2efa76849616d3ce28b87db2a6125ba1.jpg'

export const spots: Spot[] = [
  {
    id: 'pista-do-o',
    name: 'Pista do Ó',
    kind: 'Bowl & Street',
    area: 'Freguesia do Ó',
    address: 'Av. Inajar de Souza • Freguesia do Ó, SP',
    distance: '1.2 km',
    surface: 'Concreto liso',
    lighting: 'Iluminada',
    rating: 4.9,
    reviews: 512,
    img: 'https://assets.genvibe.app/figma/a15536792cae710f26f6683eed0ed7db71462634faf476da1d0cc96908d70816.jpg',
    cats: ['Street', 'Bowl'],
    trending: false,
    pin: { left: '50%', top: 316 },
  },
  {
    id: 'praca-roosevelt',
    name: 'Praça Roosevelt',
    kind: 'Street & Ledges',
    area: 'Centro',
    address: 'Praça Franklin Roosevelt • Centro, SP',
    distance: '3.8 km',
    surface: 'Granito',
    lighting: 'Iluminada',
    rating: 4.8,
    reviews: 340,
    img: 'https://assets.genvibe.app/figma/43e821aa564c332c758a5f9c84864e10ff9d381b574358a7effb4a08e1158dd6.jpg',
    cats: ['Street', 'Plaza'],
    trending: true,
    pin: { left: '78%', top: 236 },
  },
  {
    id: 'chacara-jockey',
    name: 'Chácara Jockey',
    kind: 'Bowl & Plaza',
    area: 'Butantã',
    address: 'Av. Corifeu de Azevedo Marques • Butantã, SP',
    distance: '5.4 km',
    surface: 'Cimento polido',
    lighting: 'Pouca luz',
    rating: 4.7,
    reviews: 198,
    img: 'https://assets.genvibe.app/figma/9ece665f7450d34bdafd618dc342fef66133a912b10606ac9626f32337f815ba.jpg',
    cats: ['Bowl', 'Plaza'],
    trending: true,
    pin: { left: '18%', top: 290 },
  },
]

export type Post = {
  id: string
  author: string
  avatar: string
  time: string
  online?: boolean
  badge?: string
  media?: string
  mediaHeight?: number
  video?: boolean
  spot?: string
  spotIcon?: 'pin' | 'compass'
  trick?: string
  chips?: string[]
  note?: string
  text: string
  likes: number
  comments: number
  following: boolean
}

export const initialPosts: Post[] = [
  {
    id: 'p1',
    author: 'Thiago "Drop" Luz',
    avatar:
      'https://assets.genvibe.app/figma/a59a828629c8bf36a06d22091d8e5ed303a8e6c517be2c1ab5d3bafd9a4d7f95.jpg',
    time: 'há 18 min',
    online: true,
    media:
      'https://assets.genvibe.app/figma/ba5780e958f7aa8a7f76bb59b6589f2cc041d3b93d72e5d5b513bf5f3eb107c8.jpg',
    mediaHeight: 438,
    video: true,
    spot: 'Pista do Chuvisco',
    spotIcon: 'pin',
    trick: 'Kickflip',
    text: 'O piso tá um espelho hoje à noite! Segunda tentativa do kickflip descendo o gap de quatro degraus encaixada. Somente agradece o rolê. 🛹⚡',
    likes: 148,
    comments: 24,
    following: true,
  },
  {
    id: 'p2',
    author: 'Marina "SkateHub"',
    avatar:
      'https://assets.genvibe.app/figma/e1b1a2c1b139c7807f5c692002480b073c0de52852907eb51b9c4f293ac71611.jpg',
    time: 'há 1h • Novo Spot',
    badge: 'Descoberta',
    media:
      'https://assets.genvibe.app/figma/5cfd040d8ab40c7f8ab7255430586a84d0900ee2d5da394e1dbe07d566e8fffc.jpg',
    mediaHeight: 219,
    spot: 'Corrimão da Paulista (Ibirapuera Park Sul)',
    spotIcon: 'compass',
    chips: ['Corrimão Redondo', 'Mármore Liso'],
    note: 'Sem Guarda',
    text: 'Acabou de liberar! Corrimão redondo em descida suave de 6 degraus com saída limpa pro asfalto. Ninguém embaçou até agora, pico perfeito pra sessão noturna.',
    likes: 92,
    comments: 11,
    following: false,
  },
]

export const profileAvatar =
  'https://assets.genvibe.app/figma/81252b57c23975ae2c18ae4a7bd9d222b0209d7305bfd2e37585f5b757aad83b.jpg'

export const drops: { img: string; video: boolean }[] = [
  ['abb7684a88fe95e0e629fd0d0549f8ddd153af9d7d1ce02d4835f70c8b0feec0', true],
  ['2cac41c5012d834110e19289d263a83f8e5134c96df6f093b025fb88b65082e0', false],
  ['60b81f606e1fcde24c90c4a2215111ec53c7c161e1fbae2ccd632d08a61821f8', true],
  ['a4a2e52bbaf42dee98ce1b035199601f16935b6e3ffe9e96958611aa0719c229', false],
  ['321cd86af880b9d0377881b4da99ae280dd8d7d9a0d2bc3f5cb66cfd34f71ca8', true],
  ['34f48c8a1e989f595d629b3ab608c2a7b9bd29a89b95421e3a3587cf7f51b8a3', false],
  ['876091eacf64f127366fee14ba22aaf66bc62253768a6cb64c3f4f81e45c99dc', false],
  ['fdd4b2c3112b736b165d04da2c449c0ba2e85ff1ad6547240023c37206a16b3b', true],
  ['6e847708a9a76d03474b8209fae566aec63fd7d122d531b74b9652c44eec62b3', false],
].map(([h, v]) => ({
  img: `https://assets.genvibe.app/figma/${h}.jpg`,
  video: v as boolean,
}))
