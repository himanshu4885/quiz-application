const questions=[
    {
        question:"Which is the largest animal in the world ?",
        answers:[
            {text:"shark" , correct: false},
            {text:"blue whale" , correct: true},
            {text:"elephant",correct:false},
            {text:"lion",correct:false}
        ]
    },
    {
        question:"Which planet is known as the Red Planet ?",
        answers:[
            {text:"Earth" , correct: false},
            {text:"Mars" , correct: true},
            {text:"Jupiter",correct:false},
            {text:"Venus",correct:false}
        ]
    },
    {
        question:"Who invented the light bulb ?",
        answers:[
            {text:"Thomas Edison" , correct: true},
            {text:"Alexander Graham Bell" , correct: false},
            {text:"Nikola Tesla",correct:false},
            {text:"Albert Einstein",correct:false}
        ]
    },
    {
        question:"What is the national bird of India ?",
        answers:[
            {text:"Parrot" , correct: false},
            {text:"Peacock" , correct: true},
            {text:"Eagle",correct:false},
            {text:"Sparrow",correct:false}
        ]
    },
    {
        question:"Which is the smallest continent in the world ?",
        answers:[
            {text:"Asia" , correct: false},
            {text:"Australia" , correct: true},
            {text:"Europe",correct:false},
            {text:"Antarctica",correct:false}
        ]
    },
    {
        question:"How many players are there in a cricket team ?",
        answers:[
            {text:"10" , correct: false},
            {text:"11" , correct: true},
            {text:"9",correct:false},
            {text:"12",correct:false}
        ]
    },
    {
        question:"What is the capital of Japan ?",
        answers:[
            {text:"Beijing" , correct: false},
            {text:"Tokyo" , correct: true},
            {text:"Seoul",correct:false},
            {text:"Bangkok",correct:false}
        ]
    },
    {
        question:"Which gas do humans inhale for survival ?",
        answers:[
            {text:"Carbon Dioxide" , correct: false},
            {text:"Oxygen" , correct: true},
            {text:"Nitrogen",correct:false},
            {text:"Hydrogen",correct:false}
        ]
    },
    {
        question:"Which is the longest river in the world ?",
        answers:[
            {text:"Amazon River" , correct: false},
            {text:"Nile River" , correct: true},
            {text:"Ganga River",correct:false},
            {text:"Yangtze River",correct:false}
        ]
    },
    {
        question:"Who is known as the Father of Computers ?",
        answers:[
            {text:"Alan Turing" , correct: false},
            {text:"Charles Babbage" , correct: true},
            {text:"Bill Gates",correct:false},
            {text:"Steve Jobs",correct:false}
        ]
    },
    {
        question:"Which country is called the Land of the Rising Sun ?",
        answers:[
            {text:"China" , correct: false},
            {text:"Japan" , correct: true},
            {text:"Thailand",correct:false},
            {text:"South Korea",correct:false}
        ]
    },
    {
        question:"What is H2O commonly known as ?",
        answers:[
            {text:"Salt" , correct: false},
            {text:"Water" , correct: true},
            {text:"Sugar",correct:false},
            {text:"Oxygen",correct:false}
        ]
    },
    {
        question:"Which is the fastest land animal ?",
        answers:[
            {text:"Cheetah" , correct: true},
            {text:"Horse" , correct: false},
            {text:"Lion",correct:false},
            {text:"Tiger",correct:false}
        ]
    },
    {
        question:"Which instrument is used to measure temperature ?",
        answers:[
            {text:"Barometer" , correct: false},
            {text:"Thermometer" , correct: true},
            {text:"Hygrometer",correct:false},
            {text:"Anemometer",correct:false}
        ]
    },
    {
        question:"Who wrote the epic 'Ramayana' ?",
        answers:[
            {text:"Ved Vyasa" , correct: false},
            {text:"Valmiki" , correct: true},
            {text:"Kalidas",correct:false},
            {text:"Tulsidas",correct:false}
        ]
    }
];

const questionElement=document.getElementById("question");
const answerButtons=document.getElementById("answer-buttons");
const nextButton=document.getElementById("next-button");

let currentQuestionIndex=0;
let score=0;

function startQuiz(){
    currentQuestionIndex=0;
    score=0;
    nextButton.innerHTML="Next";
    showQuestion();
}
function showQuestion(){
    resetState();
    let currentQuestion =questions[currentQuestionIndex];
    let questionNo=currentQuestionIndex+1;
    questionElement.innerHTML=questionNo+". "+currentQuestion.question;

    currentQuestion.answers.forEach(answer => {
        const button=document.createElement("button");
        button.innerHTML=answer.text;
        button.classList.add("btn");
        answerButtons.appendChild(button);
        if(answer.correct){
            button.dataset.correct=answer.correct;
        }
        button.addEventListener("click",selectAnswer);
    });
}
function resetState(){
    nextButton.style.display="none";
    while(answerButtons.firstChild){
        answerButtons.removeChild(answerButtons.firstChild);
    }
}
function selectAnswer(e){
    const selectedBtn=e.target;
    const isCorrect=selectedBtn.dataset.correct==="true";
    if(isCorrect){
        selectedBtn.classList.add("correct");
        score++;
    }
    else{
        selectedBtn.classList.add("incorrect");
    }
    Array.from(answerButtons.children).forEach(button=>{
        if(button.dataset.correct==="true"){
            button.classList.add("correct");
        }
        button.disabled=true;
    });
    nextButton.style.display="block";
}
function showScore(){
    resetState();
    questionElement.innerHTML=`You scored ${score} out of ${questions.length}!`;
    nextButton.innerHTML="Play again";
    nextButton.style.display="block";
}


function handleNextButton(){
    currentQuestionIndex++;
    if(currentQuestionIndex < questions.length){
        showQuestion();
    }
    else{
        showScore();
    }
}

nextButton.addEventListener("click",()=>{
    if(currentQuestionIndex < questions.length){
        handleNextButton();
    }
    else{
        startQuiz();
    }
});

startQuiz();