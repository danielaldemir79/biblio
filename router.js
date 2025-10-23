
import { home } from "./pages/home.js";            //importerar home funktionen från home.js

import { ourBooks } from "./pages/our-books.js";   //importerar ourBooks funktionen från our-books.js

import { aviator } from "./pages/books/aviator.js";     //importerar aviator funktionen från aviator.js

import { theElectronic } from "./pages/books/the-electronic.js"; 

import { tiranoBanderas } from "./pages/books/tirano-banderas.js";

import { updatePageIcons } from "./player.js";  //importerar funktionen för att uppdatera ikoner

async function router(){ //router funktionen hanterar sidnavigering baserat på URL hash.

  let page = location.hash.replace("#", "");
  //ta bort # i början.

  switch (page) {     
    
    case "": //home.js sidan
      document.querySelector("main").innerHTML = home();     
      
      //anropar home funktionen från home.js och sätter dess returvärde som innehåll i main elementet.
      
      break;
    
    case "our-books": //our-books.js sidan
      document.querySelector("main").innerHTML = await ourBooks(); //anropar 
      break;
    
    case "aviator": //aviator.js sidan

      document.querySelector("main").innerHTML = aviator();  // anropar aviator funktionen från aviator.js

      break;

    case "the-electronic": //the-electronic.js sidan
      document.querySelector("main").innerHTML = await theElectronic();
      break;

    case "tirano-banderas": //tirano-banderas.js sidan
      document.querySelector("main").innerHTML = await tiranoBanderas();
      break;
    
    default:
      document.querySelector("main").innerHTML = "<h2>404 - Page not found</h2>";  //vid ogiltig sidval
      break;
  }

  // Uppdatera ikoner efter att sidan har laddats
  setTimeout(updatePageIcons, 100);  // Kort delay för att säkerställa DOM är redo


}


router(); 
//window.onload = router; (samma som ovan.) . kör router funktionen när sidan laddas första gången.


window.onhashchange = router;  //anropar router funktionen när URL hash ändras.