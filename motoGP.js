var motoGP = [
    {
        circuit: 'Losail',
        location: "Qatar",
        winner: {
            firstName: 'Andrea',
            lastName: 'Dovizioso',
            country: 'Italy'
        },
    },
    {
        circuit: 'Autodromo',
        location: 'Argentina',
        winner: {
            firstName: 'Cal',
            lastName: 'Crutchlow',
            country: 'UK'
        }
    },
    {
        circuit: 'De Jerez',
        location: 'Spain',
        winner: {
            firstName: 'Valentino',
            lastName: 'Rossi',
            country: 'Italy'
        }
    },
    {
        circuit: 'Mugello',
        location: 'Italy',
        winner: {
            firstName: 'Andrea',
            lastName: 'Dovizioso',
            country: 'Italy'
        }
    }
]
let overall = {}
let skorItali = 0
let skorUK = 0
let UK = {}
let Italy = {}
let dataItaly = []  
let dataUK = [] 
for(let i = 0; i<motoGP.length; i++){
    let winningCircuit = {}
    if(motoGP[i]["winner"]["country"] == "Italy"){
        winningCircuit["nama"] = `${motoGP[i]["winner"]["firstName"]} ${motoGP[i]["winner"]["lastName"]}`
        winningCircuit["winlocation"] = `${motoGP[i]["circuit"]}, ${motoGP[i]["location"]}`
        dataItaly.push(winningCircuit)
        skorItali++
        Italy["winningCircuit"] = dataItaly
        Italy["Skor"] = skorItali
    }
    if(motoGP[i]["winner"]["country"] == "UK"){
        winningCircuit["nama"] = `${motoGP[i]["winner"]["firstName"]} ${motoGP[i]["winner"]["lastName"]}`
        winningCircuit["winlocation"] = `${motoGP[i]["circuit"]}, ${motoGP[i]["location"]}`
        dataUK.push(winningCircuit)
        skorUK++
        UK["winningCircuit"] = dataUK
        UK["Skor"] = skorUK
    }
}
    

console.log(Italy);
console.log(UK);
overall["Italy"] = Italy
overall["UK"] = UK
console.log(overall);

// console.log(`
// { 
//  Italy : ${Italy}
// ,
//  UK : ${UK}
// }`);
