let pokemon = [
  {
    nome: "Ninja",
    tipo: "Ar",
    level: 24
  },
  {
    nome: "Dragão",
    tipo: "Fogo",
    level: 12
  },
  {
    nome: "Rato",
    tipo: "Agua",
    level: 987
  }
]

console.log("-------- POKEMONS --------")

pokemon.forEach(pkm => {
    console.log(`Pokemon: ${pkm.nome} | Tipo: ${pkm.tipo} | Level ${pkm.level}`)
});