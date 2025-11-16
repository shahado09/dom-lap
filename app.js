// const
const buttonNumberElement =document.querySelectorAll('.button.number')
const buttonOperatorElement =document.querySelectorAll('.button.operator')
const buttonEqualsElement =document.querySelector('.button.equals')
const displayElement =document.querySelector('.display')
console.log(buttonNumberElement)
console.log(buttonOperatorElement)
console.log(buttonEqualsElement)
console.log(displayElement)
console.log(buttonEqualsElement)

let firstNum
let secondNum=""
let operator= null


// displayNumbers
for(let i=0;i<buttonNumberElement.length;i++){

    buttonNumberElement[i].addEventListener('click',function(){

        displayElement.textContent+=buttonNumberElement[i].textContent

    }
)
  
}

// Operator 
for(let i=0;i<buttonOperatorElement.length;i++){
    buttonOperatorElement[i].addEventListener('click',function(){
    firstNum =displayElement.textContent
    console.log(firstNum)
        operator= buttonOperatorElement[i].textContent
        displayElement.textContent=''
    }
)}

// finalNum
function finalNum(){
secondNum=displayElement.textContent
        let result=0
        if(operator==='+')
            result=Number(firstNum)+Number(secondNum)

        else if(operator==='-')
            result=Number(firstNum)-Number(secondNum) 
        else if(operator==='/')
            result=Number(firstNum)/Number(secondNum) 

        else if(operator==='*')
            result=Number(firstNum)*Number(secondNum)  

        displayElement.textContent=result

}

buttonEqualsElement.addEventListener('click',finalNum)

