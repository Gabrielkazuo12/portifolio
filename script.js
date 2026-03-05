document.addEventListener('DOMContentLoaded', () => {


    const translations = {
    
        navHome: { pt: "Início", en: "Home" },
        navSkills: { pt: "Habilidades", en: "Skills" },
        navProjects: { pt: "Projetos", en: "Projects" },
        navContact: { pt: "Contato", en: "Contact" },

        heroGreeting: { pt: "Olá, eu sou", en: "Hello, I am" },
        heroName: { pt: "Gabriel Kazuo", en: "Gabriel Kazuo" }, 
        heroBio: { pt: "Apaixonado por criar Jogos Divertidos. Com foco em Java e React.", en: "Passionate about creating fun games. Focusing on Java and React." },
        heroButton: { pt: "Ver Minhas criações", en: "View my creations" },

        
        skillsTitle: { pt: "Minhas Habilidades", en: "My Skills" },

        projectsTitle: { pt: "Meus Projetos de Destaque", en: "Featured Projects" },
        
        project1Title: { pt: "Resident Evil Requien", en: "Resident Evil Requien" },
        project1Desc: { pt: "acompanha a analista do FBI Grace Ashcroft e o veterano Leon S. Kennedy investigando um surto bioterrorista em um hotel abandonado e nas ruínas de Raccoon City.", en: "Follow FBI analyst Grace Ashcroft and veteran Leon S. Kennedy as they investigate a bioterrorist outbreak in an abandoned hotel and the ruins of Raccoon City." },
        
        project2Title: { pt: "God Of war Ragnarok", en: "God Of War Ragnarok" },
        project2Desc: { pt: "God of War Ragnarök é a sequência da jornada de Kratos e Atreus pelos Nove Reinos nórdicos durante o Fimbulwinter (inverno de três anos) que precede o apocalipse.", en: "God of War Ragnarök is the sequel to Kratos and Atreus' journey through the Nine Norse Realms during Fimbulwinter (a three-year winter) that precedes the apocalypse." },
        
        project3Title: { pt: "Fortnite", en: "Fortnite" },
        project3Desc: { pt: "Jogo Battle Royale para se divertir com amigos, um jogo de ação e tiro com construção.", en: "A Battle Royale game for fun with friends, an action and shooting game with building elements." },

        btnDemo: { pt: "Ver", en: "View" },
        btnCode: { pt: "Código", en: "Code" },


        contactTitle: { pt: "Vamos Trabalhar Juntos?", en: "Shall We Work Together?" },
        contactSubtitle: { pt: "Entre em contato para orçamentos, parcerias ou apenas para tomar um café virtual.", en: "Get in touch for quotes, partnerships, or just to grab a virtual coffee." },
        formName: { pt: "Seu Nome", en: "Your Name" },
        formEmail: { pt: "Seu Email", en: "Your Email" },
        formMessage: { pt: "Sua Mensagem", en: "Your Message" },
        formSend: { pt: "Enviar Mensagem", en: "Send Message" },
        
        formSuccess: { pt: "Mensagem enviada com sucesso! Em breve entrarei em contato.", en: "Message sent successfully! I will get back to you shortly." },

        
        footerText: { pt: "© 2025 [Seu Nome]. Feito com paixão e código.", en: "© 2025 [Your Name]. Made with passion and code." }
    };

    const langButtons = document.querySelectorAll('.lang-btn');
    let currentLang = localStorage.getItem('lang') || 'pt'; 

    function translatePage(lang) {
        for (const key in translations) {
            const element = document.querySelector(`[data-key="${key}"]`);
            if (element) {
                const translation = translations[key][lang];
                
                if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
                    element.placeholder = translation;
                } else if (element.tagName === 'BUTTON' && element.type === 'submit') {
                    element.textContent = translation;
                } else {
                    element.textContent = translation;
                }
            }
        }
        

        langButtons.forEach(btn => {
            btn.classList.remove('active-lang');
            if (btn.getAttribute('data-lang') === lang) {
                btn.classList.add('active-lang');
            }
        });

        currentLang = lang;
        localStorage.setItem('lang', lang);
    }
    
 
    langButtons.forEach(button => {
        button.addEventListener('click', function() {
            const lang = this.getAttribute('data-lang');
            translatePage(lang);
        });
    });


    translatePage(currentLang);




    const modeToggle = document.getElementById('mode-toggle');
    const body = document.body;

    modeToggle.addEventListener('click', () => {
        body.classList.toggle('dark-mode');
        body.classList.toggle('light-mode');

        const isDarkMode = body.classList.contains('dark-mode');
        modeToggle.querySelector('i').className = isDarkMode ? 'fas fa-sun' : 'fas fa-moon';
        
        localStorage.setItem('theme', isDarkMode ? 'dark' : 'light');
    });


    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'light') {
        body.classList.remove('dark-mode');
        body.classList.add('light-mode');
        modeToggle.querySelector('i').className = 'fas fa-moon';
    } else {
        body.classList.add('dark-mode');
        modeToggle.querySelector('i').className = 'fas fa-sun';
    }


    const typingElement = document.querySelector('.typing');
    if (typingElement) {
        const textArray = JSON.parse(typingElement.getAttribute('data-text'));
        let textIndex = 0;
        let charIndex = 0;
        let isDeleting = false;

        function type() {
            const currentText = textArray[textIndex];
            if (!isDeleting) {
                typingElement.textContent = currentText.substring(0, charIndex + 1);
                charIndex++;

                if (charIndex === currentText.length) {
                    isDeleting = true;
                    setTimeout(type, 1500); 
                } else {
                    setTimeout(type, 100);
                }
            } else {
                typingElement.textContent = currentText.substring(0, charIndex - 1);
                charIndex--;

                if (charIndex === 0) {
                    isDeleting = false;
                    textIndex = (textIndex + 1) % textArray.length; 
                    setTimeout(type, 500); 
                } else {
                    setTimeout(type, 50);
                }
            }
        }
        type();
    }

    const skillsSection = document.getElementById('habilidades');
    const skillBars = document.querySelectorAll('.bar');
    let hasAnimated = false;

    function animateSkills() {
        if (!skillsSection) return;
        
        const sectionTop = skillsSection.getBoundingClientRect().top;
        const screenHeight = window.innerHeight;

        if (sectionTop < screenHeight - 100 && !hasAnimated) {
            skillBars.forEach(bar => {
                const percent = bar.getAttribute('data-percent');
                bar.style.width = percent + '%'; 
            });
            hasAnimated = true; 
            window.removeEventListener('scroll', animateSkills);
        }
    }

    window.addEventListener('scroll', animateSkills);
    animateSkills(); 



    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();

            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            const headerHeight = document.querySelector('header').offsetHeight;

            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - headerHeight,
                    behavior: 'smooth'
                });
            }
        });
    });


    const contactForm = document.getElementById('contact-form');
    const formMessage = document.getElementById('form-message');

    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
     
        const successMessage = translations.formSuccess[currentLang];
        
        formMessage.style.color = 'var(--primary-color)';
        formMessage.textContent = successMessage;
        
        contactForm.reset();
    });

});