//VARIABLES
const buttons = document.querySelector('.buttons');
const resultField = document.getElementById('result');
let fN = '';
let sN = '';
let operator = '';
let result = '';
let operationFactors = [];

//BUTTONS
allButtons = document.querySelectorAll('.but');
buttonsArray = Array.from(allButtons);
for (let i = 0; i < buttonsArray.length; i++){
    console.log(buttonsArray[i].id);
    setupEvents(buttonsArray[i]);
};

//OPERATIONS
function add (){return fN + sN;};
function subtract(){return fN - sN};
function multipy(){return fN * sN};
function divide (){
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
function updateResult(){
    resultField.innerText = result;
};

function setupEvents (element){
    element.addEventListener('click', ()=> {
        if (operationFactors.length > 3){
            //Calculate and update
        }
        else {
            operationFactors.push(element.id);
        }
        result += element.id;
        updateResult();

    });
};
