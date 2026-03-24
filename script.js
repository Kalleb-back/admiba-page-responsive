 /* accordion programação */
        function toggleProg(item) {
            const isOpen = item.classList.contains('open');
            document.querySelectorAll('.prog-item.open').forEach(el => el.classList.remove('open'));
            if (!isOpen) item.classList.add('open');
        }

        /* scroll reveal */
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((e, i) => {
                if (e.isIntersecting) {
                    setTimeout(() => e.target.classList.add('visible'), i * 70);
                    observer.unobserve(e.target);
                }
            });
        }, { threshold: 0.1 });
        document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

        /* highlight active bottom-nav tab */
        const tabs = document.querySelectorAll('.nav-tab');
        const sectionMap = { sobre: 0, programacao: 1, localizacao: 2, contato: 3 };
        const secObserver = new IntersectionObserver((entries) => {
            entries.forEach(e => {
                if (e.isIntersecting && sectionMap[e.target.id] !== undefined) {
                    tabs.forEach(t => t.classList.remove('active'));
                    tabs[sectionMap[e.target.id]]?.classList.add('active');
                }
            });
        }, { threshold: 0.4 });
        document.querySelectorAll('section[id]').forEach(s => secObserver.observe(s));

        /* open first accordion on mobile */
        if (window.innerWidth < 768) {
            document.querySelector('.prog-item')?.classList.add('open');
        }