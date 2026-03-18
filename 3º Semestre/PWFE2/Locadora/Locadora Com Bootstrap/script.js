const modalCli = document.getElementById("modalCli");
var filmes = JSON.parse(localStorage.getItem("filmes")) || [];
renderizarTabela();

function salvarLocal() {
    localStorage.setItem("filmes", JSON.stringify(filmes));
    window.location.reload();
}

function abrirModal() {
    modalCli.style.display = "block";
}

function fecharModal() {
    modalCli.style.display = "none";
}

const formCli = document.querySelector('#formCli');
formCli.addEventListener("submit", e => {
    e.preventDefault();

    const obj = {
        titulo: formCli.titulo.value,
        lancamento: formCli.lancamento.value,
        produtora: formCli.produtora.value,
        genero: formCli.genero.value,
        foto: formCli.foto.value
    }

    filmes.push(obj);
    salvarLocal();
});

function renderizarTabela() {
    const corpo = document.getElementById('dados');
    corpo.innerHTML = "";

    filmes.forEach((c, i) => {
        corpo.innerHTML += `
        <tr>
            <td>${c.titulo}</td>
            <td>${c.lancamento}</td>
            <td>${c.produtora}</td>
            <td>${c.genero}</td>
            <td><img src="${c.foto}" width="60"></td>
            <td><button class="btn btn-danger btn-sm" onclick="excluir(${i})">Excluir</button></td>
        </tr>
        `;
    })
}

function excluir(indice) {
    filmes.splice(indice, 1);
    salvarLocal();
}