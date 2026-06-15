let totalProjeto = 0;

function adicionarTarefa(){

    const nome = document.getElementById("nome").value;
    const horas = Number(document.getElementById("horas").value);
    const valorHora = Number(document.getElementById("valorHora").value);
    const desconto = Number(document.getElementById("desconto").value);
    const urgencia = Number(document.getElementById("urgencia").value);

    if(nome === "" || horas <= 0 || valorHora <= 0){
        alert("Preencha todos os campos.");
        return;
    }

    let valorTarefa = horas * valorHora;

    // desconto
    valorTarefa = valorTarefa - (valorTarefa * desconto / 100);

    // urgência
    valorTarefa = valorTarefa + (valorTarefa * urgencia / 100);

    totalProjeto += valorTarefa;

    const lista = document.getElementById("listaTarefas");

    lista.innerHTML += `
        <div class="tarefa">
            <h3>${nome}</h3>
            <p>Horas: ${horas}</p>
            <p>Valor por hora: R$ ${valorHora.toFixed(2)}</p>
            <p>Desconto: ${desconto}%</p>
            <p>Urgência: ${urgencia}%</p>
            <p><strong>Total: R$ ${valorTarefa.toFixed(2)}</strong></p>
        </div>
    `;

    document.getElementById("total").innerHTML =
        `Total: R$ ${totalProjeto.toFixed(2)}`;

    document.getElementById("nome").value = "";
    document.getElementById("horas").value = "";
    document.getElementById("valorHora").value = "";
    document.getElementById("desconto").value = "";
    document.getElementById("urgencia").value = "0";
}

function resetar(){
    totalProjeto = 0;

    document.getElementById("listaTarefas").innerHTML = "";

    document.getElementById("total").innerHTML =
        "Total: R$ 0,00";
}