function EnviarFormulario(){
    //Criar objeto JSON com valores introduzidos
    
    let contaCliente = new Object();
    contaCliente.nome = document.getElementById("nome").value
    contaCliente.sobrenome = document.getElementById("sobrenome").value
    contaCliente.datadenascimento = document.getElementById("datadenascimento").value
    contaCliente.rg = document.getElementById("rg").value
    contaCliente.cpf = document.getElementById("cpf").value
    contaCliente.nacionalidade = document.getElementById("nacionalidade").value
    contaCliente.naturalidade = document.getElementById("naturalidade").value
    contaCliente.altura = document.getElementById("altura").value
    contaCliente.peso = document.getElementById("peso").value
    contaCliente.playlist = document.getElementById("playlist").value
    contaCliente.estilomusical = document.getElementById("estilomusical").value
    
    //converter para string json
    
    let meuJson = JSON.stringify(contaCliente)
    console.log(contaCliente.valueOf())
    
    }