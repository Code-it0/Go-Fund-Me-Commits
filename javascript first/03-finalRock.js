let score = JSON.parse(localStorage.getItem('score')) || {'player':0,'computer':0,'tie':0,};
let Results = JSON.parse(localStorage.getItem('Results')) || {'result':'Make Your Move!','moves':''};

//playing game through keyboard
document.addEventListener('keydown', (event)=>{
    if(event.key === 'r' || event.key === 'R') playgame('rock');
    else if(event.key === 'p' || event.key === 'P') playgame('paper');
    else if(event.key === 's' || event.key === 'S') playgame('scissor');
    else if(event.key ==='Escape') playgame('Reset');
    else if(event.key ==='A') autoplay();
});

//displaying previous scores
document.getElementById('player-score').textContent = score.player;
document.getElementById('computer-score').textContent = score.computer;
document.getElementById('tie-score').textContent = score.tie;
//displaying previous results
document.getElementById('displayresult').innerHTML = Results.result;
document.getElementById('resultDetails').innerHTML= Results.moves;

let play = false;
let intervalID ;

//secret autoplaycommand;
function autoplay(){
    if(!play){
        document.querySelector('.playbtn').innerHTML = `<button onclick = 'autoplay()' >Stop</button>`;
        intervalID =setInterval( ()=>
        playgame(getComputerMove())
        ,2000);
        play=true;
    }
    else{
        clearInterval(intervalID);
        play=false;
        document.querySelector('.playbtn').innerHTML =`<button onclick = 'autoplay();'>Autoplay</button>`;
    }
}

function getComputerMove() {
    const random = Math.random();
    if (random <= 1 / 3) {
        return 'rock';
    }
    else if (random <= 2 / 3 && random > 1 / 3) {
        return 'paper';
    }
    else {
        return 'scissor';
    }

}
function playgame(Pmove) {
    const Cmove =  getComputerMove();
    const winner = result(Pmove, Cmove);
    updateScore(winner);
    updateResult(winner,Pmove,Cmove);
}
function result(Pmove, Cmove) {
    let winner = 'TIE';
    if (Pmove === 'Reset'){
        winner =  'Reset';
    }
    else if (Pmove === Cmove) {
        winner = 'TIE';
    }
    else if (Pmove === 'paper' && Cmove === 'rock' || Pmove === 'scissor' && Cmove === 'paper' || Pmove === 'rock' && Cmove === 'scissor') {
        winner = 'player';
    }
    else {
        winner = 'computer';
    }
    return winner;
}


function updateScore(winner) {
    if (winner === 'player') {
        score.player += 1;
        }
    else if (winner === 'computer') {
        score.computer += 1;    
    }
    else if (winner === 'Reset') {
        score.player = 0;
        score.computer = 0;
        score.tie = 0;
    }
    else if (winner === 'TIE') {
        score.tie += 1;
    }
    document.getElementById('player-score').textContent = score.player;
    document.getElementById('computer-score').textContent = score.computer;
    document.getElementById('tie-score').textContent = score.tie;
    localStorage.setItem('score',JSON.stringify(score));
}

function updateResult(winner,Pmove,Cmove) {
    if (winner === 'player') {        
        Results.result = 'Your WON!';
        Results.moves = `Your move: ${Pmove} - Computer's move: ${Cmove}`;
    }
    else if (winner === 'computer') {
        Results.result = 'You Lost!';
        Results.moves = `Your move: ${Pmove} - Computer's move: ${Cmove}`;
    }
    else if (winner === 'Reset') {
        Results.result = 'Make Your Move!';
        Results.moves = '';
    }
    else if (winner === 'TIE') {
        Results.result = 'TIE!';
        Results.moves = `Your move: ${Pmove} - Computer's move: ${Cmove}`;

    }
    //results
    document.getElementById('displayresult').innerHTML = Results.result;
    document.getElementById('resultDetails').innerHTML= Results.moves;
    localStorage.setItem('Results',JSON.stringify(Results));
}