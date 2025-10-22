
import { home } from "./pages/home.js";            //importerar home funktionen från home.js
import { ourBooks } from "./pages/our-books.js";   //importerar ourBooks funktionen från our-books.js
import { aviator } from "./pages/books/aviator.js";     //importerar aviator funktionen från aviator.js

async function router(){ //router funktionen hanterar sidnavigering baserat på URL hash.

  let page = location.hash.replace("#", "");        //ta bort # i början.

  switch(page){     //kolla värdet av page variabeln och ladda motsvarande sida.
    case "": //home.js sidan
      document.querySelector("main").innerHTML = home();     
      //document.querySelector("main") väljer main elementet i index.html filen och .innerHTML sätter dess innehåll till det som returneras av home funktionen från .js filen.
      break;
    case "our-books": //our-books.js sidan
      document.querySelector("main").innerHTML = await ourBooks(); //anropar 
      break;
    case "aviator": //aviator.js sidan
      document.querySelector("main").innerHTML = aviator();  //anropar aviator funktionen från aviator.js under mappen books. Detta är en bok som jag lägger in utanför json filen.
      break;
    default:
      document.querySelector("main").innerHTML = "<h2>404 - Page not found</h2>";  //vid ogiltig sidval
      break;
  }




}


router(); 
//window.onload = router; (samma som ovan.) . kör router funktionen när sidan laddas första gången.


window.onhashchange = router;  //anropar router funktionen när URL hash ändras.