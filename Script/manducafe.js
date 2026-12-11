
document.addEventListener("DOMContentLoaded", () => {

    // CARREGAMENTO

    const loadingScreen = document.getElementById("loadingScreen");
    const loadingProgress = document.getElementById("loadingProgress");
    const loadingPercent = document.getElementById("loadingPercent");

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    if (loadingScreen) {

        const duration = reducedMotion ? 500 : 4800;
        const startTime = performance.now();

        document.body.classList.add("loading");

        let animationFrame;

        function updateLoader(currentTime) {

            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);

            const percentage = Math.round(progress * 100);

            if (loadingProgress) {
                loadingProgress.style.width = `${percentage}%`;
            }

            if (loadingPercent) {
                loadingPercent.textContent =
                    `${String(percentage).padStart(2, "0")}%`;
            }

            if (progress < 1) {
                animationFrame = requestAnimationFrame(updateLoader);
            } else {
                setTimeout(() => {
                    loadingScreen.classList.add("hidden");
                    document.body.classList.remove("loading");

                    setTimeout(() => {
                        loadingScreen.remove();
                    }, 1100);

                }, 250);
            }
        }

        animationFrame = requestAnimationFrame(updateLoader);

    }

    // MENU MOBILE

    const menuMobile = document.getElementById("menuMobile");
    const menu = document.getElementById("menu");

    if (menuMobile && menu) {

        const closeMenu = () => {
            menu.classList.remove("open");
            menuMobile.classList.remove("active");
            menuMobile.setAttribute("aria-expanded", "false");
            menuMobile.setAttribute("aria-label", "Abrir menu");
        };

        menuMobile.addEventListener("click", () => {

            const isOpen = menu.classList.toggle("open");

            menuMobile.classList.toggle("active", isOpen);
            menuMobile.setAttribute("aria-expanded", isOpen);
            menuMobile.setAttribute(
                "aria-label",
                isOpen ? "Fechar menu" : "Abrir menu"
            );

        });

        menu.querySelectorAll("a").forEach(link => {
            link.addEventListener("click", closeMenu);
        });

        document.addEventListener("click", event => {
            if (
                !menu.contains(event.target) &&
                !menuMobile.contains(event.target)
            ) {
                closeMenu();
            }
        });

        window.addEventListener("resize", () => {
            if (window.innerWidth > 650) {
                closeMenu();
            }
        });

    }

    // FILTRO DO CARDÁPIO

    const categoryLinks = document.querySelectorAll(".categoria-link");
    const products = document.querySelectorAll(".produto");

    categoryLinks.forEach(link => {

        link.addEventListener("click", event => {

            event.preventDefault();

            const category = link.dataset.category;

            categoryLinks.forEach(item => {
                item.classList.remove("ativo");
            });

            link.classList.add("ativo");

            products.forEach(product => {

                const matches =
                    category === "todos" ||
                    product.dataset.category === category;

                product.hidden = !matches;

            });

        });

    });

    // NAVEGAÇÃO DOS PRODUTOS

    const productsContainer = document.querySelector(".produtos");
    const nextCard = document.getElementById("nextCard");
    const prevCard = document.getElementById("prevCard");

    if (productsContainer && nextCard && prevCard) {

        nextCard.addEventListener("click", () => {

            const visibleProducts = [...productsContainer.children]
                .filter(product => !product.hidden);

            if (visibleProducts.length > 1) {
                productsContainer.appendChild(visibleProducts[0]);
            }

        });

        prevCard.addEventListener("click", () => {

            const visibleProducts = [...productsContainer.children]
                .filter(product => !product.hidden);

            if (visibleProducts.length > 1) {
                productsContainer.insertBefore(
                    visibleProducts[visibleProducts.length - 1],
                    productsContainer.firstChild
                );
            }

        });

    }

    // ANIMAÇÕES DE ROLAGEM

    const revealElements = document.querySelectorAll(
        ".sobre-conteudo, .sobre-imagens, .cardapio-painel, .experiencia-conteudo, .manifesto-conteudo, .contato-conteudo"
    );

    const leftElements = document.querySelectorAll(
        ".sobre-titulo, .inicio-texto"
    );

    revealElements.forEach(element => {
        element.classList.add("reveal");
    });

    leftElements.forEach(element => {
        element.classList.add("reveal-left");
    });

    if ("IntersectionObserver" in window) {

        const observer = new IntersectionObserver((entries, observer) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {
                    entry.target.classList.add("active");
                    observer.unobserve(entry.target);
                }

            });

        }, {
            threshold: 0.12
        });

        [...revealElements, ...leftElements].forEach(element => {
            observer.observe(element);
        });

    } else {

        [...revealElements, ...leftElements].forEach(element => {
            element.classList.add("active");
        });

    }

});
