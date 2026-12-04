const botoes=document.querySelectorAll('.btn-gerenciar');
const conteudos=document.querySelectorAll('.conteudo-gestao');

botoes.forEach(botao=>{
    botao.addEventListener('click',()=>{
        const secao=botao.dataset.section;
        conteudos.forEach(conteudo=>{
            conteudo.classList.remove('ativo');
        });
        document.getElementById(secao).classList.add('ativo');
    });
});