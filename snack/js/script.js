const mele = [
  { varieta: "Varietà 1", peso: 10, diametro: 4 },
  { varieta: "Varietà 2", peso: 13, diametro: 16 },
  { varieta: "Varietà 3", peso: 4, diametro: 23 },
  { varieta: "Varietà 4", peso: 11, diametro: 6 },
  { varieta: "Varietà 5", peso: 2, diametro: 17 },
  { varieta: "Varietà 6", peso: 5, diametro: 10 },
  { varieta: "Varietà 7", peso: 7, diametro: 9 },
  { varieta: "Varietà 8", peso: 3, diametro: 8 },
  { varieta: "Varietà 9", peso: 6, diametro: 27 },
  { varieta: "Varietà 10", peso: 14, diametro: 4 },
];

// Calcolare la media di pesi delle mele

// La mela di Varietà X ha il peso Y e il diametro Z
// for (let i = 0; i < mele.length; i++) {
//   console.log(i);
//   let curMela = mele[i];
//   console.log(
//     `La mela di ${curMela.varieta}  ha il peso ${curMela.peso} e il diametro ${curMela.diametro}`
//   );
// }
// let somma = 0;
// for (let i = 0; i < mele.length; i++) {
//   somma += mele[i].peso;
// }
// let media = somma / mele.length;
// console.log(media);
let meleGrandi = [];
let melePiccole = [];
for (let i = 0; i < mele.length; i++) {
  const curMela = mele[i];
  // console.log(i);
  if (curMela["diametro"] > 10) {
    meleGrandi.push(curMela);
  } else {
    melePiccole.push(curMela);
  }
}
console.log(meleGrandi, melePiccole);
