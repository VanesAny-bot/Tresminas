/* =========================================================
   UTILIDADES
========================================================= */

const header = document.querySelector(".header");

function scrollSuavePara(
    elemento,
    offsetExtra = 0,
    usarOffsetHeight = false
) {
    if (!elemento) return;

    const alturaHeader = header
        ? (
            usarOffsetHeight
                ? header.offsetHeight
                : header.getBoundingClientRect().height
        )
        : 0;

    const topo =
        elemento.getBoundingClientRect().top +
        window.scrollY -
        alturaHeader -
        offsetExtra;

    window.scrollTo({
        top: topo,
        behavior: "smooth"
    });
}


function atualizarBotaoMostrarMais(
    botao,
    aberto
) {
    if (!botao) return;

    botao.setAttribute(
        "aria-expanded",
        String(aberto)
    );

    const label =
        botao.querySelector(
            ".mostrar-mais-label"
        );

    const icon =
        botao.querySelector(
            ".mostrar-mais-icon"
        );

    if (label) {
        label.textContent =
            aberto
                ? "Mostrar menos"
                : "Mostrar mais";
    }

    if (icon) {
        icon.textContent =
            aberto
                ? "−"
                : "+";
    }
}


function definirEstadoAccordion(
    grupo,
    botaoSelector,
    iconSelector,
    aberto
) {
    grupo.classList.toggle(
        "aberto",
        aberto
    );

    const botao =
        grupo.querySelector(
            botaoSelector
        );

    const icon =
        grupo.querySelector(
            iconSelector
        );

    if (botao) {
        botao.setAttribute(
            "aria-expanded",
            String(aberto)
        );
    }

    if (icon) {
        icon.textContent =
            aberto
                ? "−"
                : "+";
    }
}


function configurarAccordionExclusivo({
    grupos,
    botaoSelector,
    iconSelector,
    aoAlterar
}) {

    grupos.forEach((grupo) => {

        const botao =
            grupo.querySelector(
                botaoSelector
            );

        if (!botao) return;

        botao.addEventListener(
            "click",
            () => {

                const vaiAbrir =
                    !grupo.classList.contains(
                        "aberto"
                    );

                grupos.forEach(
                    (outroGrupo) => {

                        definirEstadoAccordion(
                            outroGrupo,
                            botaoSelector,
                            iconSelector,
                            false
                        );

                    }
                );

                if (vaiAbrir) {

                    definirEstadoAccordion(
                        grupo,
                        botaoSelector,
                        iconSelector,
                        true
                    );

                }

                if (aoAlterar) {

                    aoAlterar({
                        grupo,
                        botao,
                        vaiAbrir
                    });

                }

            }
        );

    });

}


/* =========================================================
   MENU MOBILE
========================================================= */

const menuToggle =
    document.querySelector(
        ".menu-toggle"
    );

const nav =
    document.querySelector(
        ".nav"
    );


if (
    menuToggle &&
    nav
) {

    const fecharMenu = () => {

        nav.classList.remove(
            "aberto"
        );

        menuToggle.setAttribute(
            "aria-expanded",
            "false"
        );

    };


    menuToggle.addEventListener(
        "click",
        () => {

            const aberto =
                nav.classList.toggle(
                    "aberto"
                );

            menuToggle.setAttribute(
                "aria-expanded",
                String(aberto)
            );

        }
    );


    nav.addEventListener(
        "click",
        (event) => {

            if (
                event.target.closest(
                    ".nav-link"
                )
            ) {

                fecharMenu();

            }

        }
    );


    document.addEventListener(
        "click",
        (event) => {

            const clicouNoMenu =
                nav.contains(
                    event.target
                );

            const clicouNoBotao =
                menuToggle.contains(
                    event.target
                );

            if (
                nav.classList.contains(
                    "aberto"
                ) &&
                !clicouNoMenu &&
                !clicouNoBotao
            ) {

                fecharMenu();

            }

        }
    );

}


/* =========================================================
   FECHAR CONTEÚDO EXPANDIDO
========================================================= */

function fecharExpansao(
    secao
) {

    if (!secao) return;


    secao.classList.remove(
        "expandido"
    );


    secao
        .querySelectorAll(
            ".descobrir-extra"
        )
        .forEach(
            (extra) => {

                extra.classList.remove(
                    "aberto"
                );

            }
        );


    secao
        .querySelectorAll(
            ".mostrar-mais"
        )
        .forEach(
            (botaoMais) => {

                atualizarBotaoMostrarMais(
                    botaoMais,
                    false
                );

            }
        );


    /*
       RESTABELECER TODOS OS ELEMENTOS
       QUE PODEM TER ALTURA BLOQUEADA
    */

    const elementosFixos =
        secao.querySelectorAll(
            ".lugar-carousel, " +
            ".historia-timeline, " +
            ".patrimonio-visual, " +
            ".arqueologia-carousel, " +
            ".hidraulica-visual, " +
            ".processamento-visual, " +
            ".natureza-carousel, " +
            ".flora-carousel, " +
            ".fauna-carousel"
        );


    elementosFixos.forEach(
        (elemento) => {

            elemento.style.height = "";

            elemento.style.minHeight = "";

        }
    );

}


/* =========================================================
   TABS EDITORIAIS
========================================================= */

const secoesComExpansao =
    new Set([
        "descobrir",
        "arqueologia",
        "natureza"
    ]);


const gruposTabs =
    document.querySelectorAll(
        "[data-tabs]"
    );


gruposTabs.forEach(
    (grupo) => {

        const botoes =
            grupo.querySelectorAll(
                ".tab-button"
            );

        const paineis =
            grupo.querySelectorAll(
                ".tab-content"
            );


        botoes.forEach(
            (botao) => {

                botao.addEventListener(
                    "click",
                    () => {

                        const alvo =
                            botao.dataset.tab;

                        const secao =
                            grupo.closest(
                                ".section"
                            );


                        if (
                            secao &&
                            secoesComExpansao.has(
                                secao.id
                            )
                        ) {

                            fecharExpansao(
                                secao
                            );

                        }


                        botoes.forEach(
                            (item) => {

                                item.classList.remove(
                                    "ativo"
                                );

                                item.setAttribute(
                                    "aria-selected",
                                    "false"
                                );

                            }
                        );


                        paineis.forEach(
                            (painel) => {

                                painel.classList.remove(
                                    "ativo"
                                );

                            }
                        );


                        botao.classList.add(
                            "ativo"
                        );

                        botao.setAttribute(
                            "aria-selected",
                            "true"
                        );


                        const painel =
                            grupo.querySelector(
                                `[data-panel="${alvo}"]`
                            );


                        if (painel) {

                            painel.classList.add(
                                "ativo"
                            );

                        }


                        if (secao) {

                            scrollSuavePara(
                                secao
                            );

                        }

                    }
                );

            }
        );

    }
);


/* =========================================================
   CARROSSEIS
========================================================= */

const carrosseis =
    document.querySelectorAll(
        "[data-carousel]"
    );


carrosseis.forEach(
    (carousel) => {

        const slides =
            carousel.querySelectorAll(
                ".descobrir-carousel-slide"
            );

        const dots =
            carousel.querySelectorAll(
                ".descobrir-carousel-dot"
            );


        let indice = 0;

        let intervaloAuto = null;

        let inicioX = 0;


        function atualizar(
            novoIndice
        ) {

            if (
                novoIndice < 0
            ) {

                indice =
                    slides.length - 1;

            }

            else if (
                novoIndice >=
                slides.length
            ) {

                indice = 0;

            }

            else {

                indice =
                    novoIndice;

            }


            slides.forEach(
                (slide) =>
                    slide.classList.remove(
                        "ativo"
                    )
            );


            dots.forEach(
                (dot) =>
                    dot.classList.remove(
                        "ativo"
                    )
            );


            if (
                slides[indice]
            ) {

                slides[indice]
                    .classList.add(
                        "ativo"
                    );

            }


            if (
                dots[indice]
            ) {

                dots[indice]
                    .classList.add(
                        "ativo"
                    );

            }

        }


        function iniciarAuto() {

            if (
                intervaloAuto
            ) {

                clearInterval(
                    intervaloAuto
                );

            }


            if (
                slides.length <= 1
            ) {

                return;

            }


            intervaloAuto =
                setInterval(
                    () => {

                        atualizar(
                            indice + 1
                        );

                    },
                    3500
                );

        }


        dots.forEach(
            (
                dot,
                index
            ) => {

                dot.addEventListener(
                    "click",
                    () => {

                        atualizar(
                            index
                        );

                        iniciarAuto();

                    }
                );

            }
        );


        /*
           SWIPE MOBILE
        */

        carousel.addEventListener(
            "touchstart",
            (event) => {

                inicioX =
                    event
                        .changedTouches[0]
                        .screenX;

            },
            {
                passive: true
            }
        );


        carousel.addEventListener(
            "touchend",
            (event) => {

                const fimX =
                    event
                        .changedTouches[0]
                        .screenX;

                const distancia =
                    fimX -
                    inicioX;


                if (
                    Math.abs(
                        distancia
                    ) < 45
                ) {

                    return;

                }


                atualizar(
                    distancia < 0
                        ? indice + 1
                        : indice - 1
                );


                iniciarAuto();

            },
            {
                passive: true
            }
        );


        atualizar(
            0
        );

        iniciarAuto();

    }
);


/* =========================================================
   MOSTRAR MAIS
========================================================= */


/*
   ELEMENTOS QUE DEVEM MANTER
   A ALTURA NO DESKTOP
*/

const seletoresFixosNaSecao = {

    "historia-extra":
        ".historia-timeline",

    "patrimonio-extra":
        ".patrimonio-visual",

    "exploracao-extra":
        ".arqueologia-carousel",

    "hidraulica-extra":
        ".hidraulica-visual",

    "processamento-extra":
        ".processamento-visual"

};


const seletoresFixosNoPainel = {

    "lugar-extra":
        ".lugar-carousel",

    "paisagem-extra":
        ".natureza-carousel",

    "flora-extra":
        ".flora-carousel",

    "fauna-extra":
        ".fauna-carousel"

};


function obterElementoFixo(
    id,
    botao,
    secao
) {

    const seletorPainel =
        seletoresFixosNoPainel[
            id
        ];


    if (
        seletorPainel
    ) {

        const painelAtual =
            botao.closest(
                ".tab-content"
            );


        return painelAtual
            ? painelAtual.querySelector(
                seletorPainel
            )
            : null;

    }


    const seletorSecao =
        seletoresFixosNaSecao[
            id
        ];


    if (
        seletorSecao &&
        secao
    ) {

        return secao.querySelector(
            seletorSecao
        );

    }


    return null;

}


const botoesMais =
    document.querySelectorAll(
        ".mostrar-mais"
    );


botoesMais.forEach(
    (botao) => {

        botao.addEventListener(
            "click",
            () => {

                const id =
                    botao.getAttribute(
                        "aria-controls"
                    );


                const conteudo =
                    document.getElementById(
                        id
                    );


                if (
                    !conteudo
                ) {

                    return;

                }


                const secao =
                    botao.closest(
                        ".section"
                    );


                const elementoFixo =
                    obterElementoFixo(
                        id,
                        botao,
                        secao
                    );


                const vaiAbrir =
                    !conteudo.classList.contains(
                        "aberto"
                    );


                const topoBotaoAntes =
                    !vaiAbrir
                        ? botao.getBoundingClientRect().top
                        : null;


                let alturaOriginal =
                    null;


                if (
                    vaiAbrir &&
                    elementoFixo &&
                    window.innerWidth > 900
                ) {

                    alturaOriginal =
                        elementoFixo
                            .getBoundingClientRect()
                            .height;

                }


                const aberto =
                    conteudo.classList.toggle(
                        "aberto"
                    );


                atualizarBotaoMostrarMais(
                    botao,
                    aberto
                );


                /*
                   BLOQUEAR ALTURA
                   DA COLUNA ESQUERDA
                */

                if (
                    aberto &&
                    elementoFixo &&
                    alturaOriginal !== null
                ) {

                    elementoFixo.style.height =
                        `${alturaOriginal}px`;

                    elementoFixo.style.minHeight =
                        `${alturaOriginal}px`;

                }


                /*
                   RESTAURAR AO FECHAR
                */

                if (
                    !aberto &&
                    elementoFixo
                ) {

                    elementoFixo.style.height =
                        "";

                    elementoFixo.style.minHeight =
                        "";

                }


                if (
                    secao
                ) {

                    secao.classList.toggle(
                        "expandido",
                        aberto
                    );

                }

                /* =====================================================
                AO ABRIR "MOSTRAR MAIS"
                POSICIONAR NAS SOLAPAS
                ===================================================== */

                if (
                    aberto &&
                    secao &&
                    window.innerWidth > 900
                ) {

                    const menuSolapas =
                        secao.querySelector(
                            ".tab-menu"
                        );


                    if (
                        menuSolapas
                    ) {

                        requestAnimationFrame(
                            () => {

                                requestAnimationFrame(
                                    () => {

                                        const header =
                                            document.querySelector(
                                                ".header"
                                            );


                                        const alturaHeader =
                                            header
                                                ? header.offsetHeight
                                                : 0;


                                        const topo =
                                            menuSolapas
                                                .getBoundingClientRect()
                                                .top
                                            +
                                            window.scrollY
                                            -
                                            alturaHeader;


                                        window.scrollTo({
                                            top: topo,
                                            behavior: "smooth"
                                        });

                                    }
                                );

                            }
                        );

                    }

                }


                /*
                AO FECHAR "MOSTRAR MENOS"

                1. MANTER O BOTÃO COMO PONTO DE REFERÊNCIA
                2. DEPOIS SUBIR SUAVEMENTE ATÉ AO TÍTULO
                */

                if (
                    !aberto &&
                    secao
                ) {

                    const tituloSecao =
                        secao.querySelector(
                            ".section-header h2"
                        );


                    if (
                        tituloSecao &&
                        topoBotaoAntes !== null
                    ) {

                        requestAnimationFrame(
                            () => {

                                const topoBotaoDepois =
                                    botao
                                        .getBoundingClientRect()
                                        .top;


                                const ajusteScroll =
                                    topoBotaoDepois -
                                    topoBotaoAntes;


                                window.scrollTo({
                                    top:
                                        window.scrollY +
                                        ajusteScroll,
                                    behavior: "instant"
                                });


                                requestAnimationFrame(
                                    () => {

                                        scrollSuavePara(
                                            tituloSecao,
                                            8,
                                            true
                                        );

                                    }
                                );

                            }
                        );

                    }

                }


                if (
                    mapaTresminas
                ) {

                    setTimeout(
                        () => {

                            mapaTresminas.invalidateSize(
                                true
                            );

                        },
                        250
                    );

                }

            }
        );

    }
);


/* =========================================================
   MAPA
========================================================= */

let mapaTresminas =
    null;


const mapaElemento =
    document.getElementById(
        "mapa-tresminas"
    );


if (
    mapaElemento &&
    typeof L !== "undefined"
) {

    mapaTresminas =
        L.map(
            "mapa-tresminas",
            {
                scrollWheelZoom:
                    false
            }
        )
        .setView(
            [
                41.4950,
                -7.5210
            ],
            15
        );


    L.tileLayer(
        "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
        {
            maxZoom:
                19,

            attribution:
                "&copy; OpenStreetMap"
        }
    )
    .addTo(
        mapaTresminas
    );


    function criarIcone(
        letra
    ) {

        return L.divIcon(
            {

                className:
                    "",

                html:
                    `<div class="mapa-icone">${letra}</div>`,

                iconSize:
                    [
                        28,
                        28
                    ],

                iconAnchor:
                    [
                        14,
                        14
                    ]

            }
        );

    }


    const iconeTrilho =
        criarIcone(
            "T"
        );

    const iconeCorta =
        criarIcone(
            "C"
        );

    const iconeGaleria =
        criarIcone(
            "G"
        );

    const iconeMiradouro =
        criarIcone(
            "M"
        );


    const camadas = {

        trilhos:
            L.layerGroup(
                [

                    L.marker(
                        [
                            41.494749,
                            -7.523756
                        ],
                        {
                            icon:
                                iconeTrilho
                        }
                    )
                    .bindPopup(
                        "Trilho dos Miradouros"
                    )

                ]
            ),


        cortas:
            L.layerGroup(
                [

                    L.marker(
                        [
                            41.496548,
                            -7.525033
                        ],
                        {
                            icon:
                                iconeCorta
                        }
                    )
                    .bindPopup(
                        "Corta de Covas"
                    ),


                    L.marker(
                        [
                            41.494021,
                            -7.516926
                        ],
                        {
                            icon:
                                iconeCorta
                        }
                    )
                    .bindPopup(
                        "Corta da Ribeirinha"
                    )

                ]
            ),


        galerias:
            L.layerGroup(
                [

                    L.marker(
                        [
                            41.49950,
                            -7.52459
                        ],
                        {
                            icon:
                                iconeGaleria
                        }
                    )
                    .bindPopup(
                        "Galeria do Pilar"
                    )

                ]
            ),


        miradouros:
            L.layerGroup(
                [

                    L.marker(
                        [
                            41.496548,
                            -7.525033
                        ],
                        {
                            icon:
                                iconeMiradouro
                        }
                    )
                    .bindPopup(
                        "Miradouro — Corta de Covas"
                    )

                ]
            )

    };


    Object.values(
        camadas
    )
    .forEach(
        (camada) => {

            camada.addTo(
                mapaTresminas
            );

        }
    );


    const filtrosMapa =
        document.querySelectorAll(
            ".filtro-mapa"
        );


    filtrosMapa.forEach(
        (botao) => {

            botao.addEventListener(
                "click",
                () => {

                    const nome =
                        botao.dataset.layer;


                    const camada =
                        camadas[
                            nome
                        ];


                    if (
                        !camada
                    ) {

                        return;

                    }


                    const ativo =
                        botao.classList.toggle(
                            "ativo"
                        );


                    if (
                        ativo
                    ) {

                        camada.addTo(
                            mapaTresminas
                        );

                    }

                    else {

                        mapaTresminas.removeLayer(
                            camada
                        );

                    }


                    const secao =
                        document.getElementById(
                            "explorar"
                        );


                    if (
                        secao
                    ) {

                        requestAnimationFrame(
                            () => {

                                scrollSuavePara(
                                    secao
                                );

                            }
                        );

                    }

                }
            );

        }
    );


    requestAnimationFrame(
        () => {

            mapaTresminas.invalidateSize();

        }
    );


    window.addEventListener(
        "resize",
        () => {

            mapaTresminas.invalidateSize();

        }
    );

}


/* =========================================================
   PERCURSOS
========================================================= */

document
    .querySelectorAll(
        ".percurso-toggle"
    )
    .forEach(
        (botao) => {

            botao.addEventListener(
                "click",
                () => {

                    const card =
                        botao.closest(
                            ".percurso-card"
                        );


                    if (
                        !card
                    ) {

                        return;

                    }


                    const aberto =
                        card.classList.toggle(
                            "aberto"
                        );


                    botao.textContent =
                        aberto
                            ? "−"
                            : "+";

                }
            );

        }
    );


/* =========================================================
   EXPLORAR — GRUPOS DE INFORMAÇÃO
========================================================= */

const explorarGrupos =
    document.querySelectorAll(
        "#explorar .explorar-grupo"
    );


configurarAccordionExclusivo(
    {

        grupos:
            explorarGrupos,

        botaoSelector:
            ".explorar-grupo-toggle",

        iconSelector:
            ".explorar-grupo-icon"

    }
);


/* =========================================================
   PLANEAR — ACCORDION
========================================================= */

const planear =
    document.getElementById(
        "planear"
    );


const gruposPlanear =
    document.querySelectorAll(
        "#planear .planear-grupo"
    );


configurarAccordionExclusivo(
    {

        grupos:
            gruposPlanear,

        botaoSelector:
            ".accordion-button",

        iconSelector:
            ".accordion-icon",

        aoAlterar:
            ({
                vaiAbrir
            }) => {

                if (
                    !planear
                ) {

                    return;

                }


                planear.classList.toggle(
                    "expandido",
                    vaiAbrir
                );


                const tituloSecao =
                    planear.querySelector(
                        ".section-header h2"
                    );


                if (
                    tituloSecao
                ) {

                    requestAnimationFrame(
                        () => {

                            scrollSuavePara(
                                tituloSecao,
                                8,
                                true
                            );

                        }
                    );

                }

            }

    }
);


/* =========================================================
   MENU ATIVO DURANTE SCROLL
========================================================= */

const secoes =
    document.querySelectorAll(
        "main section[id]"
    );


const linksNav =
    document.querySelectorAll(
        ".nav-link"
    );


const observador =
    new IntersectionObserver(
        (entries) => {

            entries.forEach(
                (entry) => {

                    if (
                        !entry.isIntersecting
                    ) {

                        return;

                    }


                    linksNav.forEach(
                        (link) => {

                            link.classList.remove(
                                "ativo"
                            );

                        }
                    );


                    const atual =
                        document.querySelector(
                            `.nav-link[href="#${entry.target.id}"]`
                        );


                    if (
                        atual
                    ) {

                        atual.classList.add(
                            "ativo"
                        );

                    }

                }
            );

        },
        {

            rootMargin:
                "-30% 0px -60% 0px"

        }
    );


secoes.forEach(
    (secao) => {

        observador.observe(
            secao
        );

    }
);


/* =========================================================
   EXPLORAR — EXPANSÃO DA COLUNA DIREITA

   A INFORMAÇÃO PODE CRESCER.
   O MAPA MANTÉM A ALTURA ORIGINAL.
========================================================= */

const explorarSecao =
    document.getElementById(
        "explorar"
    );


if (
    explorarSecao
) {

    const mapaExplorar =
        explorarSecao.querySelector(
            ".mapa-container"
        );


    let alturaMapaExplorar =
        null;


    explorarSecao.addEventListener(
        "click",
        (event) => {

            const botao =
                event.target.closest(
                    ".explorar-grupo-toggle"
                );


            if (
                !botao
            ) {

                return;

            }


            const grupo =
                botao.closest(
                    ".explorar-grupo"
                );


            if (
                !grupo
            ) {

                return;

            }


            /*
               ESTE LISTENER ESTÁ EM CAPTURE.

               ASSIM GUARDAMOS A ALTURA
               DO MAPA ANTES DE O ACORDEÃO
               ALTERAR O LAYOUT.
            */

            const vaiAbrir =
                !grupo.classList.contains(
                    "aberto"
                );


            if (
                vaiAbrir &&
                mapaExplorar &&
                window.innerWidth > 900
            ) {

                alturaMapaExplorar =
                    mapaExplorar
                        .getBoundingClientRect()
                        .height;

            }


            requestAnimationFrame(
                () => {

                    const existeAberto =
                        explorarSecao.querySelector(
                            ".explorar-grupo.aberto"
                        );


                    explorarSecao.classList.toggle(
                        "expandido",
                        Boolean(
                            existeAberto
                        )
                    );


                    /*
                       DESKTOP
                    */

                    if (
                        existeAberto &&
                        mapaExplorar &&
                        alturaMapaExplorar !== null &&
                        window.innerWidth > 900
                    ) {

                        mapaExplorar.style.height =
                            `${alturaMapaExplorar}px`;

                        mapaExplorar.style.minHeight =
                            `${alturaMapaExplorar}px`;

                    }


                    /*
                       FECHADO / TABLET / MOBILE
                    */

                    else if (
                        mapaExplorar
                    ) {

                        mapaExplorar.style.height =
                            "";

                        mapaExplorar.style.minHeight =
                            "";

                    }


                    /*
                       LEAFLET
                    */

                    if (
                        mapaTresminas
                    ) {

                        setTimeout(
                            () => {

                                mapaTresminas.invalidateSize(
                                    true
                                );

                            },
                            100
                        );

                    }

                }
            );

        },
        true
    );

}