import { play } from '../../player.js';
window.play = play;  //gör play funktionen globalt tillgänglig i webbläsaren.


export async function theElectronic() { 
  
  // Hämta JSON-data
  const response = await fetch('/data/books.json');
  const books = await response.json();
  
  // Tilldela första boken (The Electronic Mind Reader) till en variabel
  const electronicBook = books[0];  // Index 0 eftersom det är första boken i arrayen
  
  return `

    <article class = "thisBook">
      <section class = "bookInfo">

        <h3>${electronicBook.title}</h3>
        <h4>by ${electronicBook.author}</h4>

        <img src="${electronicBook.img}" alt="Book cover of ${electronicBook.title}">

        <p>
          ${electronicBook.synopsis}
        </p>
        
        <p><strong>Duration:</strong> ${electronicBook.duration}</p>
      </section>
      <section class = "Chapters">
        <h4>Chapters</h4>
        <ul>
          ${electronicBook.audio.map(chapter => `
            <li>
              ${chapter.name} <span class="play-pause-symbol material-symbols-outlined" data-file="${chapter.src}" onclick="play(this)">play_arrow</span>
            </li>
          `).join('')}
        </ul>
      </section>

    </article>
    
  `;

}