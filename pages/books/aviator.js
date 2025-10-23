import { play } from '../../player.js';
window.play = play;  //gör play funktionen globalt tillgänglig i webbläsaren.


export function aviator() {   //exporterar aviator funktionen så att den kan importeras i router.js. Html koden här nedan returnerar en artikel med information om boken "The Mysterious Aviator".
  //Vi använder oss av google fonts i span taggarna för att visa play och pause ikonerna.
  //data-file attributet i span taggarna innehåller länkar till ljudfilerna för respektive kapitel.
  //onclick attributet anropar play funktionen i player.js när användaren klickar på play ikonen.

  return `

    <article class = "thisBook">
      <section class = "bookInfo">

        <h3>The Mysterious Aviator (aka So Disdained)</h3>
        <h4>by Nevil Shute</h4>

        <img src="../IMG/mysterious_aviator_2510.jpg" alt="Book cover of The Mysterious Aviator">

        <p>
          "The Mysterious Aviator," also known as "So Disdained," is a thrilling novel by American author John Galsworthy." 
        </p>
      </section>
      <section class = "Chapters">
        <h4>Chapters</h4>
        <ul>
          <li>
            00 - Preface <span class="play-pause-symbol material-symbols-outlined" data-file="https://archive.org/download/mysteriousaviator_2510_librivox/mysteriousaviator_00_shute_128kb.mp3" onclick="play(this)">play_arrow</span>
          </li>
          <li>
            01 - Chapter 1, Part 1 <span class="play-pause-symbol material-symbols-outlined" data-file="https://archive.org/download/mysteriousaviator_2510_librivox/mysteriousaviator_01_shute_128kb.mp3" onclick="play(this)">play_arrow</span>
          </li>
          <li>
            02 - Chapter 1, Part 2 <span class="play-pause-symbol material-symbols-outlined" data-file="https://archive.org/download/mysteriousaviator_2510_librivox/mysteriousaviator_02_shute_128kb.mp3" onclick="play(this)">play_arrow</span>
          </li>
          <li>
            03 - Chapter 2 <span class="play-pause-symbol material-symbols-outlined" data-file="https://archive.org/download/mysteriousaviator_2510_librivox/mysteriousaviator_03_shute_128kb.mp3" onclick="play(this)">play_arrow</span>
          </li>
          
        </ul>
      </section>

    </article>
    
  `;

}