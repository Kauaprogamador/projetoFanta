//criação de uma timeline do GSAP com animações sicronizadas com o scroll
//gsap.registerPlugin(ScrollTrigger);

var tl = gsap.timeline({
    scrollTrigger:{
        trigger:'.two',
        start:'0% 95%',
        end: '70% 50%',
        scrub:true,
        markers:true,//depuração
    },
});

tl.to(
    '#fanta',
    {
        top: '120%', //quando move o elemento com id  FANTa para 120% para o topo
        left: '0%', // move o elemento da posição 0 para a esquerda

    },
    'orange'
);//nomeando a animação de Fanta como orange para sicronização

tl.to(
    '#laranja-cortada',
    {
        top:'160%', //quando move o elemento com id  FANTa para 23% para o topo
        left:'23%', // move o elemento da posição 23 para a esquerda

    },
    'orange'
);//nomeando a animação de Fanta como orange para sicronização
tl.to(
    '#laranja',
    {
        width:'15%',
        top:'160%', //quando move o elemento com id  FANTa para 23% para o topo
        right:'10%', // move o elemento da posição 23 para a esquerda

    },
    'orange'
);
tl.to(
    '#folha',
    {
        top:'95%',
       rotate:'530deg',
        left:'70%', // move o elemento da posição 23 para a esquerda

    },
    'orange'
);
tl.to(
    '#folha2',
    {
        top:'110%',
       rotate:'530deg',
        left:'0%', // move o elemento da posição 23 para a esquerda

    },
    'orange'
);
//OUTRA TIMELINE
var tl2 = gsap.timeline({
    scrollTrigger:{
        trigger:'.three',
        start:'0% 95%',
        end: '20% 50%',
        scrub:true,
        markers:true,//depuração
    },
});
tl2.from(
    '.lemon1',
    {
        rotate:'-90deg',
        left:'-100%',
        top:'110%',

    },
    'ca'
);
tl2.from(
    '#cocacola',
    {
        rotate:'-90deg',
        left:'-100%',
        top:'110%',

    },
    'ca'
);
tl2.from(
    '.lemon2',
    {
        rotate:'90deg',
        left:'100%',
        top:'110%',

    },
    'ca'
);
tl2.from(
    '#pepsi',
    {
        rotate:'90deg',
        left:'100%',
        top:'110%',

    },
    'ca'
);
tl2.to(
    '#laranja-cortada',
    {
        width:'18%',
        left:'42%',
        top:'204%',

    },
    'ca'
);
tl2.to(
    '#fanta',
    {
        width:'35%',
        left:'33%',
        top:'208%',

    },
    'ca'
);