let contasorte = 0;
let contaazar = 0;

function sorte() {
    let min = 1;
    let max = 100;
    let dif = max - min + 1;
    let aleatorio = Math.random();
    let num = min + Math.trunc(dif * aleatorio);
    let mostrar = document.getElementById('resultado');

    if (num > 50) {
        contasorte++;
        mostrar.innerHTML = `<h1>SORTE: ${contasorte}</h1><img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR89yFTkDG8-q3llzYVD9NNLmkfjaP8yOM-ksdbUyA-1w&s=10">`;
    } else {
        contaazar++;
        mostrar.innerHTML = `<h1>AZAR: ${contaazar}</h1><img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRUnzF9ZUnEU_kUQm15UhreXid6IaFLgr6RFstRvqYltQ&s=10">`;
    }
}
