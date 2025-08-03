const gridSizeDefault = 16;
const gridContainer = document.getElementById('grid-container');
const newGridButton = document.getElementById('new-grid-button');

function makeTiles(gridSize){
    for (let row = 0; row < gridSize; row++) {
        flexPercent = `${100 / gridSize}%`;
        for (let col = 0; col < gridSize; col++) {
            const tile = document.createElement('div');
            tile.id = 'tile';
            tile.style.flex = `0 0 ${flexPercent}`;
            tile.style.background = 'white';
            tile.style.aspectRatio = 1;
            tile.addEventListener('mouseover', () => {
                tile.style.background = 'black';
            });
            gridContainer.appendChild(tile);
        }
    }
}

function clearGrid(){
    while(gridContainer.firstChild){
        gridContainer.removeChild(gridContainer.firstChild);
    }
}

function gridPrompt(){
    gridSize = prompt("enter the size of the new grid");
    clearGrid();
    makeTiles(gridSize);
}

newGridButton.addEventListener('click', gridPrompt);

makeTiles(gridSizeDefault);
