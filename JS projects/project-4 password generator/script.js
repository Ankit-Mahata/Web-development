let pass=document.querySelector("#password");
let copy=document.querySelector("#copy");
let lvalue=document.querySelector("#lengthValue");
let length=document.querySelector("#length");
let generator=document.querySelector("#generator");
let selector=document.querySelector("#characterSelection");

length.addEventListener("change",function(){
    console.log(length.value);
    lvalue.textContent=length.value;
});

let Uppercase="ABCDEFGHIJKLMNOPQRSTUVWXYZ";
let Lowercase="abcdefghijklmnopqrstuvwxyz";
let Numbers="0123456789";
let Symbols="!@#$%^&*";
let selected="";

selector.addEventListener("click",function(data){
    let characters="";
    let list=selector.querySelectorAll("input");

    for(let i=0; i<4; i++){
    if(list[i].id==="Uppercase"){
        if(list[i].checked)
        {
            characters+=Uppercase;
        }
    }
    if(list[i].id==="Lowercase"){
        if(list[i].checked)
        {
            characters+=Lowercase;
        }
    }
    if(list[i].id==="Numbers"){
        if(list[i].checked)
        {
            characters+=Numbers;
        }
    }
    if(list[i].id==="Symbols"){
        if(list[i].checked)
        {
            characters+=Symbols;
        }
    }
}
    console.log(characters);
    selected=characters;

    /* this approach is very inefficient
    
    yaha harek input element ko lagi numbers ko condition
    check garnu pari rako chha 

    yesko satta id's lai mapping garera garyo vane aja sajilo

    const charSets = {
    Uppercase: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
    Lowercase: "abcdefghijklmnopqrstuvwxyz",
    Numbers: "0123456789",
    Symbols: "!@#$%^&*"
};

selector.addEventListener("change", function() { // 'click' भन्दा 'change' राम्रो हुन्छ
    let characters = "";
    const inputs = selector.querySelectorAll("input");

    inputs.forEach(input => {
        if (input.checked) {
            // input.id (जस्तै 'Uppercase') ले सिधै Object बाट value झिक्छ
            characters += charSets[input.id]; 
        }
    });

    console.log(characters);
});
    
    */
})



// password generator


generator.addEventListener("click",function(){

let password="";
let blueprint="";
let iteration=Number(length.value);
if(selected==""){ // if neither of checkbox is checked then by default password is generated from all combination
    blueprint=Uppercase+Lowercase+Numbers+Symbols;
    console.log(blueprint);
}
else{
    blueprint=selected;
    console.log(blueprint);
}

// now including At least one character from each selected category.
// after appending one character from each category , the remaining length of password can be by random generatio
// after that we will  shuffle that password for random position of characterrs


let category=selector.querySelectorAll("input");
console.log(category);
category.forEach(function(input){
    if(input.checked){
        if(input.id==="Uppercase")
        {
           let index= Math.floor(Math.random()*Uppercase.length);
           password+=Uppercase[index];
        }
        if(input.id==="Lowercase")
        {
           let index= Math.floor(Math.random()*Lowercase.length);
           password+=Lowercase[index];
        }
        if(input.id==="Numbers")
        {
           let index= Math.floor(Math.random()*Numbers.length);
           password+=Numbers[index];
        }
        if(input.id==="Symbols")
        {
           let index= Math.floor(Math.random()*Symbols.length);
           password+=Symbols[index];
        }
    }
});

// iteration is the length of password according to slider
// since , the number of characters equal number of categories selected are already included 
// now the number of iteration to generate random password should be 
// iteration=total length - characters already included
// We will pick a random character as many times as the length of the password.
iteration=Number(length.value)-password.length;
console.log(iteration);
for(let i=0; i<iteration; i++){
    let index=Math.floor(Math.random()*blueprint.length);
    password+=blueprint[index]; 
}
console.log(password);


// shuffling
let arr = password.split("");
for (let i = arr.length - 1; i > 0; i--) {

    let j = Math.floor(Math.random() * (i + 1));

    [arr[i], arr[j]] = [arr[j], arr[i]];

}
password = arr.join("");

console.log("shuffled : ",password);


 // displaying password

 pass.textContent=password;
 pass.style.fontWeight="bold";
 pass.style.fontSize="15px";
});




// copying password to Clipboard

let defaultMsg="Password will appear here...";
copy.addEventListener("click", async function() {
    if(pass.textContent!==defaultMsg)
    {
    await navigator.clipboard.writeText(pass.textContent);
    console.log("Password copied!");
    let toaster=document.querySelector(".toaster");
    toaster.style.display="initial";
    setTimeout(function(){
        toaster.style.display="none";
    },2000)
    }
});