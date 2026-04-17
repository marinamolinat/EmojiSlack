
const modal = document.createElement("div");
modal.innerHTML = `

  <div id="modal"> 

      <div id="stacks">
        <h4>Stacks</h4>
        <ul id="stacksUl"> 
            <li>
                <a href="https://flavortown.hackclub.com/projects">test</a>
            </li>
             
        </ul>


      </div>
      <div id="content">

      <ul id="emojiList"> </ul>
      
      
      </div>
    </div>
    

`
//For styles of the modal
const style = document.createElement("style");
style.textContent = `
  #modal {
    display: flex;
    justify-content: space-between;
    overflow: hidden; 
  
   
  
    position: fixed;
    z-index: 999;
    background-color:  rgba(255, 255, 255, 0.42);;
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

  #content {
  width: 300px;
  height: 100%;
  background-color: rgba(9, 9, 9, 0.28);
  }

  #emojiList {
    width: 100%;
    display: flex;
 
    gap: 20px;
  }

  #emojiList img {

  width: 40px;
  }

  #modal ul {
      list-style-type: none;
    }


  #stacksUl {
    padding: 0px;

    display: flex;
    flex-direction: column;
    gap: 10px;
    margin: 0px;
    align-items: flex-start;
    height: 70%;
    overflow-y: auto;
    padding: 10%;
  }
  #stacksUl {
    margin: 0px;
    
 
    width: min-width;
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
  #modal #stacks img {
      width: 20px;
      
    

  }  
`;
document.head.appendChild(style);

let modalOpen = false;






function configureModal(){
  const stacks = document.getElementById("stacksUl");
  stacks.innerHTML = ""; //erase the inner HTML as to not re add stacks 



  chrome.storage.local.get(null, (items) => {
    for (const [key, value] of Object.entries(items)) {
      
      const firstImage = Object.values(value)[0]; // Get the first image URL from the stack
      stacks.insertAdjacentHTML('beforeend', `<li class='stackButton' data-name=${key}> <p>${key} </p> <img src="${firstImage}"> </li>` );
      
    }

    //Add event listener to the stack, to display its emojis 
    const stackButton = document.querySelectorAll(".stackButton")
    stackButton.forEach( (s) => { 


      s.addEventListener('click', function() {
        const emojiUl = document.getElementById("emojiList")

        //Clear Ul 
        emojiUl.innerHTML = ""

      
        console.log(items[s.dataset.name])
        console.log(items)
        console.log(s.dataset.name)

        for (const [key, value] of Object.entries(items[s.dataset.name])) {
          emojiUl.insertAdjacentHTML('beforeend', `<li class="emojiButton" data-code="${key}"> <img src="${value}"></li>`)
        }

        //Add event listener to the emojis, so they are printed out :))))

        const emojis = document.querySelectorAll(".emojiButton")

        emojis.forEach( (e) => {
          e.addEventListener('click', function() { 

            const inputBox = document.querySelector('.ql-editor');
            inputBox.innerHTML += e.dataset.code;
          

            

          })


        })
        

      });
    });


    });

  

 
  
  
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

//for adding new stacks
chrome.runtime.onMessage.addListener((message) => {
      if (message.action === "addStack") {
           const temp = {}

            // from what i saw in the slack page, its like a div with class .ql-editor and inside
            // a <p> tag and inside that, the img tags
            const imgs = document.querySelectorAll(".ql-editor p img")
            imgs.forEach( function(img) {
                 //get the url for the img, and saves it
                temp[img.getAttribute("data-id")] = img.style.backgroundImage.match(/url\(["']?(.*?)["']?\)/)?.[1];

             
            } );
    
            //Save that on local storage.    
            chrome.storage.local.set({ [message.title]: temp})
             

        
      }
    });
   
