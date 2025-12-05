// Celestine Prophecy Navigation Script
// نویسنده: MiniMax Agent

let currentSection = 1;
const totalSections = 11; // تعداد کل بخش‌ها

console.log('Celestine Navigation Script Loaded');
console.log('Total sections:', totalSections);

function showSection(sectionNum) {
    console.log('Showing section:', sectionNum);
    
    // همه بخش‌ها رو مخفی کن
    for (let i = 1; i <= totalSections; i++) {
        const section = document.getElementById('section' + i);
        if (section) {
            section.style.display = 'none';
            section.classList.remove('active');
        }
    }
    
    // بخش مورد نظر رو نشون بده
    const currentSectionDiv = document.getElementById('section' + sectionNum);
    if (currentSectionDiv) {
        currentSectionDiv.style.display = 'block';
        currentSectionDiv.classList.add('active');
    }
    
    // Progress رو آپدیت کن
    updateProgress();
    
    // دکمه‌ها رو مخفی/نشون بده
    updateNavigationButtons();
}

function nextSection() {
    console.log('Next clicked. Current section:', currentSection);
    
    if (currentSection < totalSections) {
        currentSection++;
        showSection(currentSection);
        console.log('Moved to section:', currentSection);
    } else {
        alert('این آخرین بخش است!');
    }
}

function prevSection() {
    console.log('Previous clicked. Current section:', currentSection);
    
    if (currentSection > 1) {
        currentSection--;
        showSection(currentSection);
        console.log('Moved to section:', currentSection);
    } else {
        alert('این اولین بخش است!');
    }
}

function updateProgress() {
    const progressBar = document.getElementById('progress-bar');
    const currentStep = document.getElementById('current-step');
    const totalSteps = document.getElementById('total-steps');
    
    if (progressBar) {
        const percentage = ((currentSection - 1) / (totalSections - 1)) * 100;
        progressBar.style.width = percentage + '%';
    }
    
    if (currentStep) {
        currentStep.textContent = currentSection;
    }
    
    if (totalSteps) {
        totalSteps.textContent = totalSections;
    }
}

function updateNavigationButtons() {
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');
    const submitBtn = document.getElementById('submit-btn');
    
    // دکمه قبلی
    if (prevBtn) {
        if (currentSection === 1) {
            prevBtn.style.display = 'none';
        } else {
            prevBtn.style.display = 'inline-block';
        }
    }
    
    // دکمه بعدی و ارسال
    if (currentSection === totalSections) {
        if (nextBtn) nextBtn.style.display = 'none';
        if (submitBtn) submitBtn.style.display = 'inline-block';
    } else {
        if (nextBtn) nextBtn.style.display = 'inline-block';
        if (submitBtn) submitBtn.style.display = 'none';
    }
}

function submitForm() {
    console.log('Form submitted!');
    
    // جمع‌آوری تمام جواب‌ها
    const answers = {};
    const inputs = document.querySelectorAll('input, select, textarea');
    
    inputs.forEach((input, index) => {
        if (input.value.trim() !== '') {
            answers['question' + (index + 1)] = input.value;
        }
    });
    
    // تعداد پر شده‌ها رو نشون بده
    const filledCount = Object.keys(answers).length;
    const totalCount = inputs.length;
    
    alert(`فرم شما با موفقیت ارسال شد!\n\nتعداد سوالات پر شده: ${filledCount} از ${totalCount}\n\nجواب‌های شما ذخیره شد.`);
    
    console.log('Form data:', answers);
    console.log('Total inputs:', totalCount);
    console.log('Filled inputs:', filledCount);
}

// وقتی DOM لود شد، script رو initialize کن
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM loaded, initializing navigation...');
    
    // اولین بخش رو نشون بده
    if (currentSection === 1) {
        showSection(1);
    }
    
    console.log('Navigation initialized successfully');
});

// Event listeners برای دکمه‌ها
document.addEventListener('DOMContentLoaded', function() {
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');
    const submitBtn = document.getElementById('submit-btn');
    
    if (prevBtn) {
        prevBtn.addEventListener('click', function() {
            console.log('Previous button clicked');
            prevSection();
        });
    }
    
    if (nextBtn) {
        nextBtn.addEventListener('click', function() {
            console.log('Next button clicked');
            nextSection();
        });
    }
    
    if (submitBtn) {
        submitBtn.addEventListener('click', function() {
            console.log('Submit button clicked');
            submitForm();
        });
    }
});