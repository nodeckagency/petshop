document.addEventListener('DOMContentLoaded', () => {

    // 1. Menu Mobile
    const menuToggle = document.getElementById('menu-toggle');
    const navMenu = document.getElementById('nav-menu');

    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
        });

        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
            });
        });
    }

    // 2. Acordeão de FAQ
    const faqQuestions = document.querySelectorAll('.faq-question');

    faqQuestions.forEach(question => {
        question.addEventListener('click', () => {
            const faqItem = question.parentElement;
            
            document.querySelectorAll('.faq-item').forEach(item => {
                if (item !== faqItem) {
                    item.classList.remove('active');
                }
            });

            faqItem.classList.toggle('active');
        });
    });

    // 3. Envio de Agendamento direto para o WhatsApp
    const formAgendamento = document.getElementById('form-agendamento');

    if (formAgendamento) {
        formAgendamento.addEventListener('submit', (e) => {
            e.preventDefault();

            const tutor = document.getElementById('nome-tutor').value;
            const whatsapp = document.getElementById('whatsapp').value;
            const pet = document.getElementById('nome-pet').value;
            const especie = document.getElementById('especie').value;
            const servico = document.getElementById('servico').value;
            const data = document.getElementById('data').value;
            const obs = document.getElementById('observacoes').value;

            // Formatação do número do WhatsApp do negócio
            const numeroEmpresa = "5511999998888"; 

            const mensagem = `Olá, gostaria de agendar um horário na Patas %26 Cia Premium!%0A%0A` +
                             `🐾 *Dados do Agendamento:*%0A` +
                             `• *Tutor:* ${tutor}%0A` +
                             `• *WhatsApp:* ${whatsapp}%0A` +
                             `• *Pet:* ${pet} (${especie})%0A` +
                             `• *Serviço:* ${servico}%0A` +
                             `• *Data Preferencial:* ${data}%0A` +
                             `• *Observações:* ${obs || 'Nenhuma'}`;

            window.open(`https://wa.me/${numeroEmpresa}?text=${mensagem}`, '_blank');
        });
    }

    // 4. Botões de Compra da Boutique via WhatsApp
    const buyButtons = document.querySelectorAll('.buy-btn');

    buyButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            const produtoNome = e.target.parentElement.querySelector('h4').innerText;
            const numeroEmpresa = "5511999998888";
            
            const mensagem = `Olá, gostaria de comprar o produto: *${produtoNome}* anunciado no site!`;
            window.open(`https://wa.me/${numeroEmpresa}?text=${encodeURIComponent(mensagem)}`, '_blank');
        });
    });

});