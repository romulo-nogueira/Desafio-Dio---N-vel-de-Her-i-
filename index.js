/* let nome = "Romulo";
let xp = 10001;
let nivel = "";

if(xp <=1000){
    nivel ="ferro"; 
} if (xp >1000){
    nivel = "Bronze";
} if (xp >2000){
    nivel = "Prata";
} if (xp >5000){
    nivel = "Ouro";
} if (xp >7000){
    nivel = "Platina";
} if (xp >8000){
    nivel = "Ascendente";
} if (xp >9000 ){
    nivel = "Imortal";
} if (xp >10000){
    nivel = "Radiante";
}
console.log(`O Herói de nome ${nome} está no nível de ${nivel} e seu XP é: ${xp}`);
 */
// Outro modo de fazer

let nome = "Romulo";
let xp = 10002;
let nivel = "";

let niveis = [
    {nome: "Ferro", limite: 0},
    {nome: "Bronze", limite: 1001},
    {nome: "Prata", limite: 5001},
    {nome: "Ouro", limite: 7001},
    {nome: "Platina", limite: 8001},
    {nome: "Ascendente ", limite: 9001},
    {nome: "Imortal", limite: 1000},

]

for( let i= 0; i <niveis.length ; i++){
    if (xp >= niveis[i].limite){
        nivel = niveis[i].nome;
    }else{
        break;
    }
  
}

if(xp >10000){
    nivel = "Radiante";
}
console.log(`O Herói de nome ${nome} está no nível de ${nivel} e seu XP é: ${xp}`);