//get the emojis ahehfewf

document.getElementById("createStack").addEventListener("click", addStack)

    async function addStack (){

        const ask =  prompt("Name the stack!")
  
        if (ask !== null && ask !== "")
        {
            //Get the emojis  by asking the content script 
        chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
         chrome.tabs.sendMessage(tabs[0].id, { action: "addStack", title: ask });
        });
        

        
        }
        else {
            alert('Sorry, your input was Null')
        }
    
       
    }

document.getElementById("storageList").addEventListener("click", function(){
    chrome.storage.local.get(null).then((data) => {
        console.log(data);
    })
    

}
);
    

  