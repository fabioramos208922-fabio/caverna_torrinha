// Tradução do site: português (original), inglês e espanhol.
// O idioma vem do celular/navegador do visitante (ex.: es-AR → espanhol, en-US → inglês).
// Quem escolher um idioma no topo do site fica com essa escolha nas próximas visitas.
(function () {
  const LANGS = ['pt', 'en', 'es'];
  const STORE = 'torrinha_lang';

  // [português, inglês, espanhol]
  const rows = [
    // Topo e navegação
    ['Pular para o conteúdo', 'Skip to content', 'Saltar al contenido'],
    ['m explorados', 'm explored', 'm explorados'],
    ['Menu claro', 'Light menu', 'Menú claro'],
    ['Menu escuro', 'Dark menu', 'Menú oscuro'],
    ['História', 'History', 'Historia'],
    ['Roteiros', 'Tours', 'Recorridos'],
    ['Visita', 'Visit', 'Visita'],
    ['Localização', 'Location', 'Ubicación'],
    ['Contato', 'Contact', 'Contacto'],
    ['Idioma', 'Language', 'Idioma'],
    // Hero
    ['Caverna Torrinha · Iraquara, Chapada Diamantina, Bahia', 'Torrinha Cave · Iraquara, Chapada Diamantina, Brazil', 'Cueva Torrinha · Iraquara, Chapada Diamantina, Brasil'],
    ['A caverna mais completa do Brasil', 'The most complete cave in Brazil', 'La cueva más completa de Brasil'],
    ['Uma concentração rara de formações naturais, salões amplos e roteiros guiados que revelam por que a Torrinha é referência em espeleoturismo no Brasil.', 'A rare concentration of natural formations, vast chambers and guided tours that show why Torrinha is a benchmark for cave tourism in Brazil.', 'Una rara concentración de formaciones naturales, amplios salones y recorridos guiados que muestran por qué Torrinha es referencia del espeleoturismo en Brasil.'],
    ['Agendar visita pelo WhatsApp', 'Book a visit on WhatsApp', 'Reservar visita por WhatsApp'],
    ['Ver roteiros', 'See tours', 'Ver recorridos'],
    ['14,5 km mapeados', '14.5 km mapped', '14,5 km mapeados'],
    ['2,5 km visitáveis', '2.5 km open to visitors', '2,5 km visitables'],
    ['Guia obrigatório', 'Guide required', 'Guía obligatorio'],
    ['Até 200 visitantes/dia', 'Up to 200 visitors/day', 'Hasta 200 visitantes/día'],
    ['Experiência guiada', 'Guided experience', 'Experiencia guiada'],
    ['Capacete, lanterna e orientação profissional em todos os roteiros.', 'Helmet, flashlight and professional guidance on every tour.', 'Casco, linterna y orientación profesional en todos los recorridos.'],
    ['14,5 km', '14.5 km', '14,5 km'],
    ['mapeados', 'mapped', 'mapeados'],
    ['2,5 km', '2.5 km', '2,5 km'],
    ['acessíveis', 'open to visit', 'visitables'],
    ['visitantes/dia', 'visitors/day', 'visitantes/día'],
    // História
    ['Da descoberta ao mapeamento completo', 'From discovery to full mapping', 'Del descubrimiento al mapeo completo'],
    ['Um percurso marcado por exploração antiga, uma descoberta decisiva em 1992 e o reconhecimento das formações raras que tornaram a caverna conhecida internacionalmente.', 'A story of early exploration, a decisive discovery in 1992 and the recognition of the rare formations that made the cave known worldwide.', 'Una historia de exploración antigua, un descubrimiento decisivo en 1992 y el reconocimiento de las formaciones raras que hicieron famosa a la cueva en todo el mundo.'],
    ['Descoberta em', 'Discovered in', 'Descubierta en'],
    [', explorada inicialmente pelo Capitão José de Fulor até cerca de 600 metros, no trecho hoje conhecido como', ', it was first explored by Captain José de Fulor for about 600 meters, in the section now known as the', ', fue explorada inicialmente por el Capitán José de Fulor hasta unos 600 metros, en el tramo hoy conocido como'],
    ['Roteiro do Capitão', "Captain's Tour", 'Recorrido del Capitán'],
    ['Em', 'In', 'En'],
    [', a espeleóloga francesa Valery Nayon encontrou uma passagem estreita que revelou grandes salões internos e permitiu mapear o restante da caverna.', ', French speleologist Valery Nayon found a narrow passage that revealed large inner chambers and made it possible to map the rest of the cave.', ', la espeleóloga francesa Valery Nayon encontró un paso estrecho que reveló grandes salones internos y permitió mapear el resto de la cueva.'],
    ['Hoje são', 'Today there are', 'Hoy son'],
    [', com', ', with', ', con'],
    ['2,5 km acessíveis', '2.5 km open', '2,5 km accesibles'],
    ['à visitação, dentro da APA Marimbus-Iraquara, ao norte do Parque Nacional da Chapada Diamantina.', 'to visitors, inside the Marimbus-Iraquara Environmental Protection Area, north of Chapada Diamantina National Park.', 'a la visita, dentro del Área de Protección Ambiental Marimbus-Iraquara, al norte del Parque Nacional de la Chapada Diamantina.'],
    ['Proteção ambiental', 'Environmental protection', 'Protección ambiental'],
    ['Base turística', 'Tourist base', 'Base turística'],
    ['Referência regional', 'Regional landmark', 'Referencia regional'],
    // Formações
    ['Formações', 'Formations', 'Formaciones'],
    ['O que torna a Torrinha única', 'What makes Torrinha unique', 'Lo que hace única a Torrinha'],
    ['Descubra as formações que tornam a visita à Torrinha uma experiência única.', 'Discover the formations that make a visit to Torrinha a unique experience.', 'Descubra las formaciones que hacen de la visita a Torrinha una experiencia única.'],
    ['Rara', 'Rare', 'Rara'],
    ['Flor de aragonita', 'Aragonite flower', 'Flor de aragonita'],
    ['Uma das maiores pétalas do mundo e a terceira maior flor de aragonita já registrada, com presença marcante em salões de destaque.', "One of the largest petals in the world and the third largest aragonite flower ever recorded, a highlight of the cave's main chambers.", 'Uno de los pétalos más grandes del mundo y la tercera flor de aragonita más grande registrada, presente en los salones más destacados.'],
    ['Gigante', 'Giant', 'Gigante'],
    ['Agulhas de gipsita', 'Gypsum needles', 'Agujas de yeso'],
    ['No passeio, você vê de perto agulhas de gipsita naturais, uma formação rara. A caverna também guarda agulhas de quase 70 cm, em área preservada e fechada ao público.', 'On the tour you see natural gypsum needles up close, a rare formation. The cave also holds needles of almost 70 cm, in a protected area closed to the public.', 'En el recorrido verá de cerca agujas de yeso naturales, una formación rara. La cueva también guarda agujas de casi 70 cm, en un área preservada y cerrada al público.'],
    ['Surpreendente', 'Surprising', 'Sorprendente'],
    ['Helictites e flores', 'Helictites and flowers', 'Helictitas y flores'],
    ['Estruturas que crescem em direções improváveis e criam um desenho quase escultórico em meio às galerias.', 'Structures that grow in unlikely directions, creating almost sculptural shapes along the galleries.', 'Estructuras que crecen en direcciones improbables y crean un diseño casi escultórico en las galerías.'],
    ['Cartão-postal', 'Postcard view', 'Postal'],
    ['Réplica do Morro do Pai Inácio', 'Replica of Morro do Pai Inácio', 'Réplica del Morro do Pai Inácio'],
    ['Além de estalactites, estalagmites, colunas, cortinas, cabelo de anjo e bolhas de calcita, o passeio inclui essa formação simbólica da Chapada.', "Besides stalactites, stalagmites, columns, curtains, angel hair and calcite bubbles, the tour includes this formation that mirrors the Chapada's iconic hill.", 'Además de estalactitas, estalagmitas, columnas, cortinas, cabello de ángel y burbujas de calcita, el recorrido incluye esta formación símbolo de la Chapada.'],
    // Roteiros
    ['Quatro formas de explorar a caverna', 'Four ways to explore the cave', 'Cuatro formas de explorar la cueva'],
    ['Compare os roteiros e escolha o que combina com seu tempo e disposição.', 'Compare the tours and choose the one that fits your time and fitness.', 'Compare los recorridos y elija el que mejor se adapte a su tiempo y condición física.'],
    ['O mais curto e antigo, com estalactites, estalagmites, colunas e cortinas. Descoberto pelo Capitão José de Fulor.', 'The shortest and oldest, with stalactites, stalagmites, columns and curtains. Discovered by Captain José de Fulor.', 'El más corto y antiguo, con estalactitas, estalagmitas, columnas y cortinas. Descubierto por el Capitán José de Fulor.'],
    ['Acesso a pé: cerca de 700 m', 'Walking distance: about 700 m', 'Recorrido a pie: unos 700 m'],
    ['Duração média: 1h', 'Average duration: 1 h', 'Duración media: 1 h'],
    ['Esforço: leve', 'Effort: easy', 'Esfuerzo: leve'],
    ['Valor por pessoa:', 'Price per person:', 'Precio por persona:'],
    ['Reservar este roteiro no WhatsApp', 'Book this tour on WhatsApp', 'Reservar este recorrido por WhatsApp'],
    ['Ideal para primeira visita', 'Great for a first visit', 'Ideal para la primera visita'],
    ['Trecho histórico', 'Historic section', 'Tramo histórico'],
    ['Foco nas formações raras, como flores de aragonita, helictites e agulhas de gipsita.', 'Focused on rare formations such as aragonite flowers, helictites and gypsum needles.', 'Enfocado en las formaciones raras, como flores de aragonita, helictitas y agujas de yeso.'],
    ['Acesso a pé: cerca de 1,2 km', 'Walking distance: about 1.2 km', 'Recorrido a pie: unos 1,2 km'],
    ['Duração média: 1h30', 'Average duration: 1 h 30 min', 'Duración media: 1 h 30 min'],
    ['Esforço: moderado', 'Effort: moderate', 'Esfuerzo: moderado'],
    ['Formações raras', 'Rare formations', 'Formaciones raras'],
    ['Mais fotogênico', 'Most photogenic', 'El más fotogénico'],
    ['Inclui a bolha de calcita com flor de aragonita dentro, o Salão dos Vulcões, helictite com flor na ponta e a réplica do Morro do Pai Inácio.', 'Includes the calcite bubble with an aragonite flower inside, the Hall of Volcanoes, a helictite with a flower at its tip and the replica of Morro do Pai Inácio.', 'Incluye la burbuja de calcita con una flor de aragonita dentro, el Salón de los Volcanes, una helictita con flor en la punta y la réplica del Morro do Pai Inácio.'],
    ['Acesso: cerca de 2,0 km', 'Distance: about 2.0 km', 'Recorrido: unos 2,0 km'],
    ['Duração média: 1h40min', 'Average duration: 1 h 40 min', 'Duración media: 1 h 40 min'],
    ['Esforço: Moderado', 'Effort: moderate', 'Esfuerzo: moderado'],
    ['Para quem quer detalhes', 'For detail lovers', 'Para quien busca detalles'],
    ['Salões internos', 'Inner chambers', 'Salones internos'],
    ['Reúne todos os roteiros anteriores e entrega a experiência mais ampla da Torrinha.', 'Combines all the previous tours for the most complete Torrinha experience.', 'Reúne todos los recorridos anteriores y ofrece la experiencia más amplia de Torrinha.'],
    ['Acesso: cerca de 3,0 km', 'Distance: about 3.0 km', 'Recorrido: unos 3,0 km'],
    ['Duração: até 2h30', 'Duration: up to 2 h 30 min', 'Duración: hasta 2 h 30 min'],
    ['Esforço: moderado a avançado', 'Effort: moderate to hard', 'Esfuerzo: moderado a avanzado'],
    ['Visão total da caverna', 'See the whole cave', 'Visión total de la cueva'],
    ['Melhor imersão', 'Deepest immersion', 'Mayor inmersión'],
    // Tabela de preços 2027
    ['Roteiros e preços', 'Tours and prices', 'Recorridos y precios'],
    ['Reservar no WhatsApp', 'Book on WhatsApp', 'Reservar por WhatsApp'],
    ['Ver detalhes', 'See details', 'Ver detalles'],
    ['Reservar', 'Book', 'Reservar'],
    ['Distância:', 'Distance:', 'Distancia:'],
    ['Duração:', 'Duration:', 'Duración:'],
    ['Esforço:', 'Effort:', 'Esfuerzo:'],
    ['1,2 km', '1.2 km', '1,2 km'],
    ['Roteiro Descoberta', 'Discovery Tour', 'Recorrido Descubrimiento'],
    ['Descoberta', 'Discovery', 'Descubrimiento'],
    ['O primeiro contato com a caverna', 'Your first contact with the cave', 'El primer contacto con la cueva'],
    ['Ideal para quem tem pouco tempo, mas quer viver uma experiência subterrânea e conhecer a grandiosidade da Torrinha.', 'Ideal if you are short on time but want an underground experience and a taste of the grandeur of Torrinha.', 'Ideal para quien tiene poco tiempo, pero quiere vivir una experiencia subterránea y conocer la grandiosidad de Torrinha.'],
    ['Roteiro Joias', 'Jewels Tour', 'Recorrido Joyas'],
    ['Joias', 'Jewels', 'Joyas'],
    ['As raridades da Torrinha', 'The rare treasures of Torrinha', 'Las rarezas de Torrinha'],
    ['Para contemplar raridades como agulhas de gipsita e flores, formações especiais que tornam a caverna extraordinária.', 'See rarities such as gypsum needles and flowers, special formations that make the cave extraordinary.', 'Para contemplar rarezas como agujas de yeso y flores, formaciones especiales que hacen extraordinaria a la cueva.'],
    ['Roteiro Diferencial Torrinha', 'Torrinha Signature Tour', 'Recorrido Diferencial Torrinha'],
    ['Diferencial Torrinha', 'Torrinha Signature', 'Diferencial Torrinha'],
    ['A experiência mágica e surpreendente', 'The magical, surprising experience', 'La experiencia mágica y sorprendente'],
    ['Para quem busca o que torna a Torrinha única, com formações e ambientes que vão muito além de uma visita convencional.', 'For those seeking what makes Torrinha unique, with formations and chambers far beyond a conventional visit.', 'Para quien busca lo que hace única a Torrinha, con formaciones y ambientes que van mucho más allá de una visita convencional.'],
    ['Roteiro Raridades', 'Rarities Tour', 'Recorrido Rarezas'],
    ['Raridades', 'Rarities', 'Rarezas'],
    ['Viva a Torrinha por completo', 'Experience all of Torrinha', 'Viva Torrinha por completo'],
    ['Para quem não quer deixar nada para trás: a experiência mais completa, com as formações mais especiais e surpreendentes.', 'For those who want to miss nothing: the most complete experience, with the most special and surprising formations.', 'Para quien no quiere dejar nada atrás: la experiencia más completa, con las formaciones más especiales y sorprendentes.'],
    ['Tabela de preços', 'Price list', 'Tabla de precios'],
    ['Experiência', 'Experience', 'Experiencia'],
    ['Para viver o quê?', 'What will you experience?', '¿Qué va a vivir?'],
    ['Individual', 'Individual', 'Individual'],
    ['Família', 'Family', 'Familia'],
    ['Grupos', 'Groups', 'Grupos'],
    ['Grupos e excursões', 'Groups and excursions', 'Grupos y excursiones'],
    ['1 pessoa', '1 person', '1 persona'],
    ['+10 pessoas', 'Over 10 people', '+10 personas'],
    ['2 a 10 pessoas', '2 to 10 people', '2 a 10 personas'],
    ['Mais de 10 pessoas', 'More than 10 people', 'Más de 10 personas'],
    ['Valores por pessoa. Família: de 2 a 10 pessoas. Grupos e excursões: mais de 10 pessoas.', 'Prices per person in Brazilian reais (BRL). Family: 2 to 10 people. Groups and excursions: more than 10 people.', 'Precios por persona en reales (BRL). Familia: de 2 a 10 personas. Grupos y excursiones: más de 10 personas.'],
    ['Valor individual:', 'Individual price:', 'Precio individual:'],
    ['Valor individual', 'Individual price', 'Precio individual'],
    ['Família (2 a 10):', 'Family (2 to 10):', 'Familia (2 a 10):'],
    ['Grupos (mais de 10):', 'Groups (more than 10):', 'Grupos (más de 10):'],
    ['Família, 2 a 10 (por pessoa)', 'Family, 2 to 10 (per person)', 'Familia, 2 a 10 (por persona)'],
    ['Grupos, mais de 10 (por pessoa)', 'Groups, more than 10 (per person)', 'Grupos, más de 10 (por persona)'],
    ['R$ 40,00', 'R$ 40.00 (BRL)', 'R$ 40,00 (reales)'],
    ['R$ 50,00', 'R$ 50.00 (BRL)', 'R$ 50,00 (reales)'],
    ['R$ 55,00', 'R$ 55.00 (BRL)', 'R$ 55,00 (reales)'],
    ['R$ 80,00', 'R$ 80.00 (BRL)', 'R$ 80,00 (reales)'],
    ['R$ 90,00', 'R$ 90.00 (BRL)', 'R$ 90,00 (reales)'],
    ['R$ 100,00', 'R$ 100.00 (BRL)', 'R$ 100,00 (reales)'],
    ['R$ 110,00', 'R$ 110.00 (BRL)', 'R$ 110,00 (reales)'],
    ['R$ 120,00', 'R$ 120.00 (BRL)', 'R$ 120,00 (reales)'],
    ['R$ 150,00', 'R$ 150.00 (BRL)', 'R$ 150,00 (reales)'],
    ['R$ 170,00', 'R$ 170.00 (BRL)', 'R$ 170,00 (reales)'],
    ['R$ 200,00', 'R$ 200.00 (BRL)', 'R$ 200,00 (reales)'],
    // Visitação
    ['Visitação', 'Visiting', 'Visitas'],
    ['Informações práticas para planejar o passeio', 'Practical information to plan your trip', 'Información práctica para planificar el paseo'],
    ['Confira os principais detalhes para planejar sua visita.', 'Check the main details to plan your visit.', 'Consulte los principales detalles para planificar su visita.'],
    ['Funcionamento', 'Opening hours', 'Horario'],
    ['Todos os dias, das 8h às 17h.', 'Every day, from 8 am to 5 pm.', 'Todos los días, de 8:00 a 17:00.'],
    ['Reservas', 'Bookings', 'Reservas'],
    ['Não obrigatórias, exceto para grupos grandes ou alta temporada.', 'Not required, except for large groups or high season.', 'No son obligatorias, excepto para grupos grandes o temporada alta.'],
    ['Preços', 'Prices', 'Precios'],
    ['De R$ 55 a R$ 200 por pessoa no valor individual, com preço menor para famílias e grupos.', 'From R$ 55 to R$ 200 (BRL) per person at the individual rate, with lower prices for families and groups.', 'De R$ 55 a R$ 200 (reales) por persona en la tarifa individual, con precio menor para familias y grupos.'],
    ['Segurança', 'Safety', 'Seguridad'],
    ['Guia obrigatório, capacete e lanterna fornecidos, saídas sinalizadas e equipe treinada.', 'Guide required, helmet and flashlight provided, marked exits and a trained team.', 'Guía obligatorio, casco y linterna incluidos, salidas señalizadas y equipo capacitado.'],
    ['Acessibilidade', 'Accessibility', 'Accesibilidad'],
    ['Terreno irregular e escadas; pode ter limitação para mobilidade reduzida.', 'Uneven ground and stairs; may be difficult for people with reduced mobility.', 'Terreno irregular y escaleras; puede ser limitado para personas con movilidad reducida.'],
    ['Levar', 'What to bring', 'Qué llevar'],
    ['Apenas água durante o passeio, para preservar as formações.', 'Only water during the tour, to protect the formations.', 'Solo agua durante el paseo, para preservar las formaciones.'],
    ['Crianças', 'Children', 'Niños'],
    ['Devem estar acompanhadas de um adulto responsável durante toda a visita.', 'Must be accompanied by a responsible adult throughout the visit.', 'Deben estar acompañados por un adulto responsable durante toda la visita.'],
    ['Clima interno', 'Inside the cave', 'Clima interior'],
    ['A caverna mantém temperatura mais estável que a área externa, o que ajuda no conforto da visita guiada.', 'The cave keeps a more stable temperature than outside, which makes the guided visit more comfortable.', 'La cueva mantiene una temperatura más estable que el exterior, lo que hace más cómoda la visita guiada.'],
    ['Dica prática:', 'Tip:', 'Consejo:'],
    ['reserve um horário que permita chegar com antecedência, vestir calçado fechado e manter as mãos livres durante o percurso.', 'choose a time that lets you arrive early, wear closed shoes and keep your hands free during the tour.', 'elija un horario que le permita llegar con anticipación, use calzado cerrado y mantenga las manos libres durante el recorrido.'],
    // Galeria
    ['Galeria', 'Gallery', 'Galería'],
    ['Conheça a Caverna Torrinha por dentro', 'See Torrinha Cave from the inside', 'Conozca la Cueva Torrinha por dentro'],
    ['Veja algumas das formações e dos salões que fazem da Torrinha uma experiência única na Chapada Diamantina.', 'See some of the formations and chambers that make Torrinha a unique experience in Chapada Diamantina.', 'Vea algunas de las formaciones y salones que hacen de Torrinha una experiencia única en la Chapada Diamantina.'],
    // Depoimentos
    ['Depoimentos', 'Reviews', 'Opiniones'],
    ['Impressões de visitantes', 'What visitors say', 'Lo que dicen los visitantes'],
    ['"Caverna Torrinha é um dos meus lugares prediletos, um lugar de paz, aconchego e leveza! Uma conexão incrível com a natureza."', '"Torrinha Cave is one of my favorite places, a place of peace, comfort and lightness! An amazing connection with nature."', '"La Cueva Torrinha es uno de mis lugares favoritos, ¡un lugar de paz, calidez y ligereza! Una conexión increíble con la naturaleza."'],
    ['"Foi uma experiência maravilhosa conhecer a gruta da Torrinha, guia gentil, atencioso e paciente, com muito conhecimento sobre o local."', '"Visiting Torrinha was a wonderful experience; the guide was kind, attentive and patient, with great knowledge of the place."', '"Fue una experiencia maravillosa conocer la gruta de Torrinha; guía amable, atento y paciente, con mucho conocimiento del lugar."'],
    ['"Em meio à escuridão total, com faroletes iluminando o caminho, senti como se estivesse realmente explorando as profundezas da Terra."', '"In total darkness, with headlamps lighting the way, I felt like I was really exploring the depths of the Earth."', '"En medio de la oscuridad total, con linternas iluminando el camino, sentí que realmente estaba explorando las profundidades de la Tierra."'],
    ['"A organização da visita foi ótima e o roteiro completo entrega muita informação sem ficar cansativo."', '"The visit was very well organized, and the full tour gives you a lot of information without getting tiring."', '"La organización de la visita fue excelente y el recorrido completo ofrece mucha información sin volverse cansador."'],
    ['Visitante, Chapada Diamantina', 'Visitor, Chapada Diamantina', 'Visitante, Chapada Diamantina'],
    ['"Uma experiência incrível, com uma guia que explicou muito bem os detalhes e as curiosidades da caverna."', '"An incredible experience, with a guide who explained the details and curiosities of the cave very well."', '"Una experiencia increíble, con una guía que explicó muy bien los detalles y curiosidades de la cueva."'],
    ['"Local sensacional, com atendimento atencioso, boa estrutura e guias acompanhando tudo com cuidado."', '"An amazing place, with attentive service, good facilities and guides looking after everything carefully."', '"Un lugar sensacional, con atención esmerada, buena estructura y guías que acompañan todo con cuidado."'],
    ['"Um lugar especial e pouco divulgado, que vale a visita para quem quer conhecer a região por conta própria."', '"A special, little-known place, well worth a visit for anyone exploring the region on their own."', '"Un lugar especial y poco conocido, que vale la visita para quien quiere recorrer la región por su cuenta."'],
    // FAQ
    ['Perguntas frequentes', 'Frequently asked questions', 'Preguntas frecuentes'],
    ['Existe restrição para visitar a caverna?', 'Are there any restrictions to visit the cave?', '¿Hay alguna restricción para visitar la cueva?'],
    ['Sim. O terreno irregular e as escadas podem limitar pessoas com mobilidade reduzida, e crianças devem estar acompanhadas de um adulto responsável.', 'Yes. Uneven ground and stairs may limit people with reduced mobility, and children must be accompanied by a responsible adult.', 'Sí. El terreno irregular y las escaleras pueden limitar a personas con movilidad reducida, y los niños deben estar acompañados por un adulto responsable.'],
    ['A caverna é ventilada / dá para fazer com claustrofobia?', 'Is the cave ventilated? Can I go if I am claustrophobic?', '¿La cueva es ventilada? ¿Se puede hacer con claustrofobia?'],
    ['A experiência é orientada por guia e a equipe é treinada para apoiar visitantes com claustrofobia. O conforto varia conforme o roteiro escolhido.', 'The visit is led by a guide, and the team is trained to support visitors with claustrophobia. Comfort varies depending on the tour you choose.', 'La visita es guiada y el equipo está capacitado para apoyar a visitantes con claustrofobia. La comodidad varía según el recorrido elegido.'],
    ['O que é permitido levar durante a visita?', 'What can I bring on the visit?', '¿Qué se puede llevar durante la visita?'],
    ['Recomendado levar apenas água, para preservar as formações e manter o percurso mais seguro.', 'We recommend bringing only water, to protect the formations and keep the route safer.', 'Se recomienda llevar solo agua, para preservar las formaciones y mantener el recorrido más seguro.'],
    ['O que fazer em caso de emergência?', 'What should I do in an emergency?', '¿Qué hacer en caso de emergencia?'],
    ['Siga imediatamente as orientações do guia e da equipe local; as saídas de emergência são sinalizadas.', 'Follow the instructions of the guide and local team immediately; emergency exits are marked.', 'Siga de inmediato las indicaciones del guía y del equipo local; las salidas de emergencia están señalizadas.'],
    ['Dá para combinar com outras cavernas no mesmo dia?', 'Can I combine it with other caves on the same day?', '¿Se puede combinar con otras cuevas el mismo día?'],
    ['Sim, dependendo do roteiro e do tempo disponível, é possível combinar com outros atrativos da Chapada, como Lapa Doce e Pratinha.', 'Yes, depending on the tour and your time, you can combine it with other Chapada attractions such as Lapa Doce and Pratinha.', 'Sí, según el recorrido y el tiempo disponible, se puede combinar con otros atractivos de la Chapada, como Lapa Doce y Pratinha.'],
    // Localização
    ['Onde fica a Torrinha', 'Where Torrinha is', 'Dónde queda Torrinha'],
    ['Caverna Torrinha, zona rural de Iraquara, Chapada Diamantina, Bahia, a cerca de 64 km de Lençóis.', 'Torrinha Cave, rural area of Iraquara, Chapada Diamantina, Bahia, Brazil, about 64 km from Lençóis.', 'Cueva Torrinha, zona rural de Iraquara, Chapada Diamantina, Bahía, Brasil, a unos 64 km de Lençóis.'],
    ['Endereço resumido:', 'Address:', 'Dirección:'],
    ['Caverna Torrinha, Iraquara - BA', 'Torrinha Cave, Iraquara, Bahia, Brazil', 'Cueva Torrinha, Iraquara, Bahía, Brasil'],
    ['Referências:', 'Directions:', 'Referencias:'],
    ['15 km do centro de Iraquara e 1 km da BA-122.', '15 km from downtown Iraquara and 1 km from highway BA-122.', 'A 15 km del centro de Iraquara y a 1 km de la carretera BA-122.'],
    ['Estrutura:', 'Facilities:', 'Estructura:'],
    ['recepção, restaurante, cafeteria com vista para o paredão, pizzaria planejada e pousada em construção.', 'reception, restaurant, café overlooking the cliff, a planned pizzeria and a guesthouse under construction.', 'recepción, restaurante, cafetería con vista al paredón, pizzería en proyecto y posada en construcción.'],
    ['Distância de Lençóis:', 'Distance from Lençóis:', 'Distancia desde Lençóis:'],
    ['cerca de 64 km, o que facilita combinar com outros atrativos da Chapada Diamantina.', 'about 64 km, which makes it easy to combine with other Chapada Diamantina attractions.', 'unos 64 km, lo que facilita combinarla con otros atractivos de la Chapada Diamantina.'],
    ['Vídeos', 'Videos', 'Videos'],
    ['Apresentação da Torrinha', 'Meet Torrinha', 'Conozca Torrinha'],
    ['Veja vídeos da caverna e conheça melhor a experiência antes de chegar.', 'Watch videos of the cave and get to know the experience before you arrive.', 'Vea videos de la cueva y conozca mejor la experiencia antes de llegar.'],
    ['Seu navegador não suporta vídeo HTML5.', 'Your browser does not support HTML5 video.', 'Su navegador no admite video HTML5.'],
    ['Vídeo explicativo', 'Introduction video', 'Video explicativo'],
    ['Conteúdo de apresentação para contextualizar a visita e mostrar os principais pontos da Torrinha.', 'An introduction that sets the scene for the visit and shows the main highlights of Torrinha.', 'Presentación para contextualizar la visita y mostrar los principales puntos de Torrinha.'],
    ['Vídeo da Torrinha', 'Torrinha video', 'Video de Torrinha'],
    ['Registro visual do local para reforçar o que o visitante encontra no passeio e na paisagem da região.', 'Footage of the site showing what you will find on the tour and in the surrounding landscape.', 'Registro visual del lugar que muestra lo que el visitante encuentra en el paseo y en el paisaje de la región.'],
    ['Um pouco sobre a nossa caverna', 'A little about our cave', 'Un poco sobre nuestra cueva'],
    ['Material adicional para ampliar a apresentação da Torrinha e incluir mais uma referência visual do local.', 'More footage to show you Torrinha in greater detail.', 'Material adicional para conocer Torrinha con más detalle.'],
    // Contato
    ['Fale com a equipe', 'Talk to our team', 'Hable con el equipo'],
    ['Nome', 'Name', 'Nombre'],
    ['E-mail (opcional)', 'Email (optional)', 'Correo electrónico (opcional)'],
    ['Telefone (opcional)', 'Phone (optional)', 'Teléfono (opcional)'],
    ['Mensagem', 'Message', 'Mensaje'],
    ['Fale conosco pelo WhatsApp', 'Message us on WhatsApp', 'Escríbanos por WhatsApp'],
    ['Telefone:', 'Phone:', 'Teléfono:'],
    ['Atendimento:', 'Help:', 'Atención:'],
    ['ideal para tirar dúvidas sobre roteiro, duração, grupos e melhor horário de visita.', 'ask us about tours, duration, groups and the best time to visit.', 'consúltenos sobre recorridos, duración, grupos y el mejor horario de visita.'],
    ['Caverna Torrinha, Iraquara - BA. Horário: todos os dias, das 8h às 17h.', 'Torrinha Cave, Iraquara, Bahia, Brazil. Open every day, 8 am to 5 pm.', 'Cueva Torrinha, Iraquara, Bahía, Brasil. Abierto todos los días, de 8:00 a 17:00.'],
    ['Ligar para (75) 99817-3833', 'Call +55 75 99817-3833', 'Llamar al +55 75 99817-3833'],
    ['Política de Privacidade', 'Privacy Policy', 'Política de Privacidad'],
    ['Termos de Serviço', 'Terms of Service', 'Términos de Servicio'],
    ['Planejar minha visita no WhatsApp', 'Plan my visit on WhatsApp', 'Planificar mi visita por WhatsApp'],
    // Atendimento virtual, foto ampliada, roteiro e cookies
    ['Atendimento virtual', 'Virtual assistant', 'Asistente virtual'],
    ['Sobre a Caverna Torrinha', 'About Torrinha Cave', 'Sobre la Cueva Torrinha'],
    ['Olá! Posso ajudar com dúvidas sobre roteiros, horários, preços, localização e visitação.', 'Hi! I can help with questions about tours, opening hours, prices, location and visits.', '¡Hola! Puedo ayudar con dudas sobre recorridos, horarios, precios, ubicación y visitas.'],
    ['Digite sua pergunta', 'Type your question', 'Escriba su pregunta'],
    ['Digite sua pergunta…', 'Type your question…', 'Escriba su pregunta…'],
    ['Enviar', 'Send', 'Enviar'],
    ['Enviar pergunta', 'Send question', 'Enviar pregunta'],
    ['Imagem selecionada', 'Selected image', 'Imagen seleccionada'],
    ['Use as setas para navegar entre as imagens da galeria.', 'Use the arrows to browse the gallery.', 'Use las flechas para navegar por la galería.'],
    ['Detalhe', 'Detail', 'Detalle'],
    ['Foto ampliada', 'Enlarged photo', 'Foto ampliada'],
    ['Clique fora da imagem ou aperte Esc para fechar.', 'Click outside the image or press Esc to close.', 'Haga clic fuera de la imagen o presione Esc para cerrar.'],
    ['Use as setas para ir para a próxima ou anterior.', 'Use the arrows to go to the next or previous photo.', 'Use las flechas para ir a la siguiente o a la anterior.'],
    ['Imagem {n} de {total}', 'Image {n} of {total}', 'Imagen {n} de {total}'],
    ['Roteiro', 'Tour', 'Recorrido'],
    ['Detalhes do roteiro', 'Tour details', 'Detalles del recorrido'],
    ['Usamos cookies de análise para entender o uso do site e melhorar sua experiência.', 'We use analytics cookies to understand how the site is used and improve your experience.', 'Usamos cookies de análisis para entender el uso del sitio y mejorar su experiencia.'],
    ['Saiba mais', 'Learn more', 'Más información'],
    ['Aceitar', 'Accept', 'Aceptar'],
    ['Recusar', 'Decline', 'Rechazar'],
    // Textos de acessibilidade e fotos
    ['Logo da Caverna Torrinha', 'Torrinha Cave logo', 'Logo de la Cueva Torrinha'],
    ['Alternar menu entre claro e escuro', 'Switch menu between light and dark', 'Cambiar el menú entre claro y oscuro'],
    ['Redes sociais', 'Social media', 'Redes sociales'],
    ['Instagram da Caverna Torrinha', 'Torrinha Cave on Instagram', 'Instagram de la Cueva Torrinha'],
    ['Facebook da Caverna Torrinha', 'Torrinha Cave on Facebook', 'Facebook de la Cueva Torrinha'],
    ['Navegação principal', 'Main navigation', 'Navegación principal'],
    ['Escolher idioma', 'Choose language', 'Elegir idioma'],
    ['Imagem ilustrativa da caverna', 'Illustrative image of the cave', 'Imagen ilustrativa de la cueva'],
    ['Réplica natural do Morro do Pai Inácio na Caverna Torrinha', 'Natural replica of Morro do Pai Inácio inside Torrinha Cave', 'Réplica natural del Morro do Pai Inácio en la Cueva Torrinha'],
    ['Abrir imagem do Salão principal em tela cheia', 'Open the main chamber photo in full screen', 'Abrir la foto del salón principal en pantalla completa'],
    ['Salão principal da Caverna Torrinha', 'Main chamber of Torrinha Cave', 'Salón principal de la Cueva Torrinha'],
    ['Abrir imagem das formações raras em tela cheia', 'Open the rare formations photo in full screen', 'Abrir la foto de las formaciones raras en pantalla completa'],
    ['Formações raras da Caverna Torrinha', 'Rare formations of Torrinha Cave', 'Formaciones raras de la Cueva Torrinha'],
    ['Abrir imagem do interior iluminado em tela cheia', 'Open the lit interior photo in full screen', 'Abrir la foto del interior iluminado en pantalla completa'],
    ['Interior iluminado da Caverna Torrinha', 'Lit interior of Torrinha Cave', 'Interior iluminado de la Cueva Torrinha'],
    ['Abrir imagem da flor em tela cheia', 'Open the flower photo in full screen', 'Abrir la foto de la flor en pantalla completa'],
    ['Flor de aragonita da Caverna Torrinha', 'Aragonite flower in Torrinha Cave', 'Flor de aragonita de la Cueva Torrinha'],
    ['Abrir imagem das agulhas em tela cheia', 'Open the needles photo in full screen', 'Abrir la foto de las agujas en pantalla completa'],
    ['Agulhas de gipsita da Caverna Torrinha', 'Gypsum needles in Torrinha Cave', 'Agujas de yeso de la Cueva Torrinha'],
    ['Abrir imagem da bolha em tela cheia', 'Open the bubble photo in full screen', 'Abrir la foto de la burbuja en pantalla completa'],
    ['Bolha de calcita da Caverna Torrinha', 'Calcite bubble in Torrinha Cave', 'Burbuja de calcita de la Cueva Torrinha'],
    ['Abrir imagem da cavidade em tela cheia', 'Open the cavity photo in full screen', 'Abrir la foto de la cavidad en pantalla completa'],
    ['Cavidade da Caverna Torrinha', 'Cavity in Torrinha Cave', 'Cavidad de la Cueva Torrinha'],
    ['Abrir imagem dos cristais em tela cheia', 'Open the crystals photo in full screen', 'Abrir la foto de los cristales en pantalla completa'],
    ['Cristais da Caverna Torrinha', 'Crystals in Torrinha Cave', 'Cristales de la Cueva Torrinha'],
    ['Abrir detalhe das formações rochosas em tela cheia', 'Open the rock formations photo in full screen', 'Abrir la foto de las formaciones rocosas en pantalla completa'],
    ['Detalhe das formações rochosas da Caverna Torrinha', 'Detail of the rock formations in Torrinha Cave', 'Detalle de las formaciones rocosas de la Cueva Torrinha'],
    ['Mapa da Caverna Torrinha', 'Map of Torrinha Cave', 'Mapa de la Cueva Torrinha'],
    ['Falar no WhatsApp', 'Chat on WhatsApp', 'Hablar por WhatsApp'],
    ['Fechar atendimento virtual', 'Close virtual assistant', 'Cerrar asistente virtual'],
    ['Abrir atendimento virtual', 'Open virtual assistant', 'Abrir asistente virtual'],
    ['Fechar imagem', 'Close image', 'Cerrar imagen'],
    ['Imagem anterior', 'Previous image', 'Imagen anterior'],
    ['Próxima imagem', 'Next image', 'Imagen siguiente'],
    ['Fechar detalhes', 'Close details', 'Cerrar detalles'],
    ['Preferências de cookies', 'Cookie preferences', 'Preferencias de cookies'],
    // Mensagens prontas do WhatsApp
    ['Olá! Vim pelo site da Caverna Torrinha e quero agendar uma visita. Quais são os roteiros e os valores?', 'Hi! I found you through the Torrinha Cave website and would like to book a visit. What tours do you have and how much are they?', '¡Hola! Vengo del sitio de la Cueva Torrinha y quiero reservar una visita. ¿Cuáles son los recorridos y los precios?'],
    ['Olá! Vim pelo site da Caverna Torrinha e estou planejando uma visita. Pode me explicar os roteiros e os valores?', 'Hi! I found you through the Torrinha Cave website and am planning a visit. Can you tell me about the tours and prices?', '¡Hola! Vengo del sitio de la Cueva Torrinha y estoy planificando una visita. ¿Me puede explicar los recorridos y los precios?'],
    ['Olá! Vim pelo site da Caverna Torrinha e tenho uma dúvida sobre a visita.', 'Hi! I found you through the Torrinha Cave website and have a question about the visit.', '¡Hola! Vengo del sitio de la Cueva Torrinha y tengo una duda sobre la visita.'],
    ['Olá! Vim pelo site da Caverna Torrinha e gostaria de saber mais informações sobre o {rota}.', 'Hi! I found you through the Torrinha Cave website and would like more information about the {rota}.', '¡Hola! Vengo del sitio de la Cueva Torrinha y me gustaría saber más información sobre el {rota}.'],
    ['Olá, vim pelo site da Caverna Torrinha.', 'Hi, I found you through the Torrinha Cave website.', 'Hola, vengo del sitio de la Cueva Torrinha.'],
    ['Acesso', 'Distance', 'Recorrido'],
    ['Acesso a pé', 'Walking distance', 'Recorrido a pie'],
    ['Duração', 'Duration', 'Duración'],
    ['Valor', 'Price', 'Precio'],
    ['Valor por pessoa', 'Price per person', 'Precio por persona'],
    ['Esforço', 'Effort', 'Esfuerzo'],
    ['Perfil', 'Best for', 'Perfil'],
    ['Destaque', 'Highlight', 'Destacado'],
    ['Telefone', 'Phone', 'Teléfono'],
    ['E-mail', 'Email', 'Correo electrónico'],
    // Detalhes dos roteiros (janela que abre ao tocar no cartão)
    ['O percurso mais histórico', 'The most historic route', 'El recorrido más histórico'],
    ['Esse é o roteiro ideal para quem quer sentir a origem da exploração da Torrinha, com caminhada mais curta e leitura clara das formações clássicas.', 'The ideal tour if you want to feel where the exploration of Torrinha began, with a shorter walk and a clear view of the classic formations.', 'Es el recorrido ideal para sentir el origen de la exploración de Torrinha, con una caminata más corta y una lectura clara de las formaciones clásicas.'],
    ['Cerca de 700 m', 'About 700 m', 'Unos 700 m'],
    ['Aproximadamente 1h', 'About 1 h', 'Aproximadamente 1 h'],
    ['Leve', 'Easy', 'Leve'],
    ['Primeira visita', 'First visit', 'Primera visita'],
    ['Pontos fortes: estalactites, estalagmites, colunas e cortinas. Ótimo para uma visita introdutória sem perder a atmosfera da caverna.', 'Highlights: stalactites, stalagmites, columns and curtains. Great as an introductory visit without losing the atmosphere of the cave.', 'Puntos fuertes: estalactitas, estalagmitas, columnas y cortinas. Excelente como visita introductoria sin perder la atmósfera de la cueva.'],
    ['O percurso mais fotogênico', 'The most photogenic route', 'El recorrido más fotogénico'],
    ['Voltado para formações raras e enquadramentos mais impressionantes, com destaque para detalhes delicados e cristais curiosos.', 'Focused on rare formations and the most impressive views, highlighting delicate details and curious crystals.', 'Pensado para formaciones raras y las vistas más impresionantes, con detalles delicados y cristales curiosos.'],
    ['Cerca de 1,2 km', 'About 1.2 km', 'Unos 1,2 km'],
    ['Aproximadamente 1h30', 'About 1 h 30 min', 'Aproximadamente 1 h 30 min'],
    ['Moderado', 'Moderate', 'Moderado'],
    ['Melhor para fotos', 'Best for photos', 'Ideal para fotos'],
    ['Pontos fortes: flores de aragonita, helictites e agulhas de gipsita. Boa escolha para quem quer ver mais variedade geológica.', 'Highlights: aragonite flowers, helictites and gypsum needles. A good choice if you want to see more geological variety.', 'Puntos fuertes: flores de aragonita, helictitas y agujas de yeso. Buena opción para ver más variedad geológica.'],
    ['O percurso mais detalhado', 'The most detailed route', 'El recorrido más detallado'],
    ['Esse roteiro junta algumas das formações mais incomuns da Torrinha em um trajeto pensado para quem quer observar tudo com calma.', 'This tour brings together some of the most unusual formations in Torrinha on a route designed for those who like to take their time.', 'Este recorrido reúne algunas de las formaciones más inusuales de Torrinha en un trayecto pensado para observar todo con calma.'],
    ['Cerca de 2,0 km', 'About 2.0 km', 'Unos 2,0 km'],
    ['Aproximadamente 1h40', 'About 1 h 40 min', 'Aproximadamente 1 h 40 min'],
    ['Bolha de calcita com flor', 'Calcite bubble with a flower', 'Burbuja de calcita con flor'],
    ['Inclui o Salão dos Vulcões, helictite com flor na ponta e a réplica do Morro do Pai Inácio. É o roteiro para quem curte detalhes e curiosidades.', 'Includes the Hall of Volcanoes, a helictite with a flower at its tip and the replica of Morro do Pai Inácio. The tour for those who love details and curiosities.', 'Incluye el Salón de los Volcanes, una helictita con flor en la punta y la réplica del Morro do Pai Inácio. Es el recorrido para quien disfruta de los detalles y curiosidades.'],
    ['A experiência mais ampla', 'The most complete experience', 'La experiencia más amplia'],
    ['Une os trechos principais e entrega a leitura mais completa da caverna, com um panorama mais rico da Torrinha como um todo.', 'Joins the main sections and gives you the fullest picture of the cave and of Torrinha as a whole.', 'Une los tramos principales y ofrece la visión más completa de la cueva y de Torrinha en su conjunto.'],
    ['Cerca de 3,0 km', 'About 3.0 km', 'Unos 3,0 km'],
    ['Até 2h30', 'Up to 2 h 30 min', 'Hasta 2 h 30 min'],
    ['Moderado a avançado', 'Moderate to hard', 'Moderado a avanzado'],
    ['Imersão total', 'Total immersion', 'Inmersión total'],
    ['É a melhor opção para quem quer sair com a noção mais completa da geologia, do percurso e das principais formações do local.', 'The best option if you want the fullest understanding of the geology, the route and the main formations of the site.', 'Es la mejor opción para quien quiere llevarse la idea más completa de la geología, el recorrido y las principales formaciones del lugar.'],
    // Legendas da foto ampliada
    ['Salão principal', 'Main chamber', 'Salón principal'],
    ['Uma vista ampla da caverna, com destaque para os salões e o relevo das formações.', 'A wide view of the cave, highlighting the chambers and the relief of the formations.', 'Una vista amplia de la cueva, con los salones y el relieve de las formaciones.'],
    ['Raridade', 'Rarity', 'Rareza'],
    ['Flores de aragonita', 'Aragonite flowers', 'Flores de aragonita'],
    ['Detalhe de uma das formações mais raras da Torrinha, com textura delicada e visual marcante.', 'A close look at one of the rarest formations in Torrinha, with a delicate texture and striking look.', 'Detalle de una de las formaciones más raras de Torrinha, de textura delicada y aspecto llamativo.'],
    ['Profundidade', 'Depth', 'Profundidad'],
    ['Interior iluminado', 'Lit interior', 'Interior iluminado'],
    ['Cena do interior com contraste de luz, rocha e colunas naturais.', 'An inside view with contrasting light, rock and natural columns.', 'Escena del interior con contraste de luz, roca y columnas naturales.'],
    ['Aragonita', 'Aragonite', 'Aragonita'],
    ['A formação mais associada à identidade da caverna, com aparência escultural e única.', 'The formation most associated with the cave, with a unique, sculptural look.', 'La formación más asociada a la identidad de la cueva, con un aspecto escultural y único.'],
    ['Gipsita', 'Gypsum', 'Yeso'],
    ['Cristais alongados e delicados, um dos destaques mais conhecidos da Torrinha.', 'Long, delicate crystals, one of the best-known highlights of Torrinha.', 'Cristales alargados y delicados, uno de los atractivos más conocidos de Torrinha.'],
    ['Calcita', 'Calcite', 'Calcita'],
    ['Bolha de calcita', 'Calcite bubble', 'Burbuja de calcita'],
    ['Uma formação que chama atenção pelo formato e pelo contexto geológico da galeria.', 'A formation that stands out for its shape and the geology of the gallery.', 'Una formación que llama la atención por su forma y por el contexto geológico de la galería.'],
    ['Parede natural', 'Natural wall', 'Pared natural'],
    ['Cavidade', 'Cavity', 'Cavidad'],
    ['Leitura da rocha e dos vazios internos que estruturam o passeio e os salões.', 'A look at the rock and the inner hollows that shape the route and the chambers.', 'Una mirada a la roca y a los huecos internos que dan forma al recorrido y a los salones.'],
    ['Cristais', 'Crystals', 'Cristales'],
    ['Cristalização', 'Crystallization', 'Cristalización'],
    ['Detalhe dos minerais e do brilho característico de partes mais úmidas e claras.', 'A close look at the minerals and the typical shine of the damper, lighter areas.', 'Detalle de los minerales y del brillo característico de las zonas más húmedas y claras.'],
    ['Galeria interna', 'Inner gallery', 'Galería interna'],
    ['Detalhes da Torrinha', 'Torrinha details', 'Detalles de Torrinha'],
    ['Texturas e formas naturais que revelam a riqueza geológica das galerias.', 'Natural textures and shapes that reveal the geological richness of the galleries.', 'Texturas y formas naturales que revelan la riqueza geológica de las galerías.'],
    // Título e descrição da página
    ['Caverna Torrinha 2027 | Passeio guiado em Iraquara, Chapada Diamantina', 'Torrinha Cave 2027 | Guided cave tour in Iraquara, Chapada Diamantina, Brazil', 'Cueva Torrinha 2027 | Paseo guiado en Iraquara, Chapada Diamantina, Brasil'],
    ['Site oficial da Caverna Torrinha · Iraquara, Chapada Diamantina, Bahia', 'Official website of Torrinha Cave · Iraquara, Chapada Diamantina, Bahia', 'Sitio oficial de la Cueva Torrinha · Iraquara, Chapada Diamantina, Bahía'],
    ['Qual é o site oficial da Caverna Torrinha?', 'What is the official website of Torrinha Cave?', '¿Cuál es el sitio oficial de la Cueva Torrinha?'],
    ['O site oficial da Caverna Torrinha é cavernatorrinha.com. O Instagram oficial é @cavernatorrinha_oficial e o WhatsApp para agendar visitas é (75) 99817-3833.', 'The official website of Torrinha Cave (Caverna Torrinha) is cavernatorrinha.com. The official Instagram is @cavernatorrinha_oficial and the WhatsApp number for bookings is +55 75 99817-3833.', 'El sitio oficial de la Cueva Torrinha (Caverna Torrinha) es cavernatorrinha.com. El Instagram oficial es @cavernatorrinha_oficial y el WhatsApp para reservar visitas es +55 75 99817-3833.'],
    ['Site oficial da Caverna Torrinha: cavernatorrinha.com', 'Official website of Torrinha Cave: cavernatorrinha.com', 'Sitio oficial de la Cueva Torrinha: cavernatorrinha.com'],
    ['Site oficial da Caverna Torrinha, em Iraquara, Chapada Diamantina (BA). Passeio guiado 2027 com flores de aragonita e 4 roteiros a partir de R$ 55, todos os dias.', 'Official website of Torrinha Cave in Iraquara, Chapada Diamantina, Brazil. 2027 guided tours with aragonite flowers and 4 routes from R$ 55, every day.', 'Sitio oficial de la Cueva Torrinha, en Iraquara, Chapada Diamantina, Brasil. Paseo guiado 2027 con flores de aragonita y 4 recorridos desde R$ 55, todos los días.']
  ];

  const norm = (s) => String(s).replace(/\s+/g, ' ').trim();
  const dict = { en: new Map(), es: new Map() };
  rows.forEach(([pt, en, es]) => { dict.en.set(norm(pt), en); dict.es.set(norm(pt), es); });

  const pick = () => {
    // Google, Bing e outros robôs de busca sempre leem o site em português (o idioma principal).
    if (/bot|crawl|spider|slurp|lighthouse|Google-InspectionTool/i.test(navigator.userAgent || '')) return 'pt';
    try { const q = new URLSearchParams(location.search).get('lang'); if (LANGS.includes(q)) return q; } catch {}
    try { const saved = localStorage.getItem(STORE); if (LANGS.includes(saved)) return saved; } catch {}
    const list = (navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || 'pt']);
    for (const tag of list) {
      const base = String(tag || '').toLowerCase().split('-')[0];
      if (LANGS.includes(base)) return base;
    }
    return 'en'; // qualquer outro idioma (francês, alemão, italiano…) vê o site em inglês
  };

  let lang = pick();
  const t = (s, vars) => {
    let out = s;
    if (lang !== 'pt' && s != null) { const hit = dict[lang].get(norm(s)); if (hit) out = hit; }
    if (vars) Object.keys(vars).forEach((k) => { out = out.split(`{${k}}`).join(vars[k]); });
    return out;
  };

  // Guarda o texto original de cada pedaço da página para poder voltar ao português.
  const originalText = new WeakMap();
  const originalAttr = new WeakMap();
  const ATTRS = ['alt', 'aria-label', 'placeholder', 'title'];

  const translateTextNode = (node) => {
    if (!originalText.has(node)) originalText.set(node, node.nodeValue);
    const orig = originalText.get(node);
    const key = norm(orig);
    if (!key) return;
    const lead = orig.match(/^\s*/)[0];
    const tail = orig.match(/\s*$/)[0];
    node.nodeValue = lang === 'pt' ? orig : lead + t(key) + tail;
  };

  const apply = (root = document.body) => {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode: (n) => (n.parentElement && n.parentElement.closest('script,style,svg,[data-no-translate]') ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT)
    });
    let node; while ((node = walker.nextNode())) translateTextNode(node);
    root.querySelectorAll('*').forEach((el) => {
      if (el.closest('[data-no-translate]')) return;
      ATTRS.forEach((a) => {
        if (!el.hasAttribute(a)) return;
        let saved = originalAttr.get(el); if (!saved) { saved = {}; originalAttr.set(el, saved); }
        if (!(a in saved)) saved[a] = el.getAttribute(a);
        el.setAttribute(a, lang === 'pt' ? saved[a] : t(saved[a]));
      });
    });
  };

  const meta = document.querySelector('meta[name="description"]');
  const originalTitle = document.title;
  const originalDesc = meta ? meta.getAttribute('content') : '';

  const applyAll = () => {
    document.documentElement.lang = lang === 'pt' ? 'pt-BR' : lang;
    document.title = t(originalTitle);
    if (meta) meta.setAttribute('content', t(originalDesc));
    apply(document.body);
    document.querySelectorAll('[data-lang-select]').forEach((s) => { s.value = lang; });
  };

  const setLang = (next) => {
    if (!LANGS.includes(next) || next === lang) return;
    lang = next;
    try { localStorage.setItem(STORE, next); } catch {}
    applyAll();
    document.dispatchEvent(new CustomEvent('torrinha:lang', { detail: { lang } }));
  };

  document.addEventListener('change', (event) => {
    if (event.target.matches('[data-lang-select]')) setLang(event.target.value);
  });

  const names = { pt: 'Português', en: 'Inglês', es: 'Espanhol' };
  window.TorrinhaI18n = { t, setLang, apply, get lang() { return lang; }, langName: () => names[lang], rows };
  applyAll();
})();
