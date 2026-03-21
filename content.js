
const modal = document.createElement("div");
modal.innerHTML = `

  <div id="modal"> 

      <div id="stacks">
        <h4>Stacks :)!</h4>
        <ul id="stacksUl"> 
            <li>
                <a href="https://flavortown.hackclub.com/projects">test</a>
            </li>
             
        </ul>


      </div>
    </div>
    


`
//For styles of the modal
const style = document.createElement("style");
style.textContent = `
  #modal {
   overflow: hidden;
  
    position: fixed;
    z-index: 999;
    background-color:  rgba(41, 52, 125, 0.42);;
    border-style: solid;
    border-radius: 10px;
    border-color: white;

    width: 300px;
    height: 300px;
    border-radius: 30px;

    font-family: font-family: Helvetica, sans-serif, Arial;
    
  
  
  }
    #modal h4 {
        justify-self: center;
        font-weight: bold;

    }

  


  #modal ul {
    padding: 0px;
    list-style-type: none;
    display: flex;
    flex-direction: column;
    gap: 10px;
    margin: 0px;
    align-items: flex-start;
    height: 70%;
    overflow-y: auto;
    padding: 10%;
  }
  #modal li {
    margin: 0px;
    
    background-color: rgba(26, 26, 172, 0.79);
    width: 80%;
    padding: 10%;
  }
  #modal #stacks {
   max-height: 100%;
    border-radius: 10px;
    background-color: rgb(48, 92, 158);
    height: 100%;
    padding: 5%;
    width: 20%;
  }
  #modal ul::-webkit-scrollbar {
    display: none;
  }
`;
document.head.appendChild(style);

let modalOpen = false;






function configureModal(){

  document.getElementById("stacksUl").insertAdjacentHTML('beforeend', '<li> <img src=""> </li>');

}

document.addEventListener("keydown", (e) => {



  if (e.key === ':')

  {


    const position = e.target.getBoundingClientRect();
    const modalDiv = modal.querySelector("#modal");

    //move Modal near the element
    modalDiv.style.top = (position.top - 300) + 'px';
    modalDiv.style.left = position.left + 'px';
   

   
    
    document.body.appendChild(modal);
    configureModal();

    

    
    modalOpen = true;


  }
  else if (modalOpen){
    
    modal.remove()
    modalOpen = false

  }

  


});


