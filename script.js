//VARIABLES
const buttons = document.querySelector('.buttons');
const resultField = document.getElementById('result');
//let fN = '';
//let sN = '';
let operator = '';
let result = '';
let operationFactors = [];
let currentNumber = '';

//BUTTONS
allButtons = document.querySelectorAll('.but');
buttonsArray = Array.from(allButtons);
for (let i = 0; i < buttonsArray.length; i++){
    if (buttonsArray[i].id != '='){
    setupEvents(buttonsArray[i]);//we take every button and apply eventlistener that uses the button's id as value when clikcked on
    };
};
buttonsArray[14].addEventListener('click', ()=>{
    equal();
});

//OPERATIONS
function add (fN, sN){return fN + sN;};
function subtract(fN, sN){return fN - sN};
function multipy(fN, sN){return fN * sN};
function divide (fN, sN){
    if (secondNumber == 0){
        return 'ERROR DIVISION WITH 0';
    }
    return fN / sN;
};
function operate (operator){
    if (operator == '+'){
        return add();
    }
    else if(operator == '-'){
        return subtract();
    }
    else if(operator == '*'){
        return multiply();
    }
    else if(operator == '/'){
        return divide();
    }
};

//FUNCTIONS
function equal(){
    operationFactors.push(currentNumber);
    if (operationFactors[1] == '+'){
        result = add(operationFactors[0],operationFactors[2]);
        updateResult();
        currentNumber = result;
        operationFactors.length = 0;
    } else if (operationFactors[1] == '-'){
        result = subtract(operationFactors[0], operationFactors[2])
        updateResult();
        currentNumber = result;
        operationFactors.length = 0;
    }
    }
function updateResult(){
    resultField.innerText = result;
};

function setupEvents (element){
    element.addEventListener('click', ()=> {
        //needs work

        if (element.id == '+' ||
            element.id == '-' ||
            element.id == '*' ||
            element.id == '/'){
                if (operationFactors.length == 2){
                    //if too many numbers
                    operationFactors.push(Number(currentNumber));
                    currentNumber = '';
                    equal();
                    operationFactors.push(result);
                    operationFactors.push(element.id);
                    result += element.id;
                    updateResult();

                } else {
                    //normal case
                    operationFactors.push(Number(currentNumber));
                    operationFactors.push(element.id);
                    currentNumber = '';
                    result += element.id;
                    updateResult();
                }
                
                }
        else {
            currentNumber += element.id;
            result += element.id;
            updateResult();
        }
        

    })
};

function parseNumber(){
    
}
