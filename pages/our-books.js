import { bookMenu } from "../books.js"; //importerar bookMenu funktionen från books.js som genererar en meny av böcker från en JSON fil.


export async function ourBooks() { //exporterar ourBooks funktionen så att den kan importeras i router.js.


  const menuHTML = await bookMenu(); //anropar bookMenu funktionen för att få HTML koden för bokmenyn.


  // returnerar HTML koden för "Our Books". Innehåller en länk till aviator sidan samt bokmenyn genererad från books.js.
  return `
    <h2>Our Books</h2>
    <nav>
      <a href="#aviator">The Mysterious Aviator (aka So Disdained)</a> 
      
      ${menuHTML} 

    </nav>
  `;
}