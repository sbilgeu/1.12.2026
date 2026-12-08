
let deneme = 1

console.log(deneme)


deneme = 2

console.log(deneme)


const juri = "iyi"
console.log(juri)


let karşılama = "merhaba"
let isim = "selin"
let boşluk= " "

console.log(karşılama + boşluk + isim)


let karşılamaiki = "merhaba"
let isimiki = " selin"

let beraber = karşılamaiki + isimiki

console.log(beraber)
// boşluk letini kullanmadan metinin önüne veya sonuna boşluk ekleyebiliriz.


let yas = 20
let kilo = 50

let toplam = yas + kilo

console.log(toplam)


function selin() {
    const selin = "selin"
    console.log(selin)
}

selin()


const add = (a, b) => {
    return a + b
}  
console.log(add(5445, 5595))


const multiply = (a, b) => a * b
console.log(multiply(5, 5))

//arrow functionlarda return kullanmak istemiyorsak süslü parantezleri kaldırabiliriz

//24.11.2026

let fruits = ['apple', 'banana', 'orange', 'mango'];

console.log(fruits[0]); // outpu: 'apple'

fruits.push('grapes'); // adds 'grapes' to the end
fruits.pop(); //removes the last element

//key value pair

let person = {
    firstname: "seherbilge",
    lastname: "uzun",
    age: 26,
    hobbies: ['dancing', 'walking'],
    address: {
        street: 'Kır Çiçeği Caddesi',
        city: 'İstanbul',
        country: 'Türkiye'
        },
    school: {
        ilkokul: "düşünmemLazım",
        ortaokul: "hatırlamıyorum",
        lise: "cartcurtlisesi",
        üniversite: "MSGSU",
    }    
    
};

// [] bu parantez olunca array oluyor
// {} bu parantez olunca object oluyor
// bu şekilde anla bakalım



console.log(person.firstname) //output: 'seherbilge'
console.log(person.address.city) //output: 'İstanbul'

person.age = 27
person.hobbies.push('cooking')

console.log(person.hobbies[0], person.hobbies[1], person.hobbies[2])
// hepsini çağırmak istedik ve yaptık


// for loop, to true

//for(initialization; condition, increment/decrement)

for (let i = 0; i<5; i++) {
    console.log(i);
}         


//i++: birer birer

// Iterating through an array
for (let i = 0; i<fruits.length; i++) {
    console.log(fruits[i]);
}

//Iterating through object properties
for (let key in person) {
    console.log(key + ":" + person[key]);
}

//DOM Manipulation document object model, dom tree
// ID, class, tag name, other attributes

//document + getEelementById
//         + getElementsByClassName
//         + getEelementsByTagName
//         + querySelector ?


// Selecting elements
let elemenrById = document.getElementById('meyElement')
let elemenetByClass = document.getElementsByClassName('myClass')
let elementsByTag = document.getElementsByTagName('div')
let elementByQuery = document.querySelector('.myClass')   //#myClass olsaydı ID'si bu olanı getir demek olurdu.


function addItalic() {
    //selecting the paragraph element by ID
    let myParagraph = document.getElementById('myParagraph')

    //Adding the !italic' class
    myParagraph.classList.add('italic')
}


//Traversing the DOM


let childElement = document.getElementById('child')

let parentElement = childElement.parentNode

console.log(parentElement); //output: <div id='parent'> ... </div>



//8.12.2026

//selecting an element by its ID
let benimButonumdur = document.getElementById('benimButonum')

//Adding a click event listener
benimButonumdur.addEventListener('click', function(event){
    console.log('button clicked!', event)
})

//function countRabbits() {
//    for(let i=1; i<3; i++) {
//        alert('Rabbit number' + i)
//    }
//}


let countRabbits = document.getElementById('tavşan')

countRabbits.addEventListener('click', function(event){
    for(let i=1; i<3; i++){
        alert('Rabbit number' + i)
    }
})