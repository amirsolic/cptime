//generate cells of rubik cube
document.querySelectorAll('.face').forEach(face => {
    for (let i = 0; i < 9; i++){
        face.appendChild(document.createElement('div'));
    }
});

//logic of 3*3 rubik cube
const cube = {
    U: Array(9).fill('white'), //up
    D: Array(9).fill('yellow'), //down
    L: Array(9).fill('orange'), //left
    R: Array(9).fill('red'), //right
    F: Array(9).fill('green'), //front
    B: Array(9).fill('blue') //back
};

function renderface(facekey, faceElement){
    const cells = faceElement.children;
    cube[facekey].forEach((color, i) => {
        cells[i].style.backgroundcolor = color;
    })
};

function rendercube(){
    renderface('U', document.querySelector('.face.top'))
    renderface('D', document.querySelector('.face.bottom'))
    renderface('L', document.querySelector('.face.left'))
    renderface('R', document.querySelector('.face.right'))
    renderface('F', document.querySelector('.face.front'))
    renderface('B', document.querySelector('.face.back'))
};
 rendercube()