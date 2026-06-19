// SAT Weekly Test Application State & Logic

let state = {
  studentName: "",
  questions: [],          // Shuffled and sorted questions
  currentQuestions: [],   // Active session questions
  currentIndex: 0,
  answers: {},            // Map of question index -> selected option index (0-3)
  questionTimes: [],      // Array of seconds spent per question
  flagged: new Set(),     // Set of flagged question indices
  totalTimeSpent: 0,      // Total test time spent in seconds
  globalInterval: null,
  questionInterval: null,
  activeQuestionSeconds: 0,
  isSubmitted: false
};

// Target SAT pacing limits in seconds
const PACING_TARGETS = {
  RW: 71,    // Reading and Writing target is ~71 seconds per question
  Math: 85   // Math target is ~85 seconds per question
};

// Initialize the app on load
document.addEventListener("DOMContentLoaded", () => {
  setupEventListeners();
});

// Shuffles an array in place
function shuffleArray(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}

// Prepare questions: separate by difficulty, shuffle within each tier, and merge
function initializeTestQuestions() {
  // Separate questions by difficulty score
  const easy = satQuestions.filter(q => q.difficultyScore === 1);
  const medium = satQuestions.filter(q => q.difficultyScore === 2);
  const hard = satQuestions.filter(q => q.difficultyScore === 3);

  // Shuffle within difficulty groups
  shuffleArray(easy);
  shuffleArray(medium);
  shuffleArray(hard);

  // Concatenate to ensure increasing difficulty (Easy -> Medium -> Hard)
  state.questions = [...easy, ...medium, ...hard];
  state.questionTimes = new Array(state.questions.length).fill(0);
}

function setupEventListeners() {
  const startBtn = document.getElementById("start-btn");
  const prevBtn = document.getElementById("prev-btn");
  const nextBtn = document.getElementById("next-btn");
  const flagBtn = document.getElementById("flag-btn");
  const submitBtn = document.getElementById("submit-btn");
  const downloadPdfBtn = document.getElementById("download-pdf-btn");
  const restartBtn = document.getElementById("restart-btn");
  
  if (startBtn) startBtn.addEventListener("click", startTest);
  if (prevBtn) prevBtn.addEventListener("click", navigatePrevious);
  if (nextBtn) nextBtn.addEventListener("click", navigateNext);
  if (flagBtn) flagBtn.addEventListener("click", toggleFlag);
  if (submitBtn) submitBtn.addEventListener("click", confirmSubmit);
  if (downloadPdfBtn) downloadPdfBtn.addEventListener("click", downloadPDFReport);
  if (restartBtn) restartBtn.addEventListener("click", restartApp);
  
  // Accept Enter key on name input to start test
  const nameInput = document.getElementById("student-name-input");
  if (nameInput) {
    nameInput.addEventListener("keypress", (e) => {
      if (e.key === "Enter") {
        startTest();
      }
    });
  }
}

// Switch between SPA screens
function showScreen(screenId) {
  document.querySelectorAll(".screen").forEach(screen => {
    screen.classList.remove("active");
  });
  const activeScreen = document.getElementById(screenId);
  if (activeScreen) {
    activeScreen.classList.add("active");
  }
}

// Start test action
function startTest() {
  const nameInput = document.getElementById("student-name-input");
  state.studentName = nameInput.value.trim() || "Student";
  
  // Set student name on UI
  document.querySelectorAll(".student-name-placeholder").forEach(el => {
    el.textContent = state.studentName;
  });

  // Prepare questions
  initializeTestQuestions();

  // Reset state variables
  state.currentIndex = 0;
  state.answers = {};
  state.flagged.clear();
  state.totalTimeSpent = 0;
  state.isSubmitted = false;
  
  // Build Grid Navigation UI
  buildQuestionGrid();

  // Show active question
  renderQuestion();

  // Start timers
  startTimers();

  // Switch screens
  showScreen("test-screen");
}

function startTimers() {
  clearInterval(state.globalInterval);
  state.globalInterval = setInterval(() => {
    state.totalTimeSpent++;
  }, 1000);

  // Active question timer count-up
  startQuestionTimer();
}

function startQuestionTimer() {
  clearInterval(state.questionInterval);
  state.activeQuestionSeconds = state.questionTimes[state.currentIndex] || 0;
  
  updateQuestionTimerUI();

  state.questionInterval = setInterval(() => {
    state.activeQuestionSeconds++;
    state.questionTimes[state.currentIndex] = state.activeQuestionSeconds;
    updateQuestionTimerUI();
  }, 1000);
}

function updateQuestionTimerUI() {
  const timerPill = document.getElementById("question-timer-pill");
  const paceIndicator = document.getElementById("pace-indicator-badge");
  const q = state.questions[state.currentIndex];
  
  if (!q) return;

  const minutes = Math.floor(state.activeQuestionSeconds / 60);
  const seconds = state.activeQuestionSeconds % 60;
  if (timerPill) {
    timerPill.innerHTML = `<i class="far fa-clock"></i> ${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
  }

  // Pacing Calculation
  const target = PACING_TARGETS[q.subject];
  const spent = state.activeQuestionSeconds;
  
  if (paceIndicator) {
    if (spent <= target * 0.8) {
      paceIndicator.textContent = "Ahead of Pace";
      paceIndicator.className = "pace-indicator pace-ahead";
    } else if (spent <= target * 1.2) {
      paceIndicator.textContent = "On Pace";
      paceIndicator.className = "pace-indicator pace-average";
    } else {
      paceIndicator.textContent = "Behind Pace";
      paceIndicator.className = "pace-indicator pace-behind";
    }
  }
}

// Build question navigation grid on the sidebar
function buildQuestionGrid() {
  const gridContainer = document.getElementById("questions-grid-container");
  if (!gridContainer) return;
  gridContainer.innerHTML = "";

  state.questions.forEach((_, idx) => {
    const item = document.createElement("div");
    item.className = "grid-item";
    item.textContent = idx + 1;
    item.id = `grid-item-${idx}`;
    item.addEventListener("click", () => {
      navigateTo(idx);
    });
    gridContainer.appendChild(item);
  });
  updateGridStatus();
}

function updateGridStatus() {
  state.questions.forEach((_, idx) => {
    const item = document.getElementById(`grid-item-${idx}`);
    if (!item) return;

    // Reset classes
    item.className = "grid-item";

    if (idx === state.currentIndex) {
      item.classList.add("active");
    } else if (state.answers[idx] !== undefined) {
      item.classList.add("answered");
    }

    if (state.flagged.has(idx)) {
      item.classList.add("flagged");
    }
  });
}

// Load current question to UI
function renderQuestion() {
  const q = state.questions[state.currentIndex];
  if (!q) return;

  // Update navigation numbers
  const numberDisplay = document.getElementById("question-number-display");
  if (numberDisplay) {
    numberDisplay.textContent = `Question ${state.currentIndex + 1} of ${state.questions.length}`;
  }

  // Domain & Skill Badges
  const domainBadge = document.getElementById("badge-domain");
  const skillBadge = document.getElementById("badge-skill");
  const diffBadge = document.getElementById("badge-difficulty");

  if (domainBadge) domainBadge.textContent = q.domain;
  if (skillBadge) skillBadge.textContent = q.skill;
  if (diffBadge) {
    diffBadge.textContent = q.difficulty;
    diffBadge.className = `badge badge-difficulty difficulty-${q.difficulty}`;
  }

  // Flag button state
  const flagBtn = document.getElementById("flag-btn");
  if (flagBtn) {
    if (state.flagged.has(state.currentIndex)) {
      flagBtn.classList.add("flagged");
      flagBtn.innerHTML = `<i class="fas fa-star"></i> Flagged`;
    } else {
      flagBtn.classList.remove("flagged");
      flagBtn.innerHTML = `<i class="far fa-star"></i> Flag Question`;
    }
  }

  // Dynamic Layout Structure
  const bodyContainer = document.getElementById("question-body-container");
  if (!bodyContainer) return;
  bodyContainer.innerHTML = "";

  if (q.subject === "RW" && q.passage) {
    // Split View layout
    bodyContainer.className = "question-body split-container animated-item";
    
    const passagePanel = document.createElement("div");
    passagePanel.className = "passage-panel";
    passagePanel.innerHTML = q.passage.replace(/\n/g, "<br><br>");
    
    const questionPanel = document.createElement("div");
    questionPanel.className = "question-panel";
    
    const qText = document.createElement("div");
    qText.className = "question-text";
    qText.innerHTML = q.question.replace(/\n/g, "<br>");
    
    // Inject SVG graph if graphType exists
    if (q.graphType) {
      const graphWrapper = document.createElement("div");
      graphWrapper.className = "graph-container";
      qText.appendChild(graphWrapper);
      renderSVGGraph(q.graphType, graphWrapper);
    }
    
    const optionsDiv = document.createElement("div");
    optionsDiv.className = "options-list";
    optionsDiv.id = "options-container";
    
    questionPanel.appendChild(qText);
    questionPanel.appendChild(optionsDiv);
    
    bodyContainer.appendChild(passagePanel);
    bodyContainer.appendChild(questionPanel);
  } else {
    // Single View centered layout (Math / passage-less questions)
    bodyContainer.className = "question-body single-column animated-item";
    
    const qText = document.createElement("div");
    qText.className = "question-text";
    qText.innerHTML = q.question.replace(/\n/g, "<br>");
    
    // Inject SVG graph if graphType exists
    if (q.graphType) {
      const graphWrapper = document.createElement("div");
      graphWrapper.className = "graph-container";
      qText.appendChild(graphWrapper);
      renderSVGGraph(q.graphType, graphWrapper);
    }
    
    const optionsDiv = document.createElement("div");
    optionsDiv.className = "options-list";
    optionsDiv.id = "options-container";
    
    bodyContainer.appendChild(qText);
    bodyContainer.appendChild(optionsDiv);
  }

  // Render options inside options-container
  const optionsContainer = document.getElementById("options-container");
  if (optionsContainer) {
    optionsContainer.innerHTML = "";
    const alphabet = ["A", "B", "C", "D"];
    q.options.forEach((optText, idx) => {
      const btn = document.createElement("button");
      btn.className = "option-button";
      if (state.answers[state.currentIndex] === idx) {
        btn.classList.add("selected");
      }
      btn.addEventListener("click", () => selectOption(idx));
      
      const letterSpan = document.createElement("span");
      letterSpan.className = "option-letter";
      letterSpan.textContent = alphabet[idx];
      
      const textSpan = document.createElement("span");
      textSpan.className = "option-text";
      textSpan.textContent = optText;
      
      btn.appendChild(letterSpan);
      btn.appendChild(textSpan);
      optionsContainer.appendChild(btn);
    });
  }

  // Handle pagination button visibilities
  const prevBtn = document.getElementById("prev-btn");
  const nextBtn = document.getElementById("next-btn");
  const submitBtn = document.getElementById("submit-btn");

  if (prevBtn) {
    prevBtn.style.visibility = state.currentIndex === 0 ? "hidden" : "visible";
  }
  
  if (nextBtn) {
    if (state.currentIndex === state.questions.length - 1) {
      nextBtn.style.display = "none";
      submitBtn.style.display = "inline-flex";
    } else {
      nextBtn.style.display = "inline-flex";
      submitBtn.style.display = "none";
    }
  }

  updateGridStatus();

  // Render LaTeX math formulas
  if (window.renderMathInElement) {
    renderMathInElement(bodyContainer, {
      delimiters: [
        {left: "$$", right: "$$", display: true},
        {left: "$", right: "$", display: false}
      ],
      throwOnError: false
    });
  }
}

function selectOption(optionIdx) {
  state.answers[state.currentIndex] = optionIdx;
  
  // Visually select options immediately
  const options = document.querySelectorAll(".option-button");
  options.forEach((opt, idx) => {
    if (idx === optionIdx) {
      opt.classList.add("selected");
    } else {
      opt.classList.remove("selected");
    }
  });

  updateGridStatus();
}

function navigateTo(targetIdx) {
  if (targetIdx < 0 || targetIdx >= state.questions.length) return;
  
  // Save current question timer
  clearInterval(state.questionInterval);
  
  // Jump index
  state.currentIndex = targetIdx;
  
  // Reload timers and render
  renderQuestion();
  startQuestionTimer();
}

function navigateNext() {
  navigateTo(state.currentIndex + 1);
}

function navigatePrevious() {
  navigateTo(state.currentIndex - 1);
}

function toggleFlag() {
  if (state.flagged.has(state.currentIndex)) {
    state.flagged.delete(state.currentIndex);
  } else {
    state.flagged.add(state.currentIndex);
  }
  renderQuestion();
}

function confirmSubmit() {
  // Check for unanswered questions
  const unansweredCount = state.questions.length - Object.keys(state.answers).length;
  let confirmMsg = "Are you sure you want to submit your test?";
  if (unansweredCount > 0) {
    confirmMsg += ` You have ${unansweredCount} unanswered questions remaining.`;
  }
  
  if (confirm(confirmMsg)) {
    submitTest();
  }
}

// Submit test logic and compute scores
function submitTest() {
  state.isSubmitted = true;
  clearInterval(state.globalInterval);
  clearInterval(state.questionInterval);

  // Compute Raw metrics
  let rwCorrect = 0;
  let mathCorrect = 0;
  let rwTotal = 0;
  let mathTotal = 0;
  
  // Track domain metrics: { correct: 0, total: 0 }
  const domainMetrics = {};
  // Track pacing metrics: { timeSpent: 0, count: 0, slowCount: 0 }
  const subjectPacing = {
    RW: { totalTime: 0, count: 0, limitExceededCount: 0 },
    Math: { totalTime: 0, count: 0, limitExceededCount: 0 }
  };

  state.questions.forEach((q, idx) => {
    const isCorrect = state.answers[idx] === q.answer;
    
    // Increment domain structures
    if (!domainMetrics[q.domain]) {
      domainMetrics[q.domain] = { correct: 0, total: 0 };
    }
    domainMetrics[q.domain].total++;
    if (isCorrect) {
      domainMetrics[q.domain].correct++;
    }

    if (q.subject === "RW") {
      rwTotal++;
      if (isCorrect) rwCorrect++;
    } else {
      mathTotal++;
      if (isCorrect) mathCorrect++;
    }

    // Pacing calculations
    const timeSpent = state.questionTimes[idx] || 0;
    subjectPacing[q.subject].totalTime += timeSpent;
    subjectPacing[q.subject].count++;
    
    // Check if exceeded pace target by 30% or more
    if (timeSpent > PACING_TARGETS[q.subject] * 1.3) {
      subjectPacing[q.subject].limitExceededCount++;
    }
  });

  // Calculate SAT Scale Scores (200 - 800 per section)
  // Linear simulation: (correct / total) * 600 + 200
  const rwScore = Math.round((rwCorrect / rwTotal) * 600 + 200);
  const mathScore = Math.round((mathCorrect / mathTotal) * 600 + 200);
  const totalScore = rwScore + mathScore;

  // Display summary data on results screen
  document.getElementById("score-total-value").textContent = totalScore;
  document.getElementById("score-rw-value").textContent = rwScore;
  document.getElementById("score-math-value").textContent = mathScore;

  // Accuracy percentages
  const totalCorrect = rwCorrect + mathCorrect;
  const accuracyPct = Math.round((totalCorrect / state.questions.length) * 100);
  document.getElementById("accuracy-pct-display").textContent = `${accuracyPct}%`;
  document.getElementById("correct-count-display").textContent = totalCorrect;

  // Time spent
  const totalTimeSpentSec = state.totalTimeSpent;
  const timeMin = Math.floor(totalTimeSpentSec / 60);
  const timeSec = totalTimeSpentSec % 60;
  document.getElementById("time-spent-display").textContent = `${timeMin}m ${timeSec}s`;

  // Speed analysis
  const avgTimeRW = Math.round(subjectPacing.RW.totalTime / (subjectPacing.RW.count || 1));
  const avgTimeMath = Math.round(subjectPacing.Math.totalTime / (subjectPacing.Math.count || 1));
  document.getElementById("pacing-rw-display").textContent = `${avgTimeRW}s / q`;
  document.getElementById("pacing-math-display").textContent = `${avgTimeMath}s / q`;

  // Draw Domain Mastery list
  const domainListContainer = document.getElementById("domain-mastery-list");
  if (domainListContainer) {
    domainListContainer.innerHTML = "";
    Object.keys(domainMetrics).forEach(domainName => {
      const metrics = domainMetrics[domainName];
      const pct = Math.round((metrics.correct / metrics.total) * 100);
      
      const row = document.createElement("div");
      row.className = "domain-row";
      row.innerHTML = `
        <div class="domain-row-header">
          <span>${domainName}</span>
          <span>${pct}%</span>
        </div>
        <div class="domain-progress-bar">
          <div class="domain-progress-fill" style="width: ${pct}%"></div>
        </div>
        <div class="domain-metrics-sub">
          <span>Correct: ${metrics.correct}/${metrics.total}</span>
          <span>Pace: ${domainName.includes("Math") ? "Target ~85s" : "Target ~71s"}</span>
        </div>
      `;
      domainListContainer.appendChild(row);
    });
  }

  // Generate Targeted Recommendations
  generateRecommendations(domainMetrics, subjectPacing);

  // Build review grid
  buildReviewGrid();

  // Hide global timer element
  const globalTimerEl = document.getElementById("global-timer-display");
  if (globalTimerEl) {
    globalTimerEl.style.display = "none";
  }

  // Set current date
  const dateOptions = { year: 'numeric', month: 'long', day: 'numeric' };
  const today = new Date().toLocaleDateString("en-US", dateOptions);
  const dateEl = document.getElementById("date-display");
  if (dateEl) {
    dateEl.textContent = today;
  }

  // Show Results Screen
  showScreen("result-screen");
}

function generateRecommendations(domainMetrics, subjectPacing) {
  const recList = document.getElementById("recommendations-list-container");
  if (!recList) return;
  recList.innerHTML = "";

  const recommendations = [];

  // 1. Analyze domain accuracy deficits
  Object.keys(domainMetrics).forEach(domainName => {
    const metrics = domainMetrics[domainName];
    const pct = metrics.correct / metrics.total;

    if (pct < 0.7) {
      if (domainName === "Craft and Structure") {
        recommendations.push({
          critical: true,
          title: "Strengthen Craft and Structure Foundations",
          text: "Your accuracy in vocabulary-in-context and transition questions was below 70%. Focus on expanding your academic vocabulary and analyzing the logical connections (contrast, support, causal) between sentences."
        });
      } else if (domainName === "Information and Ideas") {
        recommendations.push({
          critical: true,
          title: "Enhance Textual Evidence Analysis",
          text: "Struggling with central ideas and textual command of evidence. Practice summarizing scientific or historical texts and mapping each question option directly back to specific facts mentioned in the passage."
        });
      } else if (domainName === "Standard English Conventions") {
        recommendations.push({
          critical: true,
          title: "Review Grammar and Boundary Punctuation",
          text: "Boundary punctuation (semicolons, colons, dash runs) and subject-verb/pronoun-antecedent rules are causing errors. Drill clause structure rules to quickly distinguish independent clauses from modifiers."
        });
      } else if (domainName === "Expression of Ideas") {
        recommendations.push({
          critical: false,
          title: "Optimize Rhetorical Synthesis Synthesis",
          text: "Rhetorical synthesis questions require selecting notes that match a specific goal. Learn to ignore correct facts in options that do not solve the prompt's defined task."
        });
      } else if (domainName === "Algebra") {
        recommendations.push({
          critical: true,
          title: "Solidify Linear Algebra Fundamentals",
          text: "Errors in linear equations and inequalities. Practice algebraic manipulation, systems of equations, and interpreting word-problem slopes quickly without arithmetic errors."
        });
      } else if (domainName === "Advanced Math") {
        recommendations.push({
          critical: true,
          title: "Master Quadratics and Factorization",
          text: "Quadratic equations, polynomials, and root equations are key focus areas. Review completing the square, using the quadratic formula, and identifying extraneous solutions."
        });
      } else if (domainName === "Problem Solving and Data Analysis") {
        recommendations.push({
          critical: false,
          title: "Refine Ratios and Statistical Analysis",
          text: "Focus on ratio conversions, unit rates, standard deviation interpretations, and calculating conditional probabilities from frequency tables."
        });
      } else if (domainName === "Geometry and Trigonometry") {
        recommendations.push({
          critical: false,
          title: "Review Circle Equations and Trig Ratios",
          text: "Focus on standard circle equations, completing the square to find center/radius, and right triangle trigonometry formulas (SOH-CAH-TOA)."
        });
      }
    }
  });

  // 2. Analyze pacing issues
  const totalSlowQuestions = subjectPacing.RW.limitExceededCount + subjectPacing.Math.limitExceededCount;
  if (totalSlowQuestions > 4) {
    recommendations.push({
      critical: true,
      title: "Develop Pacing Discipline",
      text: `You exceeded the target pace on ${totalSlowQuestions} questions. Do not spend more than 90 seconds on a single question. If a problem takes too long, flag it, choose an educated guess, and return to it later.`
    });
  }

  // 3. Fallback standard recommendations if student did perfect
  if (recommendations.length === 0) {
    recommendations.push({
      critical: false,
      title: "Excellent Overall Mastery",
      text: "You displayed stellar domain accuracy and solid pacing. Focus on doing timed full-length practice tests to maintain endurance and address minor errors."
    });
  }

  // Render cards
  recommendations.forEach((rec, idx) => {
    const card = document.createElement("div");
    card.className = `recommendation-card ${rec.critical ? "rec-critical" : ""}`;
    card.innerHTML = `
      <div class="rec-bullet">${idx + 1}</div>
      <div class="rec-content">
        <h4>${rec.title}</h4>
        <p>${rec.text}</p>
      </div>
    `;
    recList.appendChild(card);
  });
}

// Build question review navigator at the bottom of the result page
function buildReviewGrid() {
  const container = document.getElementById("review-grid-container");
  if (!container) return;
  container.innerHTML = "";

  state.questions.forEach((q, idx) => {
    const item = document.createElement("div");
    const isCorrect = state.answers[idx] === q.answer;
    item.className = `review-item ${isCorrect ? "correct" : "incorrect"}`;
    item.textContent = idx + 1;
    item.addEventListener("click", () => showReviewDetail(idx));
    container.appendChild(item);
  });

  // Load first review item details by default
  showReviewDetail(0);
}

function showReviewDetail(idx) {
  // Highlight active review item
  document.querySelectorAll(".review-item").forEach((el, elIdx) => {
    if (elIdx === idx) {
      el.classList.add("active");
    } else {
      el.classList.remove("active");
    }
  });

  const q = state.questions[idx];
  if (!q) return;

  const titleEl = document.getElementById("review-title-display");
  const metaEl = document.getElementById("review-meta-display");
  const contentEl = document.getElementById("review-content-container");

  if (titleEl) titleEl.textContent = `Question ${idx + 1} Review`;
  
  if (metaEl) {
    const isCorrect = state.answers[idx] === q.answer;
    const timeSpent = state.questionTimes[idx] || 0;
    metaEl.innerHTML = `
      <span class="badge difficulty-${q.difficulty}">${q.difficulty}</span>
      <span class="badge badge-domain">${q.domain}</span>
      <span class="badge badge-skill">${q.skill}</span>
      <span style="font-size: 0.85rem; color: var(--text-muted);">
        Time Spent: <strong>${timeSpent}s</strong> (Target: ${PACING_TARGETS[q.subject]}s)
      </span>
      <span class="badge ${isCorrect ? 'difficulty-Easy' : 'difficulty-Hard'}">
        ${isCorrect ? 'Correct' : 'Incorrect'}
      </span>
    `;
  }

  if (contentEl) {
    contentEl.innerHTML = "";

    // Layout
    const reviewBody = document.createElement("div");
    reviewBody.className = "review-detail-body";

    // Passage (if any)
    if (q.passage) {
      const passageDiv = document.createElement("div");
      passageDiv.className = "passage-panel";
      passageDiv.style.maxHeight = "200px";
      passageDiv.innerHTML = q.passage.replace(/\n/g, "<br><br>");
      reviewBody.appendChild(passageDiv);
    }

    // Question
    const qText = document.createElement("div");
    qText.className = "question-text";
    qText.innerHTML = q.question.replace(/\n/g, "<br>");
    
    // Inject SVG graph if graphType exists
    if (q.graphType) {
      const graphWrapper = document.createElement("div");
      graphWrapper.className = "graph-container";
      qText.appendChild(graphWrapper);
      renderSVGGraph(q.graphType, graphWrapper);
    }
    reviewBody.appendChild(qText);

    // Options list showing selection and correctness
    const optionsDiv = document.createElement("div");
    optionsDiv.className = "options-list";
    
    const alphabet = ["A", "B", "C", "D"];
    q.options.forEach((optText, optIdx) => {
      const optBtn = document.createElement("div");
      optBtn.className = "option-button review-option";
      
      const userSelected = state.answers[idx] === optIdx;
      const isCorrectOption = q.answer === optIdx;

      if (isCorrectOption) {
        optBtn.classList.add("correct-choice");
      } else if (userSelected && !isCorrectOption) {
        optBtn.classList.add("wrong-choice");
      }

      const letterSpan = document.createElement("span");
      letterSpan.className = "option-letter";
      letterSpan.textContent = alphabet[optIdx];

      const textSpan = document.createElement("span");
      textSpan.className = "option-text";
      textSpan.textContent = optText;

      optBtn.appendChild(letterSpan);
      optBtn.appendChild(textSpan);
      optionsDiv.appendChild(optBtn);
    });
    reviewBody.appendChild(optionsDiv);

    // Explanation Box
    const explanationDiv = document.createElement("div");
    explanationDiv.className = "explanation-box";
    explanationDiv.innerHTML = `
      <h4>Explanation:</h4>
      <p>${q.explanation}</p>
    `;
    reviewBody.appendChild(explanationDiv);

    contentEl.appendChild(reviewBody);

    // Render LaTeX math formulas in review
    if (window.renderMathInElement) {
      renderMathInElement(contentEl, {
        delimiters: [
          {left: "$$", right: "$$", display: true},
          {left: "$", right: "$", display: false}
        ],
        throwOnError: false
      });
    }
  }
}

// Download PDF Report
function downloadPDFReport() {
  const element = document.getElementById("printable-report-area");
  if (!element) return;

  const downloadBtn = document.getElementById("download-pdf-btn");
  downloadBtn.innerHTML = `<i class="fas fa-spinner fa-spin"></i> Generating PDF...`;
  downloadBtn.disabled = true;

  // Options for html2pdf
  const opt = {
    margin: [0.5, 0.5, 0.5, 0.5],
    filename: `SAT_Weekly_Test_Report_${state.studentName.replace(/\s+/g, '_')}.pdf`,
    image: { type: 'jpeg', quality: 0.98 },
    html2canvas: { 
      scale: 2, 
      useCORS: true,
      logging: false
    },
    jsPDF: { unit: 'in', format: 'letter', orientation: 'portrait' }
  };

  // Generate PDF and restore button state
  html2pdf().set(opt).from(element).save().then(() => {
    downloadBtn.innerHTML = `<i class="fas fa-download"></i> Download Report PDF`;
    downloadBtn.disabled = false;
  }).catch(err => {
    console.error("PDF generation failed: ", err);
    alert("There was an error generating your PDF. Please try printing manually (Ctrl/Cmd + P) or saving as PDF.");
    downloadBtn.innerHTML = `<i class="fas fa-download"></i> Download Report PDF`;
    downloadBtn.disabled = false;
  });
}

function restartApp() {
  // Reset inputs
  document.getElementById("student-name-input").value = "";
  state.totalTimeSpent = 0;
  
  // Show welcome screen
  showScreen("welcome-screen");
}

// ==================== DYNAMIC GRAPH GENERATOR ====================
function renderSVGGraph(type, container) {
  let svgContent = "";
  
  if (type === "cubic") {
    // y = (x - 3)(x + 2)(x - 5)
    // Scale: X unit = 20px, Y unit = 2px. Origin at (150, 150)
    let gridLines = "";
    for (let i = -6; i <= 6; i++) {
      let x = 150 + i * 20;
      gridLines += `<line x1="${x}" y1="20" x2="${x}" y2="280" class="graph-grid" />`;
      if (i !== 0) {
        gridLines += `<text x="${x}" y="162" class="graph-axis-label" text-anchor="middle">${i}</text>`;
      }
    }
    for (let j = -60; j <= 60; j += 10) {
      let y = 150 - j * 2;
      gridLines += `<line x1="20" y1="${y}" x2="280" y2="${y}" class="graph-grid" />`;
      if (j !== 0) {
        gridLines += `<text x="138" y="${y+3}" class="graph-axis-label" text-anchor="end">${j}</text>`;
      }
    }
    
    // Plot curve path
    let points = [];
    for (let px = -3.2; px <= 6.2; px += 0.1) {
      let py = (px - 3) * (px + 2) * (px - 5);
      let svgX = 150 + px * 20;
      let svgY = 150 - py * 2;
      if (svgY >= 20 && svgY <= 280) {
        points.push(`${svgX},${svgY}`);
      }
    }
    const pathD = `M ${points.join(" L ")}`;
    
    svgContent = `
      <svg viewBox="0 0 300 300" class="graph-svg">
        <text x="150" y="15" class="graph-title">Graph of y = (x - 3)(x + 2)(x - 5)</text>
        <!-- Grid -->
        ${gridLines}
        <!-- Axes -->
        <line x1="20" y1="150" x2="280" y2="150" class="graph-axis" />
        <line x1="150" y1="20" x2="150" y2="280" class="graph-axis" />
        <text x="150" y="162" class="graph-axis-label" text-anchor="middle" style="font-weight: bold;">0</text>
        <text x="290" y="153" class="graph-axis-label">x</text>
        <text x="150" y="12" class="graph-axis-label" text-anchor="middle">y</text>
        <!-- Curve -->
        <path d="${pathD}" class="graph-curve" />
        <!-- Intercept points -->
        <circle cx="${150 + 3*20}" cy="150" r="4" class="graph-point" />
        <circle cx="${150 - 2*20}" cy="150" r="4" class="graph-point" />
        <circle cx="${150 + 5*20}" cy="150" r="4" class="graph-point" />
        <text x="${150 + 3*20}" y="142" class="graph-point-label" text-anchor="middle">(3,0)</text>
        <text x="${150 - 2*20}" y="142" class="graph-point-label" text-anchor="middle">(-2,0)</text>
        <text x="${150 + 5*20}" y="142" class="graph-point-label" text-anchor="middle">(5,0)</text>
      </svg>
    `;
  } else if (type === "circle") {
    // (x - 4)^2 + (y + 5)^2 = 36
    // Center at (4, -5), Radius = 6. Origin at (120, 120), Scale: 1 unit = 15px
    let gridLines = "";
    for (let i = -7; i <= 11; i++) {
      let x = 120 + i * 15;
      gridLines += `<line x1="${x}" y1="10" x2="${x}" y2="230" class="graph-grid" />`;
      if (i !== 0 && i % 2 === 0) {
        gridLines += `<text x="${x}" y="132" class="graph-axis-label" text-anchor="middle">${i}</text>`;
      }
    }
    for (let j = -11; j <= 7; j++) {
      let y = 120 - j * 15;
      gridLines += `<line x1="10" y1="${y}" x2="230" y2="${y}" class="graph-grid" />`;
      if (j !== 0 && j % 2 === 0) {
        gridLines += `<text x="112" y="${y+3}" class="graph-axis-label" text-anchor="end">${j}</text>`;
      }
    }
    
    let cx = 120 + 4 * 15;
    let cy = 120 - (-5) * 15;
    let r = 6 * 15;
    
    svgContent = `
      <svg viewBox="0 0 240 240" class="graph-svg">
        <text x="120" y="12" class="graph-title">Graph of (x - 4)² + (y + 5)² = 36</text>
        <!-- Grid -->
        ${gridLines}
        <!-- Axes -->
        <line x1="10" y1="120" x2="230" y2="120" class="graph-axis" />
        <line x1="120" y1="10" x2="120" y2="230" class="graph-axis" />
        <text x="120" y="132" class="graph-axis-label" text-anchor="middle" style="font-weight: bold;">0</text>
        <text x="233" y="123" class="graph-axis-label">x</text>
        <text x="120" y="8" class="graph-axis-label" text-anchor="middle">y</text>
        <!-- Circle -->
        <circle cx="${cx}" cy="${cy}" r="${r}" class="graph-circle" />
        <!-- Center point -->
        <circle cx="${cx}" cy="${cy}" r="4" class="graph-point" />
        <text x="${cx + 8}" y="${cy + 3}" class="graph-point-label">(4,-5)</text>
      </svg>
    `;
  } else if (type === "circle-line") {
    // Circle: (x - 3)^2 + (y + 4)^2 = 25. Center (3, -4), radius = 5
    // Line: y + 4 = 3/4 (x - 3)
    // Scale: 1 unit = 15px. Origin at (120, 130)
    let gridLines = "";
    for (let i = -7; i <= 10; i++) {
      let x = 120 + i * 15;
      gridLines += `<line x1="${x}" y1="10" x2="${x}" y2="230" class="graph-grid" />`;
      if (i !== 0 && i % 2 === 0) {
        gridLines += `<text x="${x}" y="142" class="graph-axis-label" text-anchor="middle">${i}</text>`;
      }
    }
    for (let j = -10; j <= 7; j++) {
      let y = 130 - j * 15;
      gridLines += `<line x1="10" y1="${y}" x2="230" y2="${y}" class="graph-grid" />`;
      if (j !== 0 && j % 2 === 0) {
        gridLines += `<text x="112" y="${y+3}" class="graph-axis-label" text-anchor="end">${j}</text>`;
      }
    }
    
    let cx = 120 + 3 * 15;
    let cy = 130 - (-4) * 15;
    let r = 5 * 15;
    
    let lineX1 = 120 + (-5) * 15;
    let lineY1 = 130 - (-10) * 15;
    let lineX2 = 120 + (10) * 15;
    let lineY2 = 130 - (1.25) * 15;
    
    svgContent = `
      <svg viewBox="0 0 240 240" class="graph-svg">
        <text x="120" y="12" class="graph-title">Intersection of Circle & Line L</text>
        <!-- Grid -->
        ${gridLines}
        <!-- Axes -->
        <line x1="10" y1="130" x2="230" y2="130" class="graph-axis" />
        <line x1="120" y1="10" x2="120" y2="230" class="graph-axis" />
        <text x="120" y="142" class="graph-axis-label" text-anchor="middle" style="font-weight: bold;">0</text>
        <text x="233" y="133" class="graph-axis-label">x</text>
        <text x="120" y="8" class="graph-axis-label" text-anchor="middle">y</text>
        <!-- Circle -->
        <circle cx="${cx}" cy="${cy}" r="${r}" class="graph-circle" />
        <!-- Line L -->
        <line x1="${lineX1}" y1="${lineY1}" x2="${lineX2}" y2="${lineY2}" class="graph-line" />
        <!-- Center point -->
        <circle cx="${cx}" cy="${cy}" r="3.5" class="graph-point" style="stroke: var(--primary);" />
        <text x="${cx + 6}" y="${cy + 10}" class="graph-point-label" style="fill: var(--primary-hover); font-size: 8px;">(3,-4)</text>
        <!-- Intersection points -->
        <circle cx="${120 + 7*15}" cy="${130 - (-1)*15}" r="4" class="graph-point" />
        <circle cx="${120 - 1*15}" cy="${130 - (-7)*15}" r="4" class="graph-point" />
        <text x="${120 + 7*15}" y="${130 - (-1)*15 - 8}" class="graph-point-label" text-anchor="middle">(7,-1)</text>
        <text x="${120 - 1*15}" y="${130 - (-7)*15 + 13}" class="graph-point-label" text-anchor="middle">(-1,-7)</text>
      </svg>
    `;
  }
  
  container.innerHTML = svgContent;
}
