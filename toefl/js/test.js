import { state, testData } from './state.js';

export function renderTestSection() {
    const sectionData = testData[state.currentSectionIndex];
    document.getElementById('test-section-name').textContent = sectionData.title;
    
    const progressPercentage = ((state.currentSectionIndex + 1) / testData.length) * 100;
    document.getElementById('test-progress-fill').style.width = `${progressPercentage}%`;
    
    let contentHtml = '';
    
    if (sectionData.passage) {
        contentHtml += `<div class="passage">${sectionData.passage}</div>`;
    }
    
    if (sectionData.audio) {
        contentHtml += `
            <div class="passage" style="text-align: center; padding: 3rem 1rem;">
                <i class="fa-solid fa-circle-play" style="font-size: 3rem; color: var(--c-primary); margin-bottom: 1rem; cursor: pointer;"></i>
                <p style="font-weight: 500;">${sectionData.audio}</p>
                <div style="width: 100%; height: 4px; background: var(--c-border); margin-top: 1.5rem; border-radius: 2px; position: relative;">
                    <div style="width: 30%; height: 100%; background: var(--c-primary); border-radius: 2px;"></div>
                </div>
            </div>
        `;
    }

    sectionData.questions.forEach(q => {
        contentHtml += `
            <div class="question-block">
                <p class="question-text">${q.text}</p>
                <div class="options">
        `;
        q.options.forEach((opt, idx) => {
            const isChecked = state.answers[q.id] === idx ? 'checked' : '';
            contentHtml += `
                <label class="option-label">
                    <input type="radio" name="${q.id}" value="${idx}" ${isChecked}>
                    <span>${opt}</span>
                </label>
            `;
        });
        contentHtml += `</div></div>`;
    });

    document.getElementById('test-content-area').innerHTML = contentHtml;

    const btnPrev = document.getElementById('btn-test-prev');
    const btnNext = document.getElementById('btn-test-next');
    
    btnPrev.disabled = state.currentSectionIndex === 0;
    
    if (state.currentSectionIndex === testData.length - 1) {
        btnNext.textContent = 'Submit Test';
        btnNext.classList.replace('btn-outline', 'btn-primary');
    } else {
        btnNext.textContent = 'Next Section';
        btnNext.classList.replace('btn-primary', 'btn-outline');
        if(!btnNext.classList.contains('btn-primary') && !btnNext.classList.contains('btn-outline')) {
            btnNext.classList.add('btn-primary');
        }
    }

    document.querySelectorAll('input[type="radio"]').forEach(radio => {
        radio.addEventListener('change', (e) => {
            state.answers[e.target.name] = parseInt(e.target.value);
            
            document.querySelectorAll(`input[name="${e.target.name}"]`).forEach(r => {
                r.closest('.option-label').style.borderColor = 'var(--c-border)';
                r.closest('.option-label').style.backgroundColor = 'transparent';
            });
            
            if (e.target.checked) {
                e.target.closest('.option-label').style.borderColor = 'var(--c-primary)';
                e.target.closest('.option-label').style.backgroundColor = 'rgba(255, 111, 97, 0.02)';
            }
        });
    });
}

export function startTimer() {
    stopTimer();
    updateTimerDisplay();
    state.timerInterval = setInterval(() => {
        state.timeRemaining--;
        updateTimerDisplay();
        if (state.timeRemaining <= 0) {
            stopTimer();
            window.location.hash = '#results';
        }
    }, 1000);
}

export function stopTimer() {
    if (state.timerInterval) {
        clearInterval(state.timerInterval);
        state.timerInterval = null;
    }
}

export function updateTimerDisplay() {
    const minutes = Math.floor(state.timeRemaining / 60);
    const seconds = state.timeRemaining % 60;
    const display = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    const timerEl = document.getElementById('test-timer');
    if (timerEl) {
        timerEl.innerHTML = `<i class="fa-regular fa-clock"></i> ${display}`;
        if (state.timeRemaining < 300) {
            timerEl.style.color = 'var(--c-error)';
        } else {
            timerEl.style.color = 'var(--c-text-main)';
        }
    }
}

export function renderResults() {
    const answeredCount = Object.keys(state.answers).length;
    
    const readingScore = 40 + Math.floor(Math.random() * 20) + (state.answers['r_q1'] !== undefined ? 5 : 0);
    const listeningScore = 40 + Math.floor(Math.random() * 20) + (state.answers['l_q1'] !== undefined ? 5 : 0);
    const structureScore = 40 + Math.floor(Math.random() * 20) + (state.answers['s_q1'] !== undefined ? 5 : 0);
    
    const totalScore = Math.floor(((readingScore + listeningScore + structureScore) * 10) / 3);
    state.latestScore = totalScore;
    const scoreNumberEl = document.querySelector('.score-number');
    if (scoreNumberEl) scoreNumberEl.textContent = totalScore;
    
    const breakdowns = document.querySelectorAll('.breakdown-item strong');
    if (breakdowns.length >= 3) {
        breakdowns[0].textContent = readingScore;
        breakdowns[1].textContent = listeningScore;
        breakdowns[2].textContent = structureScore;
    }
    
    const badgeEl = document.querySelector('.results-recommendation .badge');
    const recTextEl = document.querySelector('.results-recommendation p');
    
    if (totalScore > 550) {
        badgeEl.textContent = 'Advanced Level';
        badgeEl.className = 'badge badge-success';
        recTextEl.innerHTML = '<strong>Sangat Baik.</strong> Anda siap untuk mengambil tes TOEFL resmi. Kemampuan Anda di semua area sudah sangat memadai.';
    } else if (totalScore > 450) {
        badgeEl.textContent = 'Intermediate Level';
        badgeEl.className = 'badge badge-success';
        badgeEl.style.backgroundColor = 'rgba(245, 158, 11, 0.1)';
        badgeEl.style.color = '#F59E0B';
        recTextEl.innerHTML = '<strong>Sudah cukup baik.</strong> Anda memiliki pemahaman dasar yang kuat. Fokus pada latihan Structure kompleks dan tingkatkan kecepatan Reading Anda.';
    } else {
        badgeEl.textContent = 'Beginner Level';
        badgeEl.className = 'badge';
        badgeEl.style.backgroundColor = 'rgba(239, 68, 68, 0.1)';
        badgeEl.style.color = 'var(--c-error)';
        recTextEl.innerHTML = '<strong>Perlu latihan dasar.</strong> Disarankan untuk memperkuat vocabulary dasar dan pemahaman grammar sebelum mengambil tes lanjutan.';
    }
}