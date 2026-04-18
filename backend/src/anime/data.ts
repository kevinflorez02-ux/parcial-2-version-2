export interface Anime {
  id: number;
  nombre: string;
  sinopsis: string;
  puntuacion: number;
}

export const animes: Anime[] = [
  {
    id: 1,
    nombre: "Attack on Titan",
    sinopsis: "La humanidad vive encerrada tras enormes murallas para protegerse de los titanes, criaturas gigantes que devoran humanos. Eren Yeager jura destruirlos después de que su ciudad sea atacada.",
    puntuacion: 9.5
  },
  {
    id: 2,
    nombre: "Naruto",
    sinopsis: "Naruto Uzumaki es un joven ninja que sueña con convertirse en Hokage, el líder de su aldea, mientras lucha por ganar el respeto de quienes lo rodean.",
    puntuacion: 8.7
  },
  {
    id: 3,
    nombre: "Death Note",
    sinopsis: "Light Yagami encuentra un cuaderno sobrenatural que le permite matar a cualquier persona cuyo nombre escriba en él, iniciando una lucha contra la justicia.",
    puntuacion: 9.3
  },
  {
    id: 4,
    nombre: "Demon Slayer",
    sinopsis: "Tanjiro Kamado se convierte en cazador de demonios tras la masacre de su familia, buscando una cura para su hermana convertida en demonio.",
    puntuacion: 9.0
  },
  {
    id: 5,
    nombre: "One Piece",
    sinopsis: "Monkey D. Luffy navega por los mares en busca del legendario tesoro One Piece para convertirse en el Rey de los Piratas.",
    puntuacion: 9.2
  },
  {
    id: 6,
    nombre: "Jujutsu Kaisen",
    sinopsis: "Yuji Itadori entra al mundo de los hechiceros tras ingerir un objeto maldito, enfrentándose a peligrosas maldiciones.",
    puntuacion: 8.9
  },
  {
    id: 7,
    nombre: "Tokyo Ghoul",
    sinopsis: "Ken Kaneki se convierte en mitad ghoul y debe adaptarse a un mundo donde humanos y criaturas se enfrentan constantemente.",
    puntuacion: 8.5
  }
];
