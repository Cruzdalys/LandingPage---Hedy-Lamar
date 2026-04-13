// Aguarda o DOM carregar completamente

document.addEventListener('DOMContentLoaded', function() {

    console.log('✅ JavaScript carregado! Popups prontos para uso.');

    // ============ POPUP FUNCTIONS ============

    // Função para abrir popup

    function openPopup(popupId) {

        var popup = document.getElementById(popupId);

        if (popup) {

            popup.classList.add('active');

            document.body.style.overflow = 'hidden'; // Impede scroll da página

            console.log('🔴 Popup aberto: ' + popupId);

        } else {

            console.log('❌ Popup não encontrado: ' + popupId);

        }

    }

    // Função para fechar popup

    function closePopup(popup) {

        popup.classList.remove('active');

        document.body.style.overflow = ''; // Restaura scroll

    }

    // Pega todos os botões que abrem popups

    var popupButtons = document.querySelectorAll('.btn-popup');

    console.log('🔘 Botões encontrados: ' + popupButtons.length);

    // Adiciona evento de clique em cada botão

    for (var i = 0; i < popupButtons.length; i++) {

        var button = popupButtons[i];

        button.addEventListener('click', function(event) {

            event.stopPropagation();

            var popupType = this.getAttribute('data-popup');

            var popupId = 'popup-' + popupType;

            console.log('🖱️ Botão clicado: ' + popupType);

            openPopup(popupId);

        });

    }

    // Pega todos os botões de fechar

    var closeButtons = document.querySelectorAll('.popup-close');

    console.log('❌ Botões de fechar encontrados: ' + closeButtons.length);

    // Adiciona evento de clique nos botões de fechar

    for (var j = 0; j < closeButtons.length; j++) {

        var closeBtn = closeButtons[j];

        closeBtn.addEventListener('click', function() {

            var popup = this.closest('.popup');

            closePopup(popup);

        });

    }

    // Fecha popup ao clicar fora do conteúdo

    var popups = document.querySelectorAll('.popup');

    for (var k = 0; k < popups.length; k++) {

        var popup = popups[k];

        popup.addEventListener('click', function(event) {

            if (event.target === this) {

                closePopup(this);

            }

        });

    }

    // Fecha popup com tecla ESC

    document.addEventListener('keydown', function(event) {

        if (event.key === 'Escape') {

            var activePopup = document.querySelector('.popup.active');

            if (activePopup) {

                closePopup(activePopup);

            }

        }

    });

    // Mensagem de boas-vindas no console

    console.log('%c✨ Clique nos botões VERMELHOS para abrir os popups! ✨', 'color: #ff4444; font-size: 14px; font-weight: bold;');

});
 