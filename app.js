// setInterval est une fonction qui répète une action toutes les X milllisecondes
let currentIndex = 0 // il est important de mettre cette variable hors de la fonction car si on la mettait à l'intérieur, currentIndex reprendrait la valeur 0 à chaque fois que la fonction serait appelée . donc elle doit restée hors de la function pour opouvoir conserver sa valeur au dernier appel
let hasAnswered = false; // ceci va permettre de bloquer les clics après une réponse
let score = 0;
let timeLeft = 15;
let timerInterval;
const nextBtn = document.getElementById("next-btn");
const prevBtn = document.getElementById("prev-btn");


function startTimer() {
    timeLeft = 15;
    document.getElementById("timer-display").textContent = timeLeft;

    clearInterval(timerInterval); //stoppe un éventuel timer précédent
    timerInterval = setInterval(function(){
        timeLeft = timeLeft - 1;
        document.getElementById("timer-display").textContent = timeLeft;

        if (timeLeft <=0) {
            clearInterval(timerInterval);
            hasAnswered = true; // bloque les réponses, le temps est écoulé
            goToNextQuestion();
        }
    },1000); // 1000 millisecondes = 1 seconde
}

function renderQuestion() {
    hasAnswered = false;
    startTimer();
    const questionElement = document.getElementById("question-text");
    questionElement.textContent = QUESTIONS[currentIndex].question;
    const optionsContainer = document.getElementById("options-list");
    optionsContainer.innerHTML = "" // cette ligne permet de vide les précédents boutons avant que de nouveau ne viennent s'y ajouter
    QUESTIONS[currentIndex].options.forEach(function (option) {
        const btn = document.createElement("button");
        btn.textContent = option;
        // option marche parce que c'est à l'intérieur de la boucle
        btn.addEventListener("click", function () { //pour surveiller ce bouton précis et qd quelqu'un clique dessus, le bloc d'instruction en bas sera exécuté ( addEventListener veut dire ajouter un lecteur d'évènement)et ici on a mis click parce que l'évènement qu'on veut observer est le clic
            if (hasAnswered) return; //si on a déjà répondu à la question, on ignore le clic. concrètement là c'est que qd l'utilisateur clique sur une réponse, hasAnswered devient True. et donc si il essaie un autre clic, le return s'applique. et donc le dernier clic là est ignoré
            hasAnswered = true;
            clearInterval(timerInterval) // permet d'arreter le décompte dès qu'on répond à la question
            if (option === QUESTIONS[currentIndex].answer) { // comparer l'option avec le answer qu'on a mis dans data.js
                btn.classList.add("correct");
                score = score + 1 // pour incrémenter le score à chaque fois qu'une réponse est correcte
                document.getElementById("score-display").textContent = score; //cette ligne permet l'affichage en temps réel du scoe au fur et à mesure que le quiz avance
            } else {
                btn.classList.add("incorrect");
            }
        });
        optionsContainer.appendChild(btn);
    });
    prevBtn.disabled = (currentIndex === 0); // si on est à la première question, le bouton précédent est désactivé
    nextBtn.disabled = (currentIndex === QUESTIONS.length - 1); // si on est à la dernière question, le bouton suivant est désactivé
}
renderQuestion();



nextBtn.addEventListener("click", function(){ // ce bouton est lç pour qu'à chaque fois qu'on clique sur suivant , la prochaine question apparaisse avec ses options et lescénario continue    currentIndex = currentIndex + 1; 
    goToNextQuestion();
});

function showResults(){
    document.getElementById("quiz").innerHTML = `
    <h2>Résultats : ${score} / ${QUESTIONS.length + 1}<h2>
    <p>${score >= 15 ? "Bravo, futur Elon Musk africain!" : "Continue à apprendre, tu progresses !"}</p> 
    `;
}



prevBtn.addEventListener("click", function(){
    if(currentIndex > 0){
        currentIndex = currentIndex - 1
        renderQuestion();
    }
});

function goToNextQuestion(){
    if(currentIndex < QUESTIONS.length - 1){
        currentIndex = currentIndex + 1; // disons que c'ets l'incrémenttation qui permettra de faire avancer le currentIndex
        renderQuestion(); //rappeller la fonction renderquestion ici permet de passer à la question numéro le currezntindex qui vient d'être atteint
    } else {
        showResults();
    }
};