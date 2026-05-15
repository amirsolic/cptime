document.querySelectorAll('.face').forEach(face => {
    for (let i = 0; i < 9; i++){
        face.appendChild(document.createElement('div'));
    }
});