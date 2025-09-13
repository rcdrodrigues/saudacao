const {saudacaoMensagem} = require ('../src/saudacao')
const {expect} = require ('chai');

describe ('Testando a mensagem de Saudação', function(){
    it ('Deve mostrar a mensagem Ricardo tudo Bem ?', function(){
        const mensagem = saudacaoMensagem ('Ricardo', 'Tudo bem ?');
        expect (mensagem).to.equal('Olá, Ricardo! Tudo bem ?');
    });

    it ('Deve mostrar a mensagem Maria tudo Bem ?', function(){
        const mensagem = saudacaoMensagem ('Maria', 'Tudo bem ?');
        expect (mensagem).to.equal('Olá, Maria! Tudo bem ?');
    });
});