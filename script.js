// قاعدة بيانات الأسئلة
const quizData = [
    {
        question: "ما هو المكون الرئيسي للهواء الذي يستنشقه الإنسان؟",
        options: ["الأكسجين فقط", "النيتروجين والأكسجين", "ثاني أكسيد الكربون", "الهيدروجين والأكسجين"],
        correct: 1
    },
    {
        question: "كم عدد كواكب المجموعة الشمسية؟",
        options: ["7 كواكب", "8 كواكب", "9 كواكب", "10 كواكب"],
        correct: 1
    },
    {
        question: "ما هو أكبر عضو في جسم الإنسان؟",
        options: ["القلب", "الدماغ", "الكبد", "الرئة"],
        correct: 2
    },
    {
        question: "كم درجة مئوية درجة تجمد الماء؟",
        options: ["-10 درجة", "0 درجة", "10 درجات", "15 درجة"],
        correct: 1
    },
    {
        question: "ما هي أصغر وحدة حية في الكائن الحي؟",
        options: ["الأنسجة", "الخلية", "الجزيئات", "الأعضاء"],
        correct: 1
    }
];

// متغيرات الحالة
let currentQuestion = 0;
let score = 0;
let answers = []; // تخزين إجابات المستخدم
let answered = false; // هل تم الإجابة على السؤال الحالي

// بدء الاختبار
function startQuiz() {
    currentQuestion = 0;
    score = 0;
    answers = new Array(quizData.length).fill(null);
    answered = false;
    
    document.getElementById('startScreen').classList.remove('active');
    document.getElementById('quizScreen').classList.add('active');
    
    loadQuestion();
}

// تحميل السؤال الحالي
function loadQuestion() {
    const question = quizData[currentQuestion];
    
    // تحديث رقم السؤال والتقدم
    document.getElementById('questionNumber').textContent = 
        `السؤال ${currentQuestion + 1} من ${quizData.length}`;
    
    const progress = ((currentQuestion + 1) / quizData.length) * 100;
    document.getElementById('progressFill').style.width = progress + '%';
    
    // تحديث نص السؤال
    document.getElementById('questionText').textContent = question.question;
    
    // تحديث الخيارات
    const optionsContainer = document.getElementById('optionsContainer');
    optionsContainer.innerHTML = '';
    
    question.options.forEach((option, index) => {
        const optionElement = document.createElement('div');
        optionElement.className = 'option';
        optionElement.textContent = option;
        
        // تطبيق الحالة المحفوظة
        if (answers[currentQuestion] === index) {
            optionElement.classList.add('selected');
        }
        
        optionElement.onclick = () => selectOption(index);
        optionsContainer.appendChild(optionElement);
    });
    
    // تحديث ظهور الأزرار
    updateButtonsVisibility();
    
    answered = false;
}

// اختيار خيار
function selectOption(index) {
    if (answered) return; // منع تغيير الإجابة بعد التأكيد
    
    answers[currentQuestion] = index;
    
    // تحديث الواجهة
    const options = document.querySelectorAll('.option');
    options.forEach((opt, i) => {
        opt.classList.remove('selected');
        if (i === index) {
            opt.classList.add('selected');
        }
    });
}

// الذهاب للسؤال التالي
function nextQuestion() {
    if (answers[currentQuestion] === null) {
        alert('الرجاء اختيار إجابة!');
        return;
    }
    
    if (currentQuestion < quizData.length - 1) {
        currentQuestion++;
        answered = false;
        loadQuestion();
    } else {
        // انتهاء الاختبار
        finishQuiz();
    }
}

// الذهاب للسؤال السابق
function previousQuestion() {
    if (currentQuestion > 0) {
        currentQuestion--;
        answered = false;
        loadQuestion();
    }
}

// تحديث ظهور الأزرار
function updateButtonsVisibility() {
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    
    if (currentQuestion > 0) {
        prevBtn.style.display = 'block';
    } else {
        prevBtn.style.display = 'none';
    }
    
    if (currentQuestion === quizData.length - 1) {
        nextBtn.textContent = 'انتهاء الاختبار';
    } else {
        nextBtn.textContent = 'التالي';
    }
}

// إنهاء الاختبار وعرض النتائج
function finishQuiz() {
    // حساب النتيجة
    score = 0;
    quizData.forEach((question, index) => {
        if (answers[index] === question.correct) {
            score++;
        }
    });
    
    // إظهار شاشة النتائج
    document.getElementById('quizScreen').classList.remove('active');
    document.getElementById('resultsScreen').classList.add('active');
    
    displayResults();
}

// عرض النتائج التفصيلية
function displayResults() {
    // عرض النتيجة
    document.getElementById('scoreValue').textContent = score;
    
    // رسالة التشجيع
    let message = '';
    const percentage = (score / quizData.length) * 100;
    
    if (percentage === 100) {
        message = '🌟 ممتاز جداً! أنت نجمة في العلوم!';
    } else if (percentage >= 80) {
        message = '✨ عمل رائع! أنت في الطريق الصحيح!';
    } else if (percentage >= 60) {
        message = '👍 جيد! يمكنك أن تفعل أفضل من ذلك!';
    } else if (percentage >= 40) {
        message = '📚 بحاجة إلى المزيد من الدراسة!';
    } else {
        message = '💪 حاول مرة أخرى وستحقق نتائج أفضل!';
    }
    
    document.getElementById('scoreMessage').textContent = message;
    
    // عرض تفاصيل الإجابات
    const resultsList = document.getElementById('resultsList');
    resultsList.innerHTML = '';
    
    quizData.forEach((question, index) => {
        const isCorrect = answers[index] === question.correct;
        const resultItem = document.createElement('div');
        resultItem.className = 'result-item ' + (isCorrect ? 'correct' : 'incorrect');
        
        const correctMark = isCorrect ? '✅' : '❌';
        const questionText = `${correctMark} ${question.question}`;
        const answerText = `إجابتك: ${question.options[answers[index]]}`;
        
        resultItem.innerHTML = `
            <div class="result-item-question">${questionText}</div>
            <div class="result-item-answer">${answerText}</div>
        `;
        
        resultsList.appendChild(resultItem);
    });
}

// إعادة تشغيل الاختبار
function restartQuiz() {
    document.getElementById('resultsScreen').classList.remove('active');
    document.getElementById('startScreen').classList.add('active');
}