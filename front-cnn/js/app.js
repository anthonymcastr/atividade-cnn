let alvoSelecionado = null;
let pontuacao = 0;
let acertos = 0;

const slots =
document.querySelectorAll(".slot");

slots.forEach(slot => {

    slot.addEventListener("click", () => {

        slots.forEach(s =>
            s.classList.remove("selected")
        );

        slot.classList.add("selected");

        alvoSelecionado =
        slot.dataset.target;

        document.getElementById(
            "objetivo"
        ).innerText =
        `Envie uma imagem de: ${alvoSelecionado}`;
    });

});

document
.getElementById("analisar")
.addEventListener("click", enviarImagem);

async function enviarImagem(){

    if(!alvoSelecionado){

        alert(
            "Selecione uma peça primeiro."
        );

        return;
    }

    const arquivo =
    document.getElementById("imagem")
    .files[0];

    if(!arquivo){

        alert(
            "Selecione uma imagem."
        );

        return;
    }

    const formData =
    new FormData();

    formData.append(
        "image",
        arquivo
    );

    try{

        const response =
        await fetch(
            "http://localhost:3000/infer",
            {
                method:"POST",
                body:formData
            }
        );

        const resultado =
        await response.json();

        const classeDetectada =
        resultado.predictedClass;

        const confianca =
        (
            resultado.confidence * 100
        ).toFixed(2);

        const slotAtual =
        document.querySelector(
            `[data-target="${alvoSelecionado}"]`
        );

        if(
            classeDetectada ===
            alvoSelecionado
        ){

            slotAtual.classList.remove(
                "error"
            );

            slotAtual.classList.add(
                "success"
            );

            document
            .getElementById(
                "resultado"
            )
            .innerHTML =

            `✅ Correto!
            <br>
            ${classeDetectada}
            (${confianca}%)
            `;

            pontuacao += 100;
            acertos++;

        }
        else{

            slotAtual.classList.remove(
                "success"
            );

            slotAtual.classList.add(
                "error"
            );

            document
            .getElementById(
                "resultado"
            )
            .innerHTML =

            `
            ❌ Incorreto
            <br><br>

            Esperado:
            ${alvoSelecionado}

            <br>

            Detectado:
            ${classeDetectada}

            <br>

            Confiança:
            ${confianca}%
            `;

            pontuacao -= 25;
        }

        document
        .getElementById("score")
        .innerText =
        `Pontuação: ${pontuacao}`;

        if(acertos === 6){

            setTimeout(() => {

                alert(
                    "🏆 Computador Completo!"
                );

            },500);

        }

    }
    catch(error){

        console.error(error);

        alert(
            "Erro ao conectar API"
        );
    }
}