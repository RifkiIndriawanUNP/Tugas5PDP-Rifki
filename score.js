let studentScore = [
    {
        name : "Andi",
        score : 90
    },
    {
        name : "Rudi",
        score : 80
    },
    {
        name : "Dira",
        score : 100
    }
]

let nilai = 0
let nama = ""
for(let i = 0; i<studentScore.length; i++){
    if (studentScore[i]["score"] > nilai){
        nilai = studentScore[i]["score"]
        nama = studentScore[i]["name"]
    }
}
    
console.log(`Nilai terbesar adalah ${nilai} dari ${nama}`);


