/**
 * Lotinha Landing Page - Main Script
 * Utilizando jQuery para interacciones del DOM y animaciones fluidas
 */

// Diccionario de Traducciones (i18n)
const translations = {
    es: {
        nav_inicio: "Inicio",
        nav_caracteristicas: "Características",
        nav_comofunciona: "¿Cómo Funciona?",
        nav_ayuda: "Ayuda",
        hero_badge: "Impulsado por Inteligencia Artificial",
        hero_title_1: "Analiza y predice tus jugadas con ",
        hero_title_2: "Inteligencia Artificial",
        hero_desc: "Lleva tu estrategia de lotería al siguiente nivel. Descubre patrones ocultos, analiza frecuencias y obtén sugerencias basadas en inferencia bayesiana.",
        hero_btn_download: "Descargar App Android",
        hero_btn_more: "Saber Más",
        mockup_title: "Próximo Sorteo",
        mockup_prob: "Probabilidad Bayesiana calculada",
        feat_section_title: "Las mejores herramientas a tu favor",
        feat_section_desc: "Lotinha procesa miles de datos históricos para entregarte insights accionables de forma inmediata y sencilla.",
        feat_1_title: "Análisis Estadístico Avanzado",
        feat_1_desc: "Identifica instantáneamente los números 'calientes' y 'fríos'. Calcula el rezago de cada número y descubre los pares o combinaciones más frecuentes en el historial.",
        feat_2_title: "Inferencia Bayesiana",
        feat_2_desc: "Nuestra IA genera combinaciones de 16 a 23 números utilizando modelos probabilísticos, asignando un <strong>Score de Confianza</strong> a cada sugerencia.",
        feat_3_title: "Panel Intuitivo",
        feat_3_desc: "Un Dashboard limpio, rápido y fácil de entender. Visualiza los últimos sorteos y gestiona tus estrategias sin complicaciones, desde cualquier dispositivo.",
        how_section_title: "¿Cómo funciona?",
        how_section_desc: "Comenzar a usar el poder de los datos a tu favor es cuestión de minutos. Sigue estos simples pasos para potenciar tu juego.",
        how_btn_download: "Descargar App Android",
        step_1_title: "Regístrate",
        step_1_desc: "Crea tu cuenta de forma rápida y segura para acceder a tu panel personalizado y guardar tus preferencias de lotería.",
        step_2_title: "Revisa el Comportamiento",
        step_2_desc: "Analiza el historial de los sorteos. Observa cuáles son los números más frecuentes y los rezagados para armar tu estrategia.",
        step_3_title: "Obtén Predicciones con Score",
        step_3_desc: "Utiliza nuestro motor de IA para generar combinaciones optimizadas (16-23 números) evaluadas con un nivel de confianza matemático.",
        disc_note: "Nota Importante:",
        disc_desc: " Las sugerencias estadísticas y combinaciones generadas por Lotinha <strong>no garantizan premios en la lotería</strong>. Este sistema es una herramienta de análisis matemático e inferencia probabilística diseñada exclusivamente con fines informativos y estratégicos. El juego debe ser responsable y para mayores de edad.",
        foot_desc: "El sistema avanzado de análisis estadístico y predicción con inteligencia artificial diseñado para maximizar tus estrategias.",
        foot_plat: "Plataforma",
        foot_plat_home: "Inicio",
        foot_plat_feat: "Características",
        foot_plat_price: "Precios",
        foot_sup: "Soporte",
        foot_sup_faq: "FAQ",
        foot_sup_contact: "Contacto",
        foot_sup_terms: "Términos",
        foot_follow: "Síguenos",
        foot_copy: "&copy; 2026 Lotinha. Todos los derechos reservados.",
        foot_made_1: "Hecho con",
        foot_made_2: "para analistas de lotería",
        cta_megavirada_badge: "¡Juega a la Lotinha!",
        cta_megavirada_title_1: "¿Aún no estás en ",
        cta_megavirada_title_2: "Megavirada?",
        cta_megavirada_desc: "Únete ahora a la plataforma oficial, juega a la Lotinha y aplica las predicciones de nuestra IA para multiplicar tus oportunidades. ¡No te quedes fuera!",
        cta_megavirada_btn: "Suscribirse y Jugar"
    },
    pt: {
        nav_inicio: "Início",
        nav_caracteristicas: "Recursos",
        nav_comofunciona: "Como Funciona?",
        nav_ayuda: "Ajuda",
        hero_badge: "Impulsionado por Inteligência Artificial",
        hero_title_1: "Analise e preveja suas jogadas com ",
        hero_title_2: "Inteligência Artificial",
        hero_desc: "Eleve sua estratégia de loteria ao próximo nível. Descubra padrões ocultos, analise frequências e obtenha sugestões baseadas em inferência bayesiana.",
        hero_btn_download: "Baixar App Android",
        hero_btn_more: "Saiba Mais",
        mockup_title: "Próximo Sorteio",
        mockup_prob: "Probabilidade Bayesiana calculada",
        feat_section_title: "As melhores ferramentas a seu favor",
        feat_section_desc: "Lotinha processa milhares de dados históricos para fornecer insights acionáveis de forma imediata e simples.",
        feat_1_title: "Análise Estatística Avançada",
        feat_1_desc: "Identifique instantaneamente os números 'quentes' e 'frios'. Calcule o atraso de cada número e descubra os pares ou combinações mais frequentes no histórico.",
        feat_2_title: "Inferência Bayesiana",
        feat_2_desc: "Nossa IA gera combinações de 16 a 23 números utilizando modelos probabilísticos, atribuindo um <strong>Score de Confiança</strong> a cada sugestão.",
        feat_3_title: "Painel Intuitivo",
        feat_3_desc: "Um Dashboard limpo, rápido e fácil de entender. Visualize os últimos sorteios e gerencie suas estratégias sem complicações, de qualquer dispositivo.",
        how_section_title: "Como funciona?",
        how_section_desc: "Começar a usar o poder dos dados a seu favor é questão de minutos. Siga estes passos simples para potencializar seu jogo.",
        how_btn_download: "Baixar App Android",
        step_1_title: "Cadastre-se",
        step_1_desc: "Crie sua conta de forma rápida e segura para acessar seu painel personalizado e salvar suas preferências de loteria.",
        step_2_title: "Analise o Comportamento",
        step_2_desc: "Analise o histórico dos sorteios. Observe quais são os números mais frequentes e os atrasados para montar sua estratégia.",
        step_3_title: "Obtenha Previsões com Score",
        step_3_desc: "Utilize nosso motor de IA para gerar combinações otimizadas (16-23 números) avaliadas com um nível de confiança matemático.",
        disc_note: "Nota Importante:",
        disc_desc: " As sugestões estatísticas e combinações geradas pela Lotinha <strong>não garantem prêmios na loteria</strong>. Este sistema é uma ferramenta de análise matemática e inferência probabilística projetada exclusivamente para fins informativos e estratégicos. O jogo deve ser responsável e para maiores de idade.",
        foot_desc: "O sistema avançado de análise estatística e previsão com inteligência artificial projetado para maximizar suas estratégias.",
        foot_plat: "Plataforma",
        foot_plat_home: "Início",
        foot_plat_feat: "Recursos",
        foot_plat_price: "Preços",
        foot_sup: "Suporte",
        foot_sup_faq: "FAQ",
        foot_sup_contact: "Contato",
        foot_sup_terms: "Termos",
        foot_follow: "Siga-nos",
        foot_copy: "&copy; 2026 Lotinha. Todos os direitos reservados.",
        foot_made_1: "Feito com",
        foot_made_2: "para analistas de loteria",
        cta_megavirada_badge: "Jogue na Lotinha!",
        cta_megavirada_title_1: "Ainda não está na ",
        cta_megavirada_title_2: "Megavirada?",
        cta_megavirada_desc: "Junte-se agora à plataforma oficial, jogue na Lotinha e aplique as previsões da nossa IA para multiplicar suas oportunidades. Não fique de fora!",
        cta_megavirada_btn: "Inscrever-se e Jogar"
    }
};

$(document).ready(function() {
    
    // 1. Manejo del Scroll para el Navbar
    var $navbar = $('#mainNavbar');
    
    $(window).scroll(function() {
        if ($(this).scrollTop() > 60) {
            $navbar.addClass('navbar-scrolled').removeClass('bg-transparent py-3');
        } else {
            $navbar.removeClass('navbar-scrolled').addClass('bg-transparent py-3');
        }
        checkAnimations();
    });

    // 2. Navegación Suave (Smooth Scrolling)
    $('a[href^="#"]').on('click', function(event) {
        var target = $(this.getAttribute('href'));
        if (target.length) {
            event.preventDefault();
            $('html, body').stop().animate({
                scrollTop: target.offset().top - 80 
            }, 800, 'swing'); 
            
            var $navbarCollapse = $('.navbar-collapse');
            if ($navbarCollapse.hasClass('show')) {
                $navbarCollapse.collapse('hide');
            }
        }
    });

    // 3. Sistema de Animaciones al entrar en el Viewport
    function checkAnimations() {
        var windowHeight = $(window).height();
        var windowTopPosition = $(window).scrollTop();
        var windowBottomPosition = (windowTopPosition + windowHeight);

        $('.fade-in-up, .fade-in-left, .fade-in-right').each(function() {
            var $element = $(this);
            var elementHeight = $element.outerHeight();
            var elementTopPosition = $element.offset().top;
            var elementBottomPosition = (elementTopPosition + elementHeight);
            var triggerPoint = elementTopPosition + (elementHeight * 0.15);

            if (triggerPoint <= windowBottomPosition) {
                $element.addClass('visible');
            }
        });
    }

    if ($(window).scrollTop() > 60) {
        $navbar.addClass('navbar-scrolled').removeClass('bg-transparent py-3');
    }
    
    setTimeout(function() {
        checkAnimations();
    }, 150);


    // 4. Lógica Real de Traducción (i18n)
    $('#langSelect').on('change', function() {
        var lang = $(this).val(); // 'es' o 'pt'
        var dict = translations[lang];

        // Añadir una pequeña animación de desvanecimiento para suavizar el cambio
        $('body').animate({opacity: 0.8}, 200, function() {
            
            // Recorrer todos los elementos que tienen un atributo data-i18n
            $('[data-i18n]').each(function() {
                var key = $(this).data('i18n');
                if (dict[key]) {
                    // Usamos html() porque algunos textos incluyen etiquetas <strong>
                    $(this).html(dict[key]);
                }
            });

            // Volver a la opacidad normal
            $('body').animate({opacity: 1}, 200);
        });
    });

    // 5. Pequeño efecto dinámico en los números del Dashboard (Hero Section)
    setInterval(function() {
        var $normalBalls = $('.lottery-ball:not(.hot):not(.cold)');
        if ($normalBalls.length > 0) {
            var randomIdx = Math.floor(Math.random() * $normalBalls.length);
            var $targetBall = $normalBalls.eq(randomIdx);
            
            $targetBall.css({
                'transform': 'scale(1.2) translateY(-5px)',
                'box-shadow': '0 10px 15px rgba(0,0,0,0.5)',
                'background-color': '#4B5563'
            });
            
            setTimeout(function() {
                $targetBall.css({
                    'transform': '',
                    'box-shadow': '',
                    'background-color': ''
                });
            }, 400);
        }
    }, 3500);

    // 6. Efecto Hover avanzado para las Feature Cards
    $('.feature-card').hover(
        function() {
            var $icon = $(this).find('.card-icon i');
            $icon.css('transform', 'scale(1.2)');
        },
        function() {
            var $icon = $(this).find('.card-icon i');
            $icon.css('transform', 'scale(1)');
        }
    );
    
    $('.card-icon i').css('transition', 'transform 0.3s ease');
});
