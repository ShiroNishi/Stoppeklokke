

// STOPPEKLOKKE
let timer = 0;
let runde = 0;
let intervall = null;

function tellSekunder(){
    timer ++;
    document.getElementById('timer').innerHTML = `${timer}`
}

function startTimer(){
    intervall = setInterval(tellSekunder, 1000);
    // starter så fort man definerer setInterval
}

function stopTimer(){
    clearInterval(intervall);
}

function lagRunde(){
    runde = timer;
    timer = -1
    document.getElementById('runde').innerHTML += `${runde}, `
}
