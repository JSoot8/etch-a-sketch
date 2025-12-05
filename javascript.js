let sketchPad = document.querySelector('.sketch-pad');

sketchPadGenerate(16);

let resizeBtn = document.querySelector('.resize-button');
resizeBtn.addEventListener('click', () => {
    let sideAmount = prompt('How many squares per side?');
    sketchPadGenerate(parseInt(sideAmount));
});

function sketchPadGenerate (sideSize) {
    let counter = 0;
    while(sketchPad.children.length != 0){
        sketchPad.removeChild(sketchPad.lastChild);
    }

    sketchPad.style.setProperty('--grid-sides', sideSize);

    //square space is calculated by multiplying its side by itself.
    while(counter != sideSize ** 2) {
        let newSquare = document.createElement('div');
        newSquare.classList.add('sketch-square');
        sketchPad.appendChild(newSquare);
        counter++
    }
}

//make a pallete so can color the grid
//have a universal scope variable with the current color chosen
//when clicking on a square replace the background color to the one in the variable
//change the variable to whatever color is clicked on a pallete to the side or something