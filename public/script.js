document.getElementById("formulario").addEventListener("submit", async function (event) {
    event.preventDefault();

    const titulo = document.getElementById("titulo").value.trim();
    const descricao = document.getElementById("descricao").value.trim();

    if (!titulo || !descricao) {
        return alert("Preencha os campos todos");
    };

    const formData = new FormData(this);
    const data = {
        titulo: formData.get('titulo'),
        descricao: formData.get('descricao')
    }

    const resposta = await fetch("/enviar", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
    });

    const resultado = await resposta.text();
    alert(resultado);

    carregarTarefas();
});



// Função para carregar os Contactos da BD
async function carregarTarefas() {
    const res = await fetch("http://localhost:8000/enviar");
    const tarefas = await res.json();

    const ul = document.getElementById("works");
    ul.innerHTML = "";

    tarefas.forEach(work => {
        ul.innerHTML += `
                    <li>
                        <h3>${work.titulo}</h3>
                        <p>${work.descricao}</p>
                        <p>
                            <button style="background: #3480db;">Editar</button>
                            <button onclick="apagar(${work.id})" style="background: red;">Apagar</button>
                        </p>
                    </li>
                `;
    });
}
window.onload = carregarTarefas;

// Fetch Delete
async function apagar(id) {

    if (!confirm("Tem a certeza que pretende apagar essa tarefa?")) return;

    await fetch(`http://localhost:8000/enviar/${id}`, {
        method: "DELETE"
    });
    carregarTarefas();
}

//Filtrando as tarefas pelo título.
const filtro = document.getElementById('filtro');
const ul = document.getElementById('works');
const linhas = ul.getElementsByTagName("li");

filtro.addEventListener("keyup", function () {
    const filter = filtro.value.toLowerCase();

    for (let i = 0; i < linhas.length; i++) {
        const coluna = linhas[i].getElementsByTagName("h3")[0];

        if (coluna) {
            const texto = coluna.textContent.toLowerCase();

            linhas[i].style.display =
                texto.includes(filter) ? "" : "none";
        }
    }
});
