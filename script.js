const form = document.getElementById('formNotas');
const resultado = document.getElementById('resultado');
const btnPreencher = document.getElementById('preencherNotas');

// Função para gerar número aleatório entre 0 e 10 com 1 casa decimal
function gerarNotaAleatoria() {
    return Math.round(Math.random() * 100) / 10; // ex: 0.0 a 10.0
}

// Preencher automaticamente as notas
btnPreencher.addEventListener('click', () => {
    document.getElementById('n1').value = gerarNotaAleatoria();
    document.getElementById('n2').value = gerarNotaAleatoria();
    document.getElementById('n3').value = gerarNotaAleatoria();
    resultado.textContent = ''; // limpa resultado anterior
});

// Calcular média ao submeter
form.addEventListener('submit', function(event) {
    event.preventDefault(); // impede envio do formulário

    let n1 = parseFloat(document.getElementById('n1').value);
    let n2 = parseFloat(document.getElementById('n2').value);
    let n3 = parseFloat(document.getElementById('n3').value);

    if (isNaN(n1) || isNaN(n2) || isNaN(n3)) {
        resultado.textContent = "Por favor, insira todas as notas corretamente.";
        return;
    }

    let media = (n1 + n2 + n3) / 3;
    resultado.textContent = `Notas: N1=${n1}, N2=${n2}, N3=${n3} → Média: ${media.toFixed(2)}`;
});