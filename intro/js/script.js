// const student = ["Pippo", "Bruni", 1994, "web dev full time", 2.6];
// const student = {
//   name: "Pippo",
//   lastname: "Bruni",
//   year: 1994,
//   course: "web dev full time",
//   averageVote: 2.6,
//   careerService: true,
//   exams: ["passato", "passato"],
//   class: {
//     number: 150,
//     startDate: "10/09/2025",
//   },
// };

// Stampare i valori di songoli chiavi di un oggetto
// Dot notation
// console.log(student.name);
//
// // Braket notation
// // const key = prompt("Quale chiave vorresti leggere?");
// // console.log(student[key]);
// console.log(student["year"]);
//
// // Modifica o aggiunta di valori all'oggetto
// console.log(student);
// // student.averageVote = 3;
//
// student["averageVote"] = 3;
// student.location = "Puglia";
//
// console.log(student);

// for (let key in student) {
//   console.log(key, student[key]);
// }
//
// console.log(`${student.name} ${student.lastname} è del ${student.year}`);

// Array di oggetti

const classe150 = [
  {
    nome: "Gabriele",
    cognome: "Bellavia",
  },
  {
    nome: "Dario",
    cognome: "Sanacuore",
  },
  {
    nome: "Luca",
    cognome: "Riggi",
  },
];

// Aggiungere uno nuovo studente
const nomeStudente = prompt("Nome");
const cognomeStudente = prompt("Cognome");

classe150.push({
  nome: nomeStudente,
  cognome: cognomeStudente,
});

// Stampare il nome del primo studente
// const primo = classe150[0].nome;
// console.log(classe150[0]);

// Stampare il nome dell'ultimo studente?
// const ultimoIndex = classe150.length - 1;
// const ultimo = classe150[ultimoIndex].nome;
// console.log(ultimo);

// Stampare i nomi di tutti gli studenti
for (let i = 0; i < classe150.length; i++) {
  const curStudent = classe150[i]; // object
  // console.log(curStudent.nome);
  // console.log(curStudent["nome"]);

  for (let key in curStudent) {
    console.log(key, curStudent[key]);
  }
}
