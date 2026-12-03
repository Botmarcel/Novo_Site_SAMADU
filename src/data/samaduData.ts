export type RoutePath =
  | 'inicio'
  | 'produtos'
  | 'receitas-e-inspiracoes'
  | 'nossa-historia'
  | 'onde-encontrar'
  | 'fale-conosco-e-encomendas';

export interface ProductItem {
  id: 'barquetes' | 'canudos' | 'cannoli';
  name: string;
  shortName: string;
  topTag: string;
  topTagIcon: string;
  featured: boolean;
  categoryTag: string;
  categoryType: 'salgado' | 'doce' | 'internacional';
  weightBadge: string;
  weightGrams: string;
  highlightLabel: string;
  subtitle: string;
  description: string;
  image: string;
  imageAlt: string;
  modalTitle: string;
  modalBody: string;
  modalSpecs: Array<{ label: string; value: string }>;
  wholesaleUnits: string;
  shelfLife: string;
  pairingIdeas: string[];
  whatsappText: string;
}

export interface RecipeItem {
  id: string;
  title: string;
  forProduct: string;
  productId: 'barquetes' | 'canudos' | 'cannoli';
  category: 'doce' | 'salgado';
  badge: string;
  badgeStyle: 'gold' | 'green' | 'rose';
  description: string;
  prepTime: string;
  footerLabel: string;
  footerIcon: string;
  image: string;
  imageAlt: string;
  yieldText: string;
  ingredients: string[];
  steps: string[];
  chefTip: string;
}

export const BRAND_IMAGES = {
  headerLogo:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuCyfe1jOcwkVDK9ANUd9cWBSVHR--HMjogR0H2Zo0oPgOqphJea1vmecqGVfu7jp32npow4aJiDL-nGhcMcOFm5-Jz_LMUCNnrpTRldYq1dYzuCgFgRPj055SsQr0KqJJy73Wsbd-erYuIFbjNaIaedQYrWdqR5bH-IuVNMYhL8VmhEcHy57kdxQhiCdH3VTvPcLytouCeqeUnCYvmzNJtEXgamRmGif0g8KAMHqYJopXKTj31kL3TPuB4hp-vI78CKKvU',
  headerSeal:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuBy4PtBWX92mZhXayZemdRGB6Ff9Rc8cEnwHxp1Sot46ZNX0lb1cDGULaZMoR14_5J9UofdSKpjWXdhXDXz-Oe8cF1jGKy4uDELlePepp-0rHu6DjQDIv0Mc55PXSNam8tFmXYZXBEaOZp20GktEO4cuCcsg1LhnZigOTOnRLIhYnnlRRXYhMA1I7_3JWMv-nVTp3fpo5na4CjPS49EHAXNDw0LnutT8kf-72aArLlSVNnfHZdh7opBN8P42Hdo8vQ6DnY',
  footerLogo:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuCnK5hcMt7VW4nut7OCVbXiSjvuBzUpAZgAIeX_g1t0vwmawiN6cwsTGhliDMeZLKYu_aE_J-ndurI9_pzBO097bWVhsZsbtdtJ1dbly9YFGPFWk6imCrmxS_aIE60a7bh82nZX5ud91KavObfN4M-pgkNv2CdNrIqGoxqfneVBGN32pZ8b4Z6tJQ45lRWFTRuWmhHZ-ipantYEBiABeQcwy2pv_Kr0uFS81OzlMGQDsqk_lCQ-_5lznG7w4lVxMZJ1dxY',
  heroBarquetes:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuC2don3Xj3RV_v_TPepmsc5C9pAQ7h4e_XS05IQcqmzBMRQcG9m9MdD_xctOHb8f1VH-9aQEBr2feBeonaCSBOW_PoTh_Zm9lb_3prVK9PRFZ5rC5DffDSlyZaSsTldWxr-YBtGP5Q79UuWPmDGv5JjOI_GGC0ZxUnQkbqc1gPx6gqVQUbf8eEm3Hm3prE4XSqKwFCWjNv4aP3DMU7a651Ib0tqUAHgz9o9jXmfTzs91mZIvBKITVwr8FXmp0373BS33-U',
  heritagePortrait:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuAlI692CWSTpPSVCkAlk-NUHB6Vzq2EGYT2jbnz_nrMZaOPqPKbxiNUHdtu2o1qxOFhtibdJepxO_FP_d40ggEV-Mav1kVFndegulkIee453bDaqVHBRKdGDkTLSl2ytOXxO0Bp2DCw2vYB-m1VKdowQy3tt1pUMwXgdTKkHec1hJHqjIz7xGoY0rpZNYj4p0Qc54lCxmFB1lzuxStOOPFPGY5GgjJ5upBvenxdyBN5pkmAfT69u7gxKw',
  factoryLocation:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuAb5dOe6vgzAoa_oJV1LXeTrhmhDdNSaAs433AsAf_pokQDfZkWqkNfydbelojPDcL47VC6YPGpvv5Z0Lsgv_dqtUj-Gd89ZdHVHbACtZUEIg5KwdcGNfSqKDdLbObeOxW9E43ohJHJAzLj1xkxDcoEG-DkpEQ3RTg4Y4EODLVbHIB1-TNKoCPV8y3T9WTDXii1iZzE3aaNopTDZUXqaaU2UoBJM6qKEwj39tPAPUm7wr8YoTCrLbAKbQ',
};

export const PRODUCTS: ProductItem[] = [
  {
    id: 'barquetes',
    name: 'Barquetes assadas para festas',
    shortName: 'Barquetes Assadas',
    topTag: 'Mais vendido • O grande clássico',
    topTagIcon: 'star',
    featured: true,
    categoryTag: 'Linha salgada & coquetel',
    categoryType: 'salgado',
    weightBadge: '120g • 40 unidades',
    weightGrams: '120g',
    highlightLabel: 'Assadas no ponto',
    subtitle: 'O clássico dos buffets e festas — O preferido para canapés e coquetéis',
    description:
      'Prepare-se para uma explosão de sabores com o produto ícone da SAMADU. Textura delicada, assada no ponto exato e com crocância incomparável que resiste a patês, salpicão e maioneses sem amolecer precocemente.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCvdR6CuSoRUq-6UDkx4Qgovw4aFKXbRGEbVD-0mTTeSLnpmJguUyYGXl6BE76PCwDbXznZE5U436SsBgr13HLHBM3SCVIxaT23pYyKblEpss1xy2bBm4EnSl3lgULW4PjDSC-LFRIRoog57HvzeGytyx2crQW25YK0RP8qDcoDuXfwhtKnyNeJvMoHazCoDzc4ddrIdvY0TtTRpY5yKTad7zkNhd-vqQnmlTqsToaB871M3qRVNWG9Y9giRFnlrw1wCho',
    imageAlt: 'Barquetes assadas para festas Samadu',
    modalTitle: 'Barquetes Assadas para Festas',
    modalBody:
      'Prepare-se para uma explosão de sabores com as irresistíveis Barquetes da SAMADU. A textura delicada e a casquinha perfeitamente crocante fazem de cada mordida uma experiência única. As opções salgadas e doces são uma verdadeira festa para o paladar!',
    modalSpecs: [
      { label: 'Rendimento', value: '40 unidades (Aprox. 120g)' },
      { label: 'Preparo', value: 'Produto pronto, não necessita ir ao forno antes do recheio.' },
      { label: 'Conservação', value: 'Manter em local seco, fresco e ao abrigo da luz.' },
    ],
    wholesaleUnits: 'Caixas B2B com pacotes de 40 unidades e proteção antirruptura',
    shelfLife: '120 dias em embalagem lacrada',
    pairingIdeas: ['Salpicão real', 'Patê de ervas finas', 'Maionese de atum', 'Brigadeiro gourmet'],
    whatsappText: 'https://wa.me/551145330021?text=Quero%20fazer%20pedido%20de%20Barquetes%20Samadu',
  },
  {
    id: 'canudos',
    name: 'Canudos fritos para rechear',
    shortName: 'Canudos Fritos',
    topTag: 'Tradição & crocância',
    topTagIcon: 'bakery_dining',
    featured: false,
    categoryTag: 'Linha doces & sobremesas',
    categoryType: 'doce',
    weightBadge: '160g • Prontos p/ rechear',
    weightGrams: '160g',
    highlightLabel: 'Crocância perfeita',
    subtitle: 'O delicioso toque caseiro para doces e sobremesas',
    description:
      'Nossa massa crocante e irresistível, perfeita para os mais deliciosos recheios doces ou salgados. Surpreenda sem desperdício e sem sujeira.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAKlRX_3Rc2Lcodzms1Y_xJijlV7lQMY-T44zpI8mqaQYs6YqaCmWqvKa6R_beLvrPCEzc_KKloaDaVf4YCkdCM-KmJhwpGXFqB5EEr4phN6zJJoiRVw42tmW0kpRQUdKPT52vdAzxfgi3RL3ZoNDGL5ZdgDzReo6MP0A4Uwo-9PNKTjb0nbGXf6CQ-QkKM2aQDNcWEd58T1DzDdcLt7e4IS3kmrF4IB1vSXHmr2t2MqUqPhkqrBFvYG57bs7R7-RzF9ps',
    imageAlt: 'Canudos fritos para rechear Samadu',
    modalTitle: 'Canudos Fritos para Rechear',
    modalBody:
      'Descubra a perfeição em cada mordida com os Deliciosos Canudos SAMADU! Nossa massa crocante e irresistível é perfeita para os mais deliciosos sabores de recheios doces ou salgados. Surpreenda e sirva sem desperdício e sujeira.',
    modalSpecs: [
      { label: 'Peso líquido', value: '160g' },
      { label: 'Dica de ouro', value: 'Excelentes para canapés de festa infantil com brigadeiro ou eventos formais com patê de gorgonzola.' },
      { label: 'Formato', value: 'Cone clássico crocante para comer em 1 ou 2 mordidas.' },
    ],
    wholesaleUnits: 'Fardos para confeitarias, padarias e buffets infantis',
    shelfLife: '120 dias em embalagem lacrada',
    pairingIdeas: ['Doce de leite com limão-siciliano', 'Brigadeiro ao leite', 'Maionese de frango', 'Mousse de maracujá'],
    whatsappText: 'https://wa.me/551145330021?text=Quero%20fazer%20pedido%20de%20Canudos%20Samadu',
  },
  {
    id: 'cannoli',
    name: 'Cannoli Samadu',
    shortName: 'Cannoli Samadu',
    topTag: 'Receita tradicional italiana',
    topTagIcon: 'auto_awesome',
    featured: false,
    categoryTag: 'Linha internacional',
    categoryType: 'internacional',
    weightBadge: '140g • Prontos p/ rechear',
    weightGrams: '140g',
    highlightLabel: 'Cannoli Shells',
    subtitle: 'A base perfeita para o cannoli dos sonhos',
    description:
      'A base perfeita para o cannoli dos sonhos! Casquinhas crocantes e douradas feitas com ingredientes nobres, prontas para receber ricota fresca, pistache, cremes cítricos ou ganaches.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuABlDeNBsW6owtF-5o4pNiaWZEdMqXWjU5M3Xwc7cNmDeaeQYqFo45NfawYHnL7uwOe8UEGOkVfEYFRDwGXChLz-GirU2_gNhnhot-sVgOi_PPHF3cCUuBfS27crwVD1YSF1cjR7WLAsiMvWdrhhCGxgLV6_d6D_AFbx_XIyzl4_SMtJvCKeey40A8GZ5LFTR6jbpVC9lWNPiTeu9Gf2Kyq7uaNiSR_rETiNxFHzFdiLAOsOQ4ZsfMBrSce04T8IA_39Aj001e_GN084dY',
    imageAlt: 'Cannoli Samadu cannoli shells artesanais',
    modalTitle: 'Cannoli Samadu (Cannoli Shells)',
    modalBody:
      'A Base Perfeita para o Cannoli dos Sonhos! Casquinhas crocantes e douradas, feitas com ingredientes de alta qualidade, prontas para serem recheadas com seus cremes favoritos e criar sobremesas irresistíveis. Experimente a autêntica tradição siciliana com os Cannoli Samadu!',
    modalSpecs: [
      { label: 'Peso líquido', value: '140g' },
      { label: 'Validade', value: 'Conservar em local seco, fresco e arejado.' },
      { label: 'Praticidade', value: 'Recheie na hora do consumo para preservar o estalo crocante perfeito.' },
    ],
    wholesaleUnits: 'Caixas para cantinas italianas, empórios e pâtisseries',
    shelfLife: '120 dias em embalagem lacrada',
    pairingIdeas: ['Ricota com gotas de chocolate', 'Creme de pistache siciliano', 'Ganache de chocolate meio amargo', 'Creme de baunilha'],
    whatsappText: 'https://wa.me/551145330021?text=Quero%20fazer%20pedido%20de%20Cannoli%20Samadu',
  },
];

export const RECIPES: RecipeItem[] = [
  {
    id: 'cannoli-siciliano',
    title: 'Cannoli siciliano tradicional',
    forProduct: 'Para Cannoli Samadu',
    productId: 'cannoli',
    category: 'doce',
    badge: 'Um clássico italiano!',
    badgeStyle: 'gold',
    description:
      'Ricota de búfala ou ricota fresca batida com açúcar de confeiteiro, gotas de chocolate amargo, raspas de laranja e pistache tostado picado nas pontas.',
    prepTime: '15 min',
    footerLabel: 'Fácil preparo',
    footerIcon: 'star',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuABlDeNBsW6owtF-5o4pNiaWZEdMqXWjU5M3Xwc7cNmDeaeQYqFo45NfawYHnL7uwOe8UEGOkVfEYFRDwGXChLz-GirU2_gNhnhot-sVgOi_PPHF3cCUuBfS27crwVD1YSF1cjR7WLAsiMvWdrhhCGxgLV6_d6D_AFbx_XIyzl4_SMtJvCKeey40A8GZ5LFTR6jbpVC9lWNPiTeu9Gf2Kyq7uaNiSR_rETiNxFHzFdiLAOsOQ4ZsfMBrSce04T8IA_39Aj001e_GN084dY',
    imageAlt:
      'Recheio tradicional italiano de ricota com chocolate amargo e pistache em Cannoli Samadu',
    yieldText: '12 a 15 cannoli bem recheados',
    ingredients: [
      '1 pacote de Cannoli Samadu (140g)',
      '400g de ricota fresca bem drenada (ou ricota de búfala)',
      '120g de açúcar de confeiteiro peneirado',
      '60g de gotas de chocolate meio amargo',
      'Raspas finas de 1 laranja-baía',
      '50g de pistache tostado e picado para finalizar',
    ],
    steps: [
      'Passe a ricota por uma peneira fina ou bata no processador até obter um creme perfeitamente liso e aveludado.',
      'Misture o açúcar de confeiteiro e as raspas de laranja até incorporar por completo.',
      'Adicione as gotas de chocolate e leve à geladeira por 20 minutos para firmar.',
      'Transfira para um saco de confeitar e recheie os Cannoli Samadu pelas duas pontas apenas no momento de servir.',
      'Finalize pressionando as extremidades no pistache picado e polvilhe açúcar de confeiteiro.',
    ],
    chefTip:
      'Para vitrines ou mesas de festa que ficam montadas por mais tempo, pincele uma fina camada de chocolate derretido no interior da casquinha antes de rechear.',
  },
  {
    id: 'salpicao-real',
    title: 'Salpicão real & patê de ervas',
    forProduct: 'Para Barquetes Samadu',
    productId: 'barquetes',
    category: 'salgado',
    badge: 'A clássica barquete!',
    badgeStyle: 'green',
    description:
      'Frango desfiado fino com maçã verde, creme de ricota leve, cenoura ralada e toque de azeite trufado. A barquete mantém a crocância impecável na mesa de canapés.',
    prepTime: '20 min',
    footerLabel: 'Ideal p/ coquetel',
    footerIcon: 'local_bar',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuC87gO0EXxPDgRVSFKrNhRkIScqT3FgnVGwKI-HzZ4rq3iQq0rfotZQ1UzCa_P6BBskKkPa1vDrmbMFByPVvuJ3SXCmh6u61eEmjC2jKMtirkZVNr2W-rk4bg9sh6ZzW83z1mbGi8TIYpqWIcLzaplmPfGZjTJCWlT-8qbCPUMBXaZcgs-ALAuKulOCxY8g-zOtBsf3a5q9AEKbd64ra-vo1Yx7byoFgy3pCL4oykSDktUJh8_2HYP51Lu9DAyxJjua4sA7Ou5v1S30d8c',
    imageAlt:
      'Barquetes Samadu recheadas com salpicão cremoso de frango, ervas finas e microverdes',
    yieldText: '40 barquetes completas (1 pacote)',
    ingredients: [
      '1 pacote de Barquetes Assadas Samadu (40 unidades)',
      '300g de peito de frango cozido e desfiado bem fino',
      '150g de creme de ricota ou maionese artesanal',
      '1 maçã verde picada em cubinhos mínimos (brunoise)',
      '1/2 xícara de cenoura ralada fina e salsinha fresca',
      '1 fio de azeite trufado, sal e pimenta-do-reino a gosto',
    ],
    steps: [
      'Em uma tigela fria, misture o frango desfiado fino com a cenoura e a maçã verde.',
      'Envolva com o creme de ricota e tempere com sal, pimenta e o azeite trufado.',
      'Disponha as Barquetes Assadas Samadu em travessa de ardósia ou porcelana.',
      'Distribua o salpicão com duas colheres pequenas ou bico pitanga largo.',
      'Decore com microverdes ou uma folhinha de salsinha fresca e sirva em seguida.',
    ],
    chefTip:
      'A massa assada da Barquete Samadu suporta recheios cremosos por horas sem perder a estrutura, tornando-a imbatível em recepções e coffee breaks.',
  },
  {
    id: 'doce-de-leite-limao',
    title: 'Doce de leite com limão-siciliano',
    forProduct: 'Para Canudos Samadu',
    productId: 'canudos',
    category: 'doce',
    badge: 'Sabor de infância!',
    badgeStyle: 'rose',
    description:
      'Doce de leite artesanal em ponto cremoso combinado a raspas frescas de limão-siciliano para equilibrar a doçura. Recheie instantes antes de servir aos convidados.',
    prepTime: '10 min',
    footerLabel: 'Preferido dos filhos',
    footerIcon: 'favorite',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuA7iKFTXfJ77xiNZ4XUOWe0L89lxmp1k419FIrAtu6Syik4rKrzcQRB61i9Pesi_Lba_c4WbtR1cEh_IHPGmrD4rHXeR52udQr2pcixVzjrmvFiCz0H2qwBGmS1eod6FLXOH6R5AV1BKcLTi_SRuGqhILqtXs7LUiUReCNphWzNpGj5DvSGtXPAyYF75hT6n0_2SJSAZWoPx7WYyxBIl_eUySIUT3UbJy9oNlAJl33V-twQcmRvtiII5LPp15fhXzV-wDE',
    imageAlt:
      'Canudos fritos Samadu recheados com doce de leite cremoso e raspas de limão-siciliano',
    yieldText: '20 a 24 canudos recheados',
    ingredients: [
      '1 pacote de Canudos Fritos Samadu (160g)',
      '400g de doce de leite pastoso firme',
      '50ml de creme de leite fresco (para acetinar)',
      'Raspas de 2 limões-sicilianos frescos',
      '1 pitada de flor de sal (opcional)',
    ],
    steps: [
      'Misture o doce de leite com o creme de leite até ficar brilhante e fácil de bicar.',
      'Adicione metade das raspas de limão-siciliano e a flor de sal.',
      'Coloque em manga de confeitar com bico liso médio para preencher até o fundo do cone.',
      'Finalize com o restante das raspas frescas de limão na borda do doce de leite.',
    ],
    chefTip:
      'Para festas infantis, substitua as raspas por confeitos coloridos ou amendoim triturado — as crianças comem em duas mordidas sem fazer sujeira!',
  },
];

export const FACTORY_INFO = {
  addressLine1: 'Rua José Artur Savieto 15, Cidade Nova',
  addressLine2: 'Jundiaí / SP • CEP 13219-510',
  phoneDisplay: '(11) 99145-6189',
  hours: 'Seg a Sex: 07h30 às 17h30',
  appointmentNote: 'Não temos loja de fábrica... Só recebemos com horários agendados.',
  whatsappMain: 'https://wa.me/5511991456189',
  whatsappOrders: 'https://wa.me/551145330021',
};
