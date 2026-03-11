const modal = document.createElement("div");
modal.innerHTML = `

<strong> hey </strong>



`
modal.style.cssText = `
padding: 10px;
width: 200px;
height: 200px;
position: fixed;
z-index: 999;
top: 50%;
  left: 50%;
  background-color: blue;
border-style: solid;



`;
let modalOpen = false

document.addEventListener("input", (e) => {

  //Saves the character written
  let c = e.target.value || e.target.innerText;
  console.log(c)
 
  if (c.endsWith(":"))

  {
    
    document.body.appendChild(modal);
    modalOpen = true


  }
  else if (modalOpen){
    modal.remove()
    modalOpen = false

  }

 
   


});



