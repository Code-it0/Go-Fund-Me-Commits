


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
    const Cmove = getComputerMove();
    result(Pmove, Cmove);
}
function result(Pmove, Cmove) {
    let result = '';
    if (Pmove === Cmove) {
        result = 'TIE';
    }
    else if (Pmove === 'paper' && Cmove === 'rock' || Pmove === 'scissor' && Cmove === 'paper' || Pmove === 'rock' && Cmove === 'scissor') {
        result = 'YOU WIN';
    }
    else {
        result = 'YOU LOSE';
    }
    alert(`Computer Picked ${Cmove}. ${result}!`);
}
