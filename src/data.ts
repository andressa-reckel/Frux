import { Product, BoxPreset, Recipe } from './types';

export const CATALOG_PRODUCTS: Product[] = [
  // Frutas
  { id: 'f-1', name: 'Banana Prata Orgânica', category: 'fruta', unit: 'palma (6 un)', price: 7.50, description: 'Doce e ideal para o dia a dia.', nutrients: ['Potássio', 'Fibras'], image: '🍌' },
  { id: 'f-2', name: 'Maçã Gala Selecionada', category: 'fruta', unit: 'bandeja (4 un)', price: 8.90, description: 'Crocante, doce e suculenta.', nutrients: ['Fibras', 'Vitamina C'], image: '🍎' },
  { id: 'f-3', name: 'Laranja Pera', category: 'fruta', unit: 'kg', price: 6.20, description: 'Perfeita para sucos naturais e doces.', nutrients: ['Vitamina C'], image: '🍊' },
  { id: 'f-4', name: 'Mamão Papaia', category: 'fruta', unit: 'unidade', price: 7.80, description: 'Maduro e muito saboroso.', nutrients: ['Vitamina A', 'Fibras', 'Vitamina C'], image: '🥭' },
  { id: 'f-5', name: 'Manga Palmer', category: 'fruta', unit: 'unidade', price: 6.50, description: 'Sem fiapo, carnuda e doce.', nutrients: ['Vitamina A', 'Vitamina C'], image: '🥭' },
  { id: 'f-6', name: 'Morango Orgânico', category: 'fruta', unit: 'bandeja (250g)', price: 12.90, description: 'Vermelhinho e cultivado sem pesticidas.', nutrients: ['Vitamina C', 'Fibras'], image: '🍓' },
  { id: 'f-7', name: 'Abacaxi Pérola', category: 'fruta', unit: 'unidade', price: 9.50, description: 'Grande, doce e bem maduro.', nutrients: ['Vitamina C'], image: '🍍' },
  { id: 'f-8', name: 'Limão Taiti', category: 'fruta', unit: 'saco (500g)', price: 4.50, description: 'Ideal para temperos e sucos.', nutrients: ['Vitamina C'], image: '🍋' },

  // Legumes
  { id: 'l-1', name: 'Cenoura Especial', category: 'legume', unit: 'kg', price: 5.80, description: 'Firme, fresca e cheia de nutrientes.', nutrients: ['Vitamina A', 'Fibras'], image: '🥕' },
  { id: 'l-2', name: 'Batata Monalisa Lavada', category: 'legume', unit: 'kg', price: 6.90, description: 'Selecionada e pronta para o preparo.', nutrients: ['Fibras', 'Potássio'], image: '🥔' },
  { id: 'l-3', name: 'Tomate Italiano', category: 'legume', unit: 'kg', price: 9.80, description: 'Maduro no ponto, perfeito para salada ou molho.', nutrients: ['Vitamina C', 'Vitamina A'], image: '🍅' },
  { id: 'l-4', name: 'Abobrinha Italiana', category: 'legume', unit: 'kg', price: 5.20, description: 'Super fresca e macia.', nutrients: ['Fibras'], image: '🥒' },
  { id: 'l-5', name: 'Cebola Roxa', category: 'legume', unit: 'saco (500g)', price: 4.90, description: 'Sabor marcante para saladas e refogados.', nutrients: ['Fibras'], image: '🧅' },
  { id: 'l-6', name: 'Alho Roxo Nacional', category: 'legume', unit: 'cabeça (3 un)', price: 5.50, description: 'Aromático e de alta qualidade.', nutrients: ['Fibras'], image: '🧄' },
  { id: 'l-7', name: 'Pimentão Amarelo', category: 'legume', unit: 'unidade', price: 4.80, description: 'Adocicado e ótimo para grelhar.', nutrients: ['Vitamina C', 'Vitamina A'], image: '🫑' },
  { id: 'l-8', name: 'Chuchu Paulista', category: 'legume', unit: 'kg', price: 4.20, description: 'Fresquinho e leve.', nutrients: ['Fibras'], image: '🍐' },

  // Verduras
  { id: 'v-1', name: 'Alface Crespa Hidropônica', category: 'verdura', unit: 'maço', price: 4.20, description: 'Folhas crocantes e limpinhas.', nutrients: ['Fibras', 'Vitamina A'], image: '🥬' },
  { id: 'v-2', name: 'Couve Manteiga Picada', category: 'verdura', unit: 'maço', price: 4.50, description: 'Fresca, pronta para refogar ou suco verde.', nutrients: ['Ferro', 'Fibras', 'Vitamina C'], image: '🥬' },
  { id: 'v-3', name: 'Rúcula Orgânica', category: 'verdura', unit: 'maço', price: 4.90, description: 'Sabor picante e folhas selecionadas.', nutrients: ['Ferro', 'Vitamina A'], image: '🌿' },
  { id: 'v-4', name: 'Espinafre Verdinho', category: 'verdura', unit: 'maço', price: 5.20, description: 'Rico em ferro e saboroso.', nutrients: ['Ferro', 'Fibras', 'Vitamina A'], image: '🍃' },
  { id: 'v-5', name: 'Repolho Verde Verdejante', category: 'verdura', unit: 'unidade', price: 6.00, description: 'Grande, firme e ideal para salada.', nutrients: ['Fibras', 'Vitamina C'], image: '🥬' },

  // Temperos
  { id: 't-1', name: 'Cheiro Verde Orgânico', category: 'tempero', unit: 'maço', price: 3.50, description: 'Salsa e cebolinha frescas e perfumadas.', nutrients: ['Vitamina C', 'Ferro'], image: '🌿' },
  { id: 't-2', name: 'Hortelã Fresca', category: 'tempero', unit: 'maço', price: 3.20, description: 'Aromática, perfeita para sucos e chás.', nutrients: ['Fibras'], image: '🌿' },
  { id: 't-3', name: 'Alecrim Perfumado', category: 'tempero', unit: 'bandejinha', price: 3.80, description: 'Galhos frescos ideais para carnes e batatas.', nutrients: ['Fibras'], image: '🌿' },

  // Novos itens
  { id: 'l-9', name: 'Beterraba Orgânica', category: 'legume', unit: 'kg', price: 5.50, description: 'Doce, vibrante e nutritiva.', nutrients: ['Ferro', 'Vitamina C'], image: '🟣' },
  { id: 'l-10', name: 'Berinjela', category: 'legume', unit: 'unidade', price: 6.00, description: 'Ideal para grelhados e assados.', nutrients: ['Fibras'], image: '🍆' },
  { id: 'v-6', name: 'Brócolis Ninja', category: 'verdura', unit: 'unidade', price: 7.50, description: 'Super nutritivo e crocante.', nutrients: ['Vitamina C', 'Ferro'], image: '🥦' },
  { id: 'v-7', name: 'Couve-Flor', category: 'verdura', unit: 'unidade', price: 8.00, description: 'Versátil para várias receitas.', nutrients: ['Vitamina C', 'Fibras'], image: '🥦' },
  { id: 's-1', name: 'Sopa de Abóbora com Gengibre', category: 'sopa', unit: 'pote (500ml)', price: 18.00, description: 'Aquecedora e reconfortante.', nutrients: ['Vitamina A', 'Fibras'], image: '🍲' },
  { id: 's-2', name: 'Sopa de Legumes da Fazenda', category: 'sopa', unit: 'pote (500ml)', price: 17.00, description: 'Nutritiva e caseira.', nutrients: ['Fibras'], image: '🍲' },
  { id: 'su-1', name: 'Suco de Beterraba com Cenoura', category: 'suco', unit: 'garrafa (500ml)', price: 12.00, description: 'Energia pura para o dia.', nutrients: ['Vitamina A', 'Ferro'], image: '🥤' },
  { id: 'su-2', name: 'Suco de Melancia com Hortelã', category: 'suco', unit: 'garrafa (500ml)', price: 11.00, description: 'Refrescante e hidratante.', nutrients: ['Vitamina C'], image: '🥤' },
  { id: 'sa-1', name: 'Salada Tropical', category: 'salada', unit: 'pote (300g)', price: 15.00, description: 'Mix de folhas, frutas e sementes.', nutrients: ['Fibras', 'Vitamina C'], image: '🥗' },
  { id: 'sa-2', name: 'Salada de Grão de Bico', category: 'salada', unit: 'pote (300g)', price: 16.00, description: 'Proteica e nutritiva.', nutrients: ['Proteínas', 'Fibras'], image: '🥗' }
];

export const BOX_PRESETS: BoxPreset[] = [
  {
    id: 'box-essencial',
    name: 'Box Frux Essencial',
    tagline: 'Ideal para 1 a 2 pessoas',
    description: 'A seleção perfeita para garantir frutas, legumes e verduras frescas para o seu dia a dia sem desperdício.',
    priceSingle: 64.90,
    priceSubscription: 58.40, // 10% discount
    itemsCount: 12,
    itemsDescription: '4 variedades de frutas, 4 de legumes, 2 de verduras e 2 temperos.',
    color: 'border-green-200 bg-green-50/40 text-green-950 hover:bg-green-50',
    image: '🍇',
    defaultItems: [
      { product: CATALOG_PRODUCTS[0], quantity: 1 }, // Banana
      { product: CATALOG_PRODUCTS[1], quantity: 1 }, // Maçã
      { product: CATALOG_PRODUCTS[2], quantity: 1 }, // Laranja
      { product: CATALOG_PRODUCTS[3], quantity: 1 }, // Mamão
      { product: CATALOG_PRODUCTS[8], quantity: 1 }, // Cenoura
      { product: CATALOG_PRODUCTS[9], quantity: 1 }, // Batata
      { product: CATALOG_PRODUCTS[10], quantity: 1 }, // Tomate
      { product: CATALOG_PRODUCTS[11], quantity: 1 }, // Abobrinha
      { product: CATALOG_PRODUCTS[16], quantity: 1 }, // Alface
      { product: CATALOG_PRODUCTS[17], quantity: 1 }, // Couve
      { product: CATALOG_PRODUCTS[21], quantity: 1 }, // Cheiro verde
      { product: CATALOG_PRODUCTS[22], quantity: 1 }  // Hortelã
    ]
  },
  {
    id: 'box-familia',
    name: 'Box Frux Família',
    tagline: 'Ideal para 3 a 4 pessoas',
    description: 'Nossa caixa mais vendida! Variedade farta e equilibrada com os itens mais requisitados da nossa feira.',
    priceSingle: 109.90,
    priceSubscription: 98.90, // 10% discount
    itemsCount: 18,
    itemsDescription: '6 variedades de frutas, 6 de legumes, 4 de verduras e 2 temperos.',
    color: 'border-amber-200 bg-amber-50/40 text-amber-950 hover:bg-amber-50',
    image: '🍉',
    defaultItems: [
      { product: CATALOG_PRODUCTS[0], quantity: 2 }, // Banana
      { product: CATALOG_PRODUCTS[1], quantity: 1 }, // Maçã
      { product: CATALOG_PRODUCTS[2], quantity: 2 }, // Laranja
      { product: CATALOG_PRODUCTS[3], quantity: 1 }, // Mamão
      { product: CATALOG_PRODUCTS[4], quantity: 1 }, // Manga
      { product: CATALOG_PRODUCTS[5], quantity: 1 }, // Morango
      { product: CATALOG_PRODUCTS[8], quantity: 2 }, // Cenoura
      { product: CATALOG_PRODUCTS[9], quantity: 2 }, // Batata
      { product: CATALOG_PRODUCTS[10], quantity: 2 }, // Tomate
      { product: CATALOG_PRODUCTS[11], quantity: 1 }, // Abobrinha
      { product: CATALOG_PRODUCTS[12], quantity: 1 }, // Cebola Roxa
      { product: CATALOG_PRODUCTS[13], quantity: 1 }, // Alho
      { product: CATALOG_PRODUCTS[16], quantity: 1 }, // Alface
      { product: CATALOG_PRODUCTS[17], quantity: 1 }, // Couve
      { product: CATALOG_PRODUCTS[18], quantity: 1 }, // Rúcula
      { product: CATALOG_PRODUCTS[19], quantity: 1 }, // Espinafre
      { product: CATALOG_PRODUCTS[21], quantity: 1 }, // Cheiro verde
      { product: CATALOG_PRODUCTS[23], quantity: 1 }  // Alecrim
    ]
  },
  {
    id: 'box-premium',
    name: 'Box Frux Premium',
    tagline: 'Farta e 100% Personalizável',
    description: 'Para quem adora cozinhar e consome hortifruti em abundância. Inclui itens nobres, orgânicos e temperos especiais.',
    priceSingle: 159.90,
    priceSubscription: 143.90, // 10% discount
    itemsCount: 24,
    itemsDescription: '8 variedades de frutas, 8 de legumes, 5 de verduras e 3 temperos.',
    color: 'border-orange-200 bg-orange-50/40 text-orange-950 hover:bg-orange-50',
    image: '🥑',
    defaultItems: [
      { product: CATALOG_PRODUCTS[0], quantity: 2 }, // Banana
      { product: CATALOG_PRODUCTS[1], quantity: 2 }, // Maçã
      { product: CATALOG_PRODUCTS[2], quantity: 2 }, // Laranja
      { product: CATALOG_PRODUCTS[3], quantity: 1 }, // Mamão
      { product: CATALOG_PRODUCTS[4], quantity: 1 }, // Manga
      { product: CATALOG_PRODUCTS[5], quantity: 2 }, // Morango
      { product: CATALOG_PRODUCTS[6], quantity: 1 }, // Abacaxi
      { product: CATALOG_PRODUCTS[7], quantity: 1 }, // Limão
      { product: CATALOG_PRODUCTS[8], quantity: 2 }, // Cenoura
      { product: CATALOG_PRODUCTS[9], quantity: 2 }, // Batata
      { product: CATALOG_PRODUCTS[10], quantity: 2 }, // Tomate
      { product: CATALOG_PRODUCTS[11], quantity: 2 }, // Abobrinha
      { product: CATALOG_PRODUCTS[12], quantity: 1 }, // Cebola Roxa
      { product: CATALOG_PRODUCTS[13], quantity: 1 }, // Alho
      { product: CATALOG_PRODUCTS[14], quantity: 1 }, // Pimentão
      { product: CATALOG_PRODUCTS[15], quantity: 1 }, // Chuchu
      { product: CATALOG_PRODUCTS[16], quantity: 2 }, // Alface
      { product: CATALOG_PRODUCTS[17], quantity: 1 }, // Couve
      { product: CATALOG_PRODUCTS[18], quantity: 1 }, // Rúcula
      { product: CATALOG_PRODUCTS[19], quantity: 1 }, // Espinafre
      { product: CATALOG_PRODUCTS[20], quantity: 1 }, // Repolho
      { product: CATALOG_PRODUCTS[21], quantity: 1 }, // Cheiro verde
      { product: CATALOG_PRODUCTS[22], quantity: 1 }, // Hortelã
      { product: CATALOG_PRODUCTS[23], quantity: 1 }  // Alecrim
    ]
  }
];

export const RECIPES: Recipe[] = [
  {
    id: 'rec-1',
    name: 'Salada de Morango Refrescante',
    category: 'salada',
    prepTime: '10 min',
    difficulty: 'Fácil',
    imageEmoji: '🥗',
    benefits: 'Estimula a imunidade e combate radicais livres.',
    nutrients: ['Vitamina C', 'Ferro', 'Fibras'],
    ingredients: [
      { productId: 'v-3', quantity: 1, customNote: 'Rúcula Orgânica bem higienizada' },
      { productId: 'f-6', quantity: 1, customNote: 'Morangos frescos fatiados' },
      { productId: 'l-5', quantity: 1, customNote: 'Cebola Roxa em fatias finas' },
      { productId: 't-2', quantity: 1, customNote: 'Hortelã fresca para finalizar' }
    ],
    instructions: [
      'Higienize a rúcula, os morangos e a hortelã cuidadosamente.',
      'Corte os morangos em fatias longitudinais e a cebola roxa em meia-lua bem finas.',
      'Em uma saladeira, faça uma cama com as folhas de rúcula e espalhe a cebola roxa.',
      'Distribua as fatias de morango por cima e finalize com as folhas de hortelã rasgadas.',
      'Tempere com limão taiti, azeite e uma pitada de sal.'
    ]
  },
  {
    id: 'rec-2',
    name: 'Sopa Cremosa de Cenoura Especial',
    category: 'sopa',
    prepTime: '25 min',
    difficulty: 'Fácil',
    imageEmoji: '🍲',
    benefits: 'Altíssimo teor de betacaroteno e excelente para digestão.',
    nutrients: ['Vitamina A', 'Fibras', 'Potássio'],
    ingredients: [
      { productId: 'l-1', quantity: 1, customNote: 'Cenouras Especial picadas' },
      { productId: 'l-2', quantity: 1, customNote: 'Batata Monalisa em cubos' },
      { productId: 'l-5', quantity: 1, customNote: 'Cebola Roxa picadinha' },
      { productId: 'l-6', quantity: 1, customNote: 'Alho Roxo Nacional amassado' }
    ],
    instructions: [
      'Em uma panela, refogue a cebola e o alho com um fio de azeite até dourar.',
      'Adicione a cenoura e a batata picadas, mexendo por 2 minutos para absorver os sabores.',
      'Cubra com água quente (cerca de 1 litro), tempere com sal e cozinhe em fogo médio por 15-20 minutos, até que fiquem bem macias.',
      'Bata tudo no liquidificador ou com um mixer direto na panela até atingir uma consistência homogênea e aveludada.',
      'Sirva quente salpicado com alecrim picadinho.'
    ]
  },
  {
    id: 'rec-3',
    name: 'Suco Verde Detox Super Imunidade',
    category: 'suco',
    prepTime: '5 min',
    difficulty: 'Fácil',
    imageEmoji: '🥤',
    benefits: 'Super desintoxicante, rico em ferro não-heme e vitamina C que otimiza absorção.',
    nutrients: ['Vitamina C', 'Ferro', 'Fibras'],
    ingredients: [
      { productId: 'v-2', quantity: 1, customNote: 'Couve Manteiga Picada fresca' },
      { productId: 'f-7', quantity: 1, customNote: 'Fatias generosas de Abacaxi' },
      { productId: 'f-8', quantity: 1, customNote: 'Limão Taiti espremido' },
      { productId: 't-2', quantity: 1, customNote: 'Folhas de Hortelã Fresca' }
    ],
    instructions: [
      'Coloque no liquidificador o abacaxi cortado em cubos.',
      'Adicione as folhas de couve manteiga picada e a hortelã.',
      'Esprema o limão taiti diretamente no liquidificador e adicione 200ml de água gelada.',
      'Bata em potência máxima até triturar tudo por completo.',
      'Beba imediatamente sem coar para absorver o máximo de fibras e ferro!'
    ]
  },
  {
    id: 'rec-4',
    name: 'Refogado Colorido de Abobrinha',
    category: 'acompanhamento',
    prepTime: '15 min',
    difficulty: 'Fácil',
    imageEmoji: '🍳',
    benefits: 'Acompanhamento super leve, de baixo índice glicêmico.',
    nutrients: ['Fibras', 'Vitamina C', 'Vitamina A'],
    ingredients: [
      { productId: 'l-4', quantity: 1, customNote: 'Abobrinha Italiana fatiada' },
      { productId: 'l-3', quantity: 1, customNote: 'Tomate Italiano picado' },
      { productId: 'l-7', quantity: 1, customNote: 'Pimentão Amarelo em tiras' },
      { productId: 'l-6', quantity: 1, customNote: 'Alho Roxo Nacional' }
    ],
    instructions: [
      'Corte a abobrinha em meias-luas de espessura média.',
      'Aqueça um fio de azeite em uma frigideira ou panela rasa e doure o alho.',
      'Adicione o pimentão amarelo e cozinhe por 3 minutos.',
      'Adicione a abobrinha e o tomate picado. Tampe e deixe cozinhar em fogo baixo por 5 a 8 minutos, mexendo ocasionalmente.',
      'Tempere com cheiro verde, sal e pimenta-do-reino a gosto e sirva quentinho.'
    ]
  },
  {
    id: 'rec-5',
    name: 'Salada Colorida de Alface e Cenoura',
    category: 'salada',
    prepTime: '15 min',
    difficulty: 'Fácil',
    imageEmoji: '🥗',
    benefits: 'Fonte de fibras e antioxidantes para uma refeição leve.',
    nutrients: ['Fibras', 'Vitamina A', 'Vitamina C'],
    ingredients: [
      { productId: 'v-1', quantity: 1, customNote: 'Alface Crespa Hidropônica' },
      { productId: 'l-1', quantity: 1, customNote: 'Cenoura Especial ralada' },
      { productId: 'l-3', quantity: 1, customNote: 'Tomate Italiano em cubos' }
    ],
    instructions: [
      'Higienize bem as folhas de alface e rasgue-as em pedaços menores.',
      'Rale a cenoura no ralo grosso e corte o tomate em cubos.',
      'Em uma saladeira, misture delicadamente todos os ingredientes.',
      'Tempere a gosto com azeite, limão e sal.'
    ]
  },
  {
    id: 'rec-6',
    name: 'Salada de Beterraba e Cebola Roxa',
    category: 'salada',
    prepTime: '20 min',
    difficulty: 'Fácil',
    imageEmoji: '🥗',
    benefits: 'Excelente para a circulação e rica em ferro.',
    nutrients: ['Ferro', 'Vitamina C', 'Fibras'],
    ingredients: [
      { productId: 'l-9', quantity: 1, customNote: 'Beterraba Orgânica cozida e fatiada' },
      { productId: 'l-5', quantity: 1, customNote: 'Cebola Roxa em fatias finas' },
      { productId: 't-2', quantity: 1, customNote: 'Folhas de Hortelã Fresca' }
    ],
    instructions: [
      'Cozinhe a beterraba até ficar macia, descasque e corte em fatias ou cubos.',
      'Fatie a cebola roxa bem fino para não ficar muito forte.',
      'Misture a beterraba e a cebola em uma tigela.',
      'Finalize com folhas de hortelã picadas para dar um toque refrescante.',
      'Tempere com um molho de azeite e vinagre balsâmico.'
    ]
  }
];
