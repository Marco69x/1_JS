function verificarCarro() {
let marca = document.getElementById("marca").ariaValueMax.trim().toLowerCase();
let ano = Number(document.getElementById("ano").value);

let mensagem = "";

if (marca === "bmw") {
    mensagem += "Máquina excelente! Desempenho e qualidade garantidos.\n";
} else if (marca === "uno") {
    mensagem += "Uno também é excelente e é melhor que a bmw.\n";
} else {
    mensagem += "<Marca não avaliada.\n";
}


if (marca === "bmw" || marca === "uno") {
    mensagem += "Você escolheu uma das marcas do comparativo principal.\n";
}

if (marca === "bmw" && ano >= 2020) {
    mensagem += "Combo: Uma BMW moderna! Tecnologia de ponta.\n";
}

document.getElementById("resultado").innerText = mensagem;
}