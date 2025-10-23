import { play } from '../../player.js';
window.play = play;  //gör play funktionen globalt tillgänglig i webbläsaren.


export async function tiranoBanderas() {

  // Hämta JSON-data
  const response = await fetch('/data/books.json');
  const books = await response.json();

  // Tilldela första boken (The Electronic Mind Reader) till en variabel
  const tiranoBanderas = books[1];  // Index 1 eftersom det är andra boken i arrayen

  return`

    <article class = "thisBook">
      <section class = "bookInfo">

        <h3>${tiranoBanderas.title}</h3>
        <h4>by ${tiranoBanderas.author}</h4>

        <img src="${tiranoBanderas.img}" alt="Book cover of ${tiranoBanderas.title}">

        <p>
          ${tiranoBanderas.synopsis}
        </p>
        
        <p><strong>Duration:</strong> ${tiranoBanderas.duration}</p>
      </section>
      <section class = "Chapters">
        <h4>Chapters</h4>
        <ul>
          ${tiranoBanderas.audio.map(chapter => `
            <li>
              ${chapter.name} <span class="play-pause-symbol material-symbols-outlined" data-file="${chapter.src}" onclick="play(this)">play_arrow</span>
            </li>
          `).join('')}
        </ul>
      </section>

    </article>
  

  `;
  
  

}