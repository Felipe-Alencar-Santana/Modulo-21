$(document).ready(function(){
    $('#cep').mask('00000-000');

    $('#btn-cep').click(function(){
        const cep = $('#cep').val();
        const endpoint = `https://viacep.com.br/ws/${cep}/json/`;
        const button = $(this);
        $(button).find('i').addClass('d-none');
        $(button).find('span').removeClass('d-none');

        fetch(endpoint).then(function(resposta){
            return resposta.json();
        }).then(function(json){
            const logradouro = json.logradouro;
            const bairro = json.bairro;
            const cidade = json.localidade;
            const uf = json.uf;
            const endereco = `${logradouro}, ${bairro} - ${cidade} - ${uf}`;

            $('#endereco').val(endereco);
            
        })
        .catch(function(erro){
            alert('Ocorreu um erro: ', erro);
        
        })
        .finally(function(){
            $(button).find('i').removeClass('d-none');
            $(button).find('span').addClass('d-none');
        })
    })

    $('#formulario').submit(function(evento){
        evento.preventDefault();
        if($('#nome').val().length == 0){
            throw new Error('O campo nome é obrigatório');
        }
    })
})