//Calculadora

const display = document.querySelector("#display");
const buttons = document.querySelectorAll(".calculadora button:not(#power)"); 


buttons.forEach((btn) => {
    btn.addEventListener("click", () =>{
        if(btn.id === "="){
            display.value = eval(display.value);
        } else if ( btn.id === "ac"){
            display.value = "";
        } else if ( btn.id === "de"){
            display.value = display.value.slice(0,-1);
        } 
        else{
            display.value += btn.textContent;
        }
    });
});


const powerBtn = document.querySelector("#power");

let isOn = false; // calculadora apagada al inicio

powerBtn.addEventListener("click", () => {
  isOn = !isOn; // cambia el estado

  if (isOn) {
    powerBtn.textContent = "ON";
    powerBtn.classList.add("on");
    display.value = ""; // limpia el display
    buttons.forEach(btn => btn.disabled = false); // habilita botones
  } else {
    powerBtn.textContent = "OFF";
    powerBtn.classList.remove("on");
    display.value = ""; 
    buttons.forEach(btn => btn.disabled = true); // deshabilita botones
  }
});

// Inicialmente calculadora apagada
buttons.forEach(btn => btn.disabled = true);

