export function getFarewellText(language: string) {
  const options = [
    `Adeus, ${language}`,
    `Tchau, ${language}`,
    `R.I.P., ${language}`,
    `Sentiremos saudades, ${language}`,
    `Ah não, ${language} não!`,
    `${language} bateu as botas`,
    `Se foi, mas não será esquecido, ${language}`,
    `O fim de ${language} como conhecemos`,
    `Partindo rumo ao pôr do sol, ${language}`,
    `${language}, foi uma jornada e tanto`,
    `${language}, sua vigília chegou ao fim`,
    `${language} saiu do prédio`,
  ];

  const randomIndex = Math.floor(Math.random() * options.length);
  return options[randomIndex];
}
