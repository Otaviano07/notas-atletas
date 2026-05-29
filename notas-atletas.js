let atletas = [
 {
   nome: "Cesar Abascal",
   notas: [10, 9.34, 8.42, 10, 7.88]
 },
 {
   nome: "Fernando Puntel",
   notas:  [8, 10, 10, 7, 9.33]
 },
 {
   nome: "Daiane Jelinsky",
   notas: [7, 10, 9.5, 9.5, 8]
 },
 {
   nome: "Bruno Castro",
   notas: [10, 10, 10, 9, 9.5]
 }
];

function obterDadosAtletas(listaAtletas) {
  for (let i = 0; i < listaAtletas.length; i++) {
    let atleta = listaAtletas[i];
    
    // Obtém as notas e ordena para o cálculo (numérico)
    // Usamos o spread operator [...] para não modificar o array original
    let notasOrdenadas = [...atleta.notas].sort((a, b) => a - b);
    
    // Seleciona as notas do meio (desconsidera a menor e a maior)
    let notasComputadas = notasOrdenadas.slice(1, 4);
    
    // Calcula a soma das notas válidas
    let soma = 0;
    notasComputadas.forEach(function(nota) {
      soma += nota;
    });
    
    // Calcula a média
    let media = soma / notasComputadas.length;
    
    // Formata a exibição das notas conforme o exemplo (ordem padrão do sort)
    let notasExibicao = [...atleta.notas].sort().join(",");

    // Imprime os resultados
    console.log(`Atleta: ${atleta.nome}`);
    console.log(`Notas Obtidas: ${notasExibicao}`);
    console.log(`Média Válida: ${media}`);
    console.log("");
  }
}

// Executa a função
obterDadosAtletas(atletas);
