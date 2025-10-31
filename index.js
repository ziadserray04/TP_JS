// exercice 1
var x = 5
let y = 10
const z = 15

x = 2;   
y = 14;   
z = 12; // erreur car z est une  constante

// exercice 2

function testScope() {
  if (true) {
    var a = "var visible partout";
    let b = "let visible ici seulement";
  }
  console.log(a);
  console.log(b); // Pourquoi erreur ?
}
testScope();
// erreur car b est déclaré avec let, donc sa portée est limitée au bloc if


// exercice 3

function sayHello(name) {
  return `Bonjour ${name}`;
}

const sayHelloArrow = (name) => `Bonjour ${name}`;
 
// la difference est la premiere donne name et la deuxieme undifined

// exercice 4

const person = {
  name: "Sara",
  sayHello: function () {
    console.log("Bonjour " + this.name);
  },
  sayHelloArrow: () => {
    console.log("Bonjour " + this.name);
  },
};

person.sayHello();
person.sayHelloArrow();

// la difference est que dans la premiere this fait reference a l'objet person et dans la deuxieme this fait reference a l'objet global (window en navigateur ou global en node.js) donc this.name est indéfini


import message, { PI, carre } from "./mathutils.js";

message(); // 📘 Module mathUtils chargé !
console.log("PI =", PI);
console.log("Carré de 5 =", carre(5));


// exercice 5

const fruits = ["pomme", "banane", "orange"];
fruits.push("kiwi"); // Ajoute "kiwi" à la fin
fruits.pop();        // Retire le dernier élément ("kiwi")
console.log(fruits); // Affiche ["pomme", "banane", "orange"]

// exercice 6
 const nums = [1, 2, 3, 4, 5];

// Multiplie chaque nombre par 2
console.log(nums.map(n => n * 2));

// Garde seulement les nombres pairs
console.log(nums.filter(n => n % 2 === 0));

// Calcule la somme totale
console.log(nums.reduce((sum, n) => sum + n, 0));

// exercice 7

console.log(nums.find(n => n > 3));
console.log(nums.some(n => n < 0));
console.log(nums.every(n => n > 0));
  
// exercice 8

const user = { id: 1, name: "Ali", city: "Rabat" };

// Déstructuration
const { name: userName, city } = user;
console.log(`${userName} habite à ${city}`);

// Renommage
const { name: fullName, ...rest } = user;
console.log(fullName);
console.log(rest);


// exercice 9
const p = new Promise((resolve) => {
  setTimeout(() => resolve("Opération terminée !"), 2000);
});

p.then(result => console.log(result));


// exercice 10

async function getUsers() {
  try {
    const res = await fetch("https://jsonplaceholder.typicode.com/users");
    const data = await res.json();
    console.log(data);
  } catch (e) {
    console.error("Erreur :", e.message);
  }
}

getUsers();

// exercice 11 
const name = "Nadia";
const hour = new Date().getHours();
console.log(`Bonjour ${name}, il est ${hour}h`);

// exercice 12

const arr1 = [1, 2];
const arr2 = [...arr1, 3, 4];
console.log(arr2);

function sum(...numbers) {
  return numbers.reduce((a, b) => a + b, 0);
}
console.log(sum(1, 2, 3, 4));

// exercice 13

const settings = { theme: null };
console.log(settings.theme ?? "light"); // light

const user2 = { profile: { email: "x@y.com" } };
console.log(user2.profile?.email); // x@y.com
console.log(user2.address?.city);  // undefined



// exercice gestion des produits

const produits = [
  { nom: "Lait", prix: 10, expiration: "2025-12-01" },
  { nom: "Pain", prix: 5, expiration: "2024-10-01" },
  { nom: "Yaourt", prix: 7, expiration: "2025-01-15" },
  { nom: "Fromage", prix: 20, expiration: "2023-12-31" }
];

const aujourdHui = new Date();

const produitsNonExpires = produits.filter(
  p => new Date(p.expiration) > aujourdHui
);

const total = produitsNonExpires.reduce(
  (sum, p) => sum + p.prix, 0
);

console.log("Produits non expirés :");
produitsNonExpires.forEach(p =>
  console.log(`- ${p.nom} (${p.prix} DH, expire le ${p.expiration})`)
);

console.log(`Total à payer : ${total} DH`);

