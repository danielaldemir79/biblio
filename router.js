
import { home } from "./pages/home.js";            //importerar home funktionen från home.js
import { ourBooks } from "./pages/our-books.js";   //importerar ourBooks funktionen från our-books.js
import { aviator } from "./pages/books/aviator.js";     //importerar aviator funktionen från aviator.js

async function router(){

  console.log("routing..." + location.hash);

  let page = location.hash.replace("#", "");        //ta bort # i början.

  switch(page){
    case "": //home
       document.querySelector("main").innerHTML = home();     //anropar home funktionen från home.js  
      break;
    case "our-books":
      document.querySelector("main").innerHTML = await ourBooks(); //anropar ourBooks funktionen från our-books.js
      break;
    case "aviator":
      document.querySelector("main").innerHTML = aviator();  //anropar aviator funktionen från aviator.js
      break;
    default:
      document.querySelector("main").innerHTML = "<h2>404 - Page not found</h2>";  //vid ogiltig sidval
      break;
  }




}


router(); 
//window.onload = router; (samma som ovan.) 


window.onhashchange = router;  //anropar router funktionen när URL hash ändras.