let personnes = [
    {
    nom: "Benoit",
    age: 24,
    mail: "benoit@mail.fr",
    photo : 'benoit.jpg'
},
    {
    nom: "Lucie",
    age: 24,
    mail: "lucie@mail.fr",
    photo : 'lucie.jpg'
},
    {
    nom: "Toto",
    age: 24,
    mail: "toto@mail.fr",
    photo : 'toto.jpg'
},

]

personnes.forEach(personne =>{
    
let template = `<div class="card">
        <img src="./images/${personne.photo}" alt="">
        <h2>${personne.nom}</h2>
        <p>${personne.age}ans</p>
        <p>${personne.mail}</p>
    </div>`

    afficheDansBody(template)
})




function afficheDansBody(texte){
    document.querySelector("body").innerHTML+= texte
}


//afficheDansBody(template)