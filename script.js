document.getElementById('formCadastro').addEventListener('submit', function(event) {
    event.preventDefault();
    
    const nome = document.getElementById('nome').value;
    const mensagemDiv = document.getElementById('mensagem');

    // DESENVOLVEDOR A: CAPTURE O VALOR DO INPUT DE EMAIL AQUI


    // DESENVOLVEDOR B: CAPTURE O VALOR DA SENHA E FAÇA A VALIDAÇÃO DE TAMANHO AQUI
    const senha = document.getElementById('senha').value;
    const campoSenha = document.getElementById('senha');
    const mensagemValidacaoSenha = document.getElementById('mensagem');
    if(senha.length < 6) {
        event.preventDefault();

        campoSenha.classList.add('erro');
        mensagemDiv.innerText = "A senha deve ter pelo menos 6 caracteres!";
        mensagemDiv.style.color = "red";
    } else {
        mensagemDiv.innerText = `Usuário ${nome} cadastrado com sucesso! Senha validada!`;
        mensagemDiv.style.color = "green";
    }
    

    // LÓGICA DE EXIBIÇÃO
    // Ambos os alunos precisarão ajustar esta mensagem conforme suas respectivas tarefas
    
    //mensagemValidacaoSenha.innerText = "Senha válida!";
    
});