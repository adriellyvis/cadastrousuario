let usuarios = [];
let editandoIndex = null;

const listaUI = document.getElementById("lista");
const btnSalvar = document.getElementById("btn-salvar");
const btnOrdenar = document.getElementById("btn-ordenar");
const campoBusca = document.getElementById("campo-busca");

btnSalvar.addEventListener("click", function() {
    const nome = document.getElementById("nome").value.trim();
    const idade = document.getElementById("idade").value;
    const email = document.getElementById("email").value.toLowerCase();
    const codigo = document.getElementById("codigo").value;

    if (nome.indexOf(" ") === -1) {
        alert("Por favor, digite o nome completo (nome e sobrenome).");
        return;
    }

    if (!email.endsWith("@gmail.com")) {
        alert("O email deve ser do tipo @gmail.com");
        return;
    }

    if (idade < 18) {
        alert("Apenas maiores de 18 anos podem se cadastrar.");
        return;
    }

    if (codigo.length < 7) {
    alert("O código deve ter pelo menos 7 números!");
    return; 

    }

    if (nome === "" || email === "" || codigo === "") {
        alert("Preencha todos os campos!");
        return;
    }

    if (editandoIndex === null) {
        usuarios.push({ nome, idade, email, codigo });
    } else {
        usuarios[editandoIndex] = { nome, idade, email, codigo };
        editandoIndex = null;
        btnSalvar.innerText = "Salvar Usuário";
    }

    limparCampos();
    listar();
});

function listar() {
    listaUI.innerHTML = "";
    usuarios.forEach((user, index) => {
        const li = document.createElement("li");
        li.innerHTML = `
            <b>${user.nome}</b> - ${user.idade} anos <br>
            ${user.email} (Cód: ${user.codigo})
            <button class="btn-editar">Editar</button>
            <button class="btn-remover">Remover</button>
            <hr>
        `;

        li.querySelector(".btn-editar").addEventListener("click", function() {
            document.getElementById("nome").value = user.nome;
            document.getElementById("idade").value = user.idade;
            document.getElementById("email").value = user.email;
            document.getElementById("codigo").value = user.codigo;
            editandoIndex = index;
            btnSalvar.innerText = "Atualizar Dados";
        });

        li.querySelector(".btn-remover").addEventListener("click", function() {
            usuarios.splice(index, 1);
            listar();
        });

        listaUI.appendChild(li);
    });
}

btnOrdenar.addEventListener("click", function() {
    usuarios.sort((a, b) => a.nome.localeCompare(b.nome));
    listar();
});

campoBusca.addEventListener("keyup", function() {
    const termo = campoBusca.value.toLowerCase();
    const itens = listaUI.getElementsByTagName("li");
    for (let i = 0; i < itens.length; i++) {
        if (itens[i].innerText.toLowerCase().includes(termo)) {
            itens[i].style.display = "";
        } else {
            itens[i].style.display = "none";
        }
    }
});

function limparCampos() {
    document.getElementById("nome").value = "";
    document.getElementById("idade").value = "";
    document.getElementById("email").value = "";
    document.getElementById("codigo").value = "";
}