const btn=document.getElementById("btn");
const quoteBox=document.getElementById("quoteBox");
const quote1=document.getElementById("quote");
const character=document.getElementById("character");
const anime1=document.getElementById("anime");

const url="https://yurippe.vercel.app/api/quotes?character=ichigo";

btn.addEventListener('click',async()=>{
    btn.textContent="Loading...";
    try{
        const response=await fetch(url);
        const data=await response.json();
        quoteData=data[0];
        // quote1.textContent=quoteData.quote;
        // character.textContent=quoteData.character;
        // anime1.textContent=quoteData.show;
        quote1.textContent=`${quoteData.quote}`;
        character.textContent=`${quoteData.character}`;
        anime1.textContent=`${quoteData.show}`;
        quoteBox.classList.remove('hidden');
    }catch(error){
        console.log("Error");
    }
    finally{
        btn.textContent="Get ";
    }
})


