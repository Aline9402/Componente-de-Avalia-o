
document.addEventListener('DOMContentLoaded', () => {

    // --- 1. SELECIONAR OS ELEMENTOS ---
    
    const ratingState = document.getElementById('rating-state');
    const thankYouState = document.getElementById('thank-you-state');


    const submitButton = document.getElementById('submit-button');

    const selectedRatingDisplay = document.getElementById('selected-rating-display');

    // TODOS os botões de nota (1-5). 

    const ratingButtons = document.querySelectorAll('.rating-btn');

    // --- 2. VARIÁVEL PARA GUARDAR A NOTA ---
    
    let selectedRating = null;

    // --- 3. ADICIONAR "ESCUTADORES" DE CLIQUE NOS BOTÕES DE NOTA ---

    ratingButtons.forEach(button => {
        
        button.addEventListener('click', () => {

            ratingButtons.forEach(btn => btn.classList.remove('active'));
            
            button.classList.add('active');

            selectedRating = button.textContent;
        });
    });

    // --- 4. ADICIONAR "ESCUTADOR" DE CLIQUE NO BOTÃO SUBMIT ---

    submitButton.addEventListener('click', () => {



        if (selectedRating !== null) {
            

            selectedRatingDisplay.textContent = `You selected ${selectedRating} out of 5`;


            ratingState.classList.add('hidden');
            
            thankYouState.classList.remove('hidden');

        } else {
            console.log("Por favor, selecione uma nota antes de enviar.");
        }
    });

});