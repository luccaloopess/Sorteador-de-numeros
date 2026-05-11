function sortear (){

    let quantidadeNumeros = parseInt(document.getElementById('quantidade').value);
    let limiteInf = parseInt(document.getElementById('de').value);
    let limiteSup = parseInt(document.getElementById('ate').value);
    console.log(quantidadeNumeros, limiteInf, limiteSup);
    if (limiteInf >= limiteSup){
        alert ('Definição do intervalo não foi concluida, verfique os dados informados e começe novamente!');
        limparCampo();
        return;
    }

    let listaNumerosSorteados = [];
    let numeroSorteado;

    // enquanto o fator i for menor que a quantidade de numeros a serem sorteados, sorteia novamente
    for (let i = 0; i < quantidadeNumeros; i++) {

        numeroSorteado = sortearNumero(limiteInf, limiteSup);

        if (quantidadeNumeros > limiteSup - limiteInf){
            alert ('A quantidade de números à serem sorteados é maior do que o intervalo escolhido, verifique os dados informados e começe novamente!');
            limparCampo();
            return;
        }

        // enquanto o numero sorteado estiver na lista de numeros sorteados, sorteia novamente, caso nao, inclua na lista de numeros sorteados (if includes, sorteia, else push)
        while(listaNumerosSorteados.includes(numeroSorteado)){
            return sortearNumero(limiteInf, limiteSup);
        }

        listaNumerosSorteados.push(numeroSorteado);
    }

    console.log(listaNumerosSorteados);
    let resultado = document.getElementById('resultado');
    resultado.innerHTML = `<label class="texto__paragrafo">Números sorteados: ${listaNumerosSorteados}</label>`;

    statusBotao();
}

function sortearNumero(min, max){
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

function limparCampo(){
    document.getElementById('quantidade').value = ' ';
    document.getElementById('de').value = ' ';
    document.getElementById('ate').value = ' ';
    document.getElementById('resultado').innerHTML = '<label class="texto__paragrafo">Números sorteados: nenhum até agora</label>';
}

function statusBotao(){
    let botao = document.getElementById('btn-reiniciar');
    if(botao.classList.contains('container__botao-desabilitado')){
        botao.classList.remove('container__botao-desabilitado');
        botao.classList.add('container__botao');
    } else {
        botao.classList.remove('container__botao');
        botao.classList.add('container__botao-desabilitado');
    }
}
function reiniciarJogo(){
    statusBotao();
    limparCampo();


    
}

