import { bookMenu } from "../books.js";


export async function ourBooks() {

  
  const menuHTML = await bookMenu();

  return `
    <h2>Our Books</h2>
    <nav>
      <a href="#aviator">The Mysterious Aviator (aka So Disdained)</a> 
      
      ${menuHTML} 

    </nav>
  `;
}