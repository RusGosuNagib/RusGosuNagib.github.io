/* jQuery-зависимая часть: навигационная панель (плагины navList/panel из util.js) */
(function ($) {
    var $body = $('body');

    $(window).on('load', function () {
        setTimeout(function () {
            $body.removeClass('is-preload');
        }, 100);
    });

    $('<div id="navButton"><a href="#navPanel" class="toggle"></a></div>').appendTo($body);

    $('<div id="navPanel"><nav>' + $('#nav').navList() + '</nav></div>')
        .appendTo($body)
        .panel({
            delay: 500,
            hideOnClick: true,
            hideOnSwipe: true,
            resetScroll: true,
            resetForms: true,
            target: $body,
            visibleClass: 'navPanel-visible'
        });
})(jQuery);

/* Ванильный JS для остального */
document.addEventListener('DOMContentLoaded', function () {
    var isTransitioning = false;

    document.querySelectorAll('.parallax-transition').forEach(function (el) {
        el.classList.add('parallax-active');
    });

    /* Навигация по секциям */
    document.querySelectorAll('.nav-link').forEach(function (link) {
        link.addEventListener('click', function (e) {
            e.preventDefault();
            if (isTransitioning) return;
            isTransitioning = true;

            var targetId = this.getAttribute('href');
            var targetSection = document.querySelector(targetId);

            document.querySelectorAll('.parallax-transition').forEach(function (el) {
                el.classList.remove('parallax-active');
            });
            targetSection.classList.add('parallax-active');

            window.scrollTo({
                top: targetSection.offsetTop - 80,
                behavior: 'smooth'
            });

            setTimeout(function () {
                document.querySelectorAll('.parallax-transition').forEach(function (el) {
                    el.classList.add('parallax-active');
                });
                isTransitioning = false;
            }, 700);
        });
    });

    /* Стрелка вниз */
    document.querySelectorAll('.scrolly').forEach(function (el) {
        el.addEventListener('click', function (e) {
            e.preventDefault();
            var target = document.querySelector(this.getAttribute('href'));
            window.scrollTo({
                top: target.offsetTop - 80,
                behavior: 'smooth'
            });
        });
    });

    /* Раскрытие блюра — универсальная логика через data-url */
    document.querySelectorAll('.blurred-container').forEach(function (container) {
        var url = container.dataset.url;

        container.addEventListener('click', function (e) {
            e.preventDefault();

            var blurredImage = container.querySelector('.blurred-image');
            var ageRestriction = container.querySelector('.age-restriction');
            var githubIcon = container.querySelector('.github-icon');
            var githubLink = container.parentElement.querySelector('.github-link');

            blurredImage.classList.add('no-blur');
            if (ageRestriction) ageRestriction.style.display = 'none';
            if (githubIcon) githubIcon.style.opacity = '1';
            if (githubLink) githubLink.style.display = 'block';

            /* После раскрытия — клик открывает ссылку */
            container.removeEventListener('click', arguments.callee);
            container.addEventListener('click', function () {
                window.open(url, '_blank');
            });
        });
    });

    /* Hover-эффект на карточках портфолио */
    document.querySelectorAll('.portfolio-card .image-container, .portfolio-card .image-wrapper').forEach(function (el) {
        var target = el.querySelector('img, .blurred-image');
        if (!target) return;

        el.addEventListener('mouseenter', function () {
            target.style.transform = 'scale(1.05)';
        });
        el.addEventListener('mouseleave', function () {
            target.style.transform = 'scale(1)';
        });
    });

    /* Показать все / показать меньше — портфолио */
    (function () {
        var grid = document.getElementById('portfolioGrid');
        var btn = document.getElementById('portfolioToggle');
        if (!grid || !btn) return;

        var items = grid.querySelectorAll('.col-4');
        var visibleCount = 3;
        var expanded = false;

        function getCollapsedHeight() {
            if (items.length <= visibleCount) return grid.scrollHeight;
            var last = items[visibleCount - 1];
            return last.offsetTop - grid.offsetTop + last.offsetHeight;
        }

        function collapse() {
            var h = getCollapsedHeight();
            grid.style.setProperty('--portfolio-collapsed-height', h + 'px');
            grid.classList.add('collapsed');
            grid.style.maxHeight = h + 'px';
        }

        if (items.length > visibleCount) {
            collapse();
            btn.addEventListener('click', function (e) {
                e.preventDefault();
                if (!expanded) {
                    grid.style.maxHeight = grid.scrollHeight + 'px';
                    grid.classList.remove('collapsed');
                    btn.textContent = 'Показать меньше';
                    expanded = true;
                } else {
                    collapse();
                    btn.textContent = 'Показать больше';
                    expanded = false;
                    var section = document.getElementById('portfolio');
                    if (section) {
                        window.scrollTo({
                            top: section.offsetTop - 80,
                            behavior: 'smooth'
                        });
                    }
                }
            });
        } else {
            btn.style.display = 'none';
        }
    })();
});
