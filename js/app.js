// ============================================
// REGISTRO DO SERVICE WORKER (PWA OFFLINE)
// ============================================
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js')
      .then((registration) => {
        console.log('✅ Service Worker registrado:', registration.scope);
      })
      .catch((error) => {
        console.error('❌ Erro ao registrar Service Worker:', error);
      });
  });
}

// ============================================
// ESTADO DA APLICAÇÃO
// ============================================
const AppState = {
  currentWorkoutId: null,
  currentExerciseId: null
};

// ============================================
// ELEMENTOS DO DOM
// ============================================
const DOM = {
  // Telas
  screens: document.querySelectorAll('.screen'),
  
  // Navegação
  tabbarBtns: document.querySelectorAll('.tabbar__btn'),
  backBtns: document.querySelectorAll('[data-back]'),
  
  // Lista de treinos
  workoutList: document.getElementById('workoutList'),
  workoutTitle: document.getElementById('workoutTitle'),
  
  // Lista de exercícios
  exerciseList: document.getElementById('exerciseList'),
  exerciseTitle: document.getElementById('exerciseTitle'),
  exerciseImg: document.getElementById('exerciseImg'),
  
  // Registro de séries
  inputWeight: document.getElementById('inputWeight'),
  inputReps: document.getElementById('inputReps'),
  btnSaveSet: document.getElementById('btnSaveSet'),
  setsList: document.getElementById('setsList'),
  
  // Modal de imagem
  btnExpandImg: document.getElementById('btnExpandImg'),
  imgModal: document.getElementById('imgModal'),
  modalTitle: document.getElementById('modalTitle'),
  modalImg: document.getElementById('modalImg'),
  btnCloseModal: document.getElementById('btnCloseModal'),
  
  // Histórico
  historyList: document.querySelector('#screen-history .list'),
  
  // Configurações
  inputRestDefault: document.getElementById('inputRestDefault'),
  selectBeep: document.getElementById('selectBeep')
};

// ============================================
// NAVEGAÇÃO ENTRE TELAS
// ============================================
function navigateTo(screenId) {
  DOM.screens.forEach(s => s.classList.remove('is-active'));
  document.getElementById(screenId).classList.add('is-active');
}

// Tabs na barra inferior
DOM.tabbarBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    DOM.tabbarBtns.forEach(b => b.classList.remove('is-active'));
    btn.classList.add('is-active');
    navigateTo(btn.dataset.screen);
    
    // Atualizar histórico ao abrir aba
    if (btn.dataset.screen === 'screen-history') {
      renderHistory();
    }
  });
});

// Botões de voltar
DOM.backBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    navigateTo('screen-home');
    DOM.tabbarBtns.forEach(b => b.classList.remove('is-active'));
    DOM.tabbarBtns[0].classList.add('is-active');
    RestTimer.stop();
  });
});

// ============================================
// RENDERIZAÇÃO
// ============================================

// Renderizar lista de treinos
function renderWorkouts() {
  DOM.workoutList.innerHTML = '';
  
  Data.workouts.forEach(workout => {
    const item = document.createElement('div');
    item.className = 'list__item';
    item.dataset.workoutId = workout.id;
    item.innerHTML = `
      <div class="list__title">${workout.name}</div>
      <div class="list__sub">${workout.description}</div>
    `;
    DOM.workoutList.appendChild(item);
  });
}

// Renderizar lista de exercícios
function renderExercises(workoutId) {
  const workout = Data.getWorkout(workoutId);
  if (!workout) return;
  
  DOM.workoutTitle.textContent = workout.name;
  DOM.exerciseList.innerHTML = '';
  
  workout.exercises.forEach(exercise => {
    const completedSets = exercise.sets.length;
    const totalSets = exercise.series;
    const progress = completedSets > 0 ? ` • ${completedSets}/${totalSets} séries` : '';
    
    const item = document.createElement('div');
    item.className = 'list__item';
    item.dataset.exerciseId = exercise.id;
    item.innerHTML = `
      <div class="list__title">${exercise.name}</div>
      <div class="list__sub">${exercise.series} séries • ${exercise.reps} reps${progress}</div>
    `;
    DOM.exerciseList.appendChild(item);
  });
}

// Renderizar tela de exercício
function renderExercise(workoutId, exerciseId) {
  const exercise = Data.getExercise(workoutId, exerciseId);
  if (!exercise) return;
  
  DOM.exerciseTitle.textContent = exercise.name;
  DOM.exerciseImg.src = exercise.image;
  
  renderSets(workoutId, exerciseId);
}

// Renderizar lista de séries
function renderSets(workoutId, exerciseId) {
  const exercise = Data.getExercise(workoutId, exerciseId);
  if (!exercise) return;
  
  DOM.setsList.innerHTML = '';
  
  if (exercise.sets.length === 0) {
    DOM.setsList.innerHTML = '<div class="hint">Nenhuma série registrada ainda.</div>';
    return;
  }
  
  exercise.sets.forEach((set, index) => {
    const item = document.createElement('div');
    item.className = 'list__item is-static';
    item.innerHTML = `
      <div class="list__title">Série ${index + 1}</div>
      <div class="list__sub">${set.weight}kg • ${set.reps} reps</div>
    `;
    DOM.setsList.appendChild(item);
  });
}

// Renderizar histórico
function renderHistory() {
  DOM.historyList.innerHTML = '';
  
  if (Data.history.length === 0) {
    DOM.historyList.innerHTML = '<div class="hint">Nenhum treino finalizado ainda.</div>';
    return;
  }
  
  Data.history.forEach(entry => {
    const item = document.createElement('div');
    item.className = 'list__item is-static';
    item.innerHTML = `
      <div class="list__title">${entry.date}</div>
      <div class="list__sub">${entry.workoutName} • ${entry.totalExercises} exercícios • ${entry.totalSets} séries</div>
    `;
    DOM.historyList.appendChild(item);
  });
}

// ============================================
// EVENTOS - HEADER
// ============================================

// Avatar/Nome - ir para perfil
const btnProfile = document.getElementById('btnProfile');
if (btnProfile) {
  btnProfile.addEventListener('click', () => {
    navigateTo('screen-settings');
    DOM.tabbarBtns.forEach(b => b.classList.remove('is-active'));
    DOM.tabbarBtns[3].classList.add('is-active'); // Aba Perfil
    updateOrbPosition();
  });
}

// Notificações
const btnNotifications = document.getElementById('btnNotifications');
if (btnNotifications) {
  btnNotifications.addEventListener('click', () => {
    alert('🔔 Você não tem novas notificações!');
  });
}

// Ofensiva (Streak)
const btnStreak = document.getElementById('btnStreak');
if (btnStreak) {
  btnStreak.addEventListener('click', () => {
    alert('🔥 Parabéns! Você está em uma sequência de 7 dias de treino!\n\nContinue assim para alcançar novos recordes!');
  });
}

// ============================================
// EVENTOS - TREINOS
// ============================================

// Abrir treino
DOM.workoutList.addEventListener('click', (e) => {
  const item = e.target.closest('[data-workout-id]');
  if (!item) return;
  
  const workoutId = item.dataset.workoutId;
  AppState.currentWorkoutId = workoutId;
  
  renderExercises(workoutId);
  navigateTo('screen-workout');
  
  // Marca tab "Treinos" como ativa
  DOM.tabbarBtns.forEach(b => b.classList.remove('is-active'));
  DOM.tabbarBtns[0].classList.add('is-active');
});

// ============================================
// EVENTOS - EXERCÍCIOS
// ============================================

// Abrir exercício
DOM.exerciseList.addEventListener('click', (e) => {
  const item = e.target.closest('[data-exercise-id]');
  if (!item) return;
  
  const exerciseId = item.dataset.exerciseId;
  AppState.currentExerciseId = exerciseId;
  
  renderExercise(AppState.currentWorkoutId, exerciseId);
  navigateTo('screen-exercise');
  
  // Limpar campos
  DOM.inputWeight.value = '';
  DOM.inputReps.value = '';
  DOM.inputWeight.focus();
});

// Salvar série
DOM.btnSaveSet.addEventListener('click', () => {
  const weight = DOM.inputWeight.value;
  const reps = DOM.inputReps.value;
  
  if (!weight || !reps) {
    alert('Preencha carga e repetições!');
    return;
  }
  
  // Adicionar série
  const success = Data.addSet(
    AppState.currentWorkoutId,
    AppState.currentExerciseId,
    weight,
    reps
  );
  
  if (success) {
    // Atualizar visualização
    renderSets(AppState.currentWorkoutId, AppState.currentExerciseId);
    
    // Limpar campos
    DOM.inputWeight.value = weight; // Mantém carga para próxima série
    DOM.inputReps.value = '';
    DOM.inputReps.focus();
    
    // Iniciar timer de descanso
    RestTimer.start(Data.settings.restTime);
  }
});

// Expandir imagem
DOM.btnExpandImg.addEventListener('click', () => {
  DOM.modalTitle.textContent = DOM.exerciseTitle.textContent;
  DOM.modalImg.src = DOM.exerciseImg.src;
  DOM.imgModal.showModal();
});

DOM.btnCloseModal.addEventListener('click', () => {
  DOM.imgModal.close();
});

DOM.imgModal.addEventListener('click', (e) => {
  const rect = DOM.imgModal.getBoundingClientRect();
  const isInDialog = (
    e.clientX >= rect.left && e.clientX <= rect.right &&
    e.clientY >= rect.top && e.clientY <= rect.bottom
  );
  if (!isInDialog) DOM.imgModal.close();
});

// ============================================
// EVENTOS - CONFIGURAÇÕES
// ============================================

// Salvar tempo de descanso
DOM.inputRestDefault.addEventListener('change', (e) => {
  const value = parseInt(e.target.value);
  if (value > 0) {
    Data.settings.restTime = value;
    Data.save();
  }
});

// Salvar configuração de som
DOM.selectBeep.addEventListener('change', (e) => {
  Data.settings.soundEnabled = e.target.value === 'on';
  Data.save();
});

// ============================================
// INICIALIZAÇÃO
// ============================================
document.addEventListener('DOMContentLoaded', () => {
  // Inicializar dados
  Data.init();
  
  // Inicializar timer
  RestTimer.init();
  
  // Renderizar treinos
  renderWorkouts();
  
  // Aplicar configurações
  DOM.inputRestDefault.value = Data.settings.restTime;
  DOM.selectBeep.value = Data.settings.soundEnabled ? 'on' : 'off';
  
  // Animar contadores da stats bar
  animateCounters();
  
  // Inicializar orb da tabbar
  initTabbarOrb();
  
  console.log('✅ App Treino Academia carregado!');
  console.log('📦 Treinos carregados:', Data.workouts.length);
});

// ============================================
// ANIMAÇÃO DE CONTADORES (STATS BAR)
// ============================================
function animateCounters() {
  const counters = document.querySelectorAll('[data-counter]');
  
  counters.forEach(counter => {
    const target = parseInt(counter.dataset.counter);
    const duration = 2000; // 2 segundos
    const step = target / (duration / 16); // 60fps
    let current = 0;
    
    const updateCounter = () => {
      current += step;
      if (current < target) {
        counter.textContent = Math.floor(current);
        requestAnimationFrame(updateCounter);
      } else {
        counter.textContent = target;
      }
    };
    
    // Delay para iniciar após o card aparecer
    setTimeout(updateCounter, 800);
  });
}

// ============================================
// TABBAR ORB (ESFERA VIAJANTE)
// ============================================
let orbUpdateTimeout;

function updateOrbPosition() {
  const orb = document.querySelector('.tabbar__orb');
  const activeBtn = document.querySelector('.tabbar__btn.is-active');
  
  if (activeBtn && orb) {
    const rect = activeBtn.getBoundingClientRect();
    const tabbarRect = document.querySelector('.tabbar').getBoundingClientRect();
    
    orb.style.left = `${rect.left - tabbarRect.left + rect.width / 2 - 4}px`;
    orb.style.top = `${rect.top - tabbarRect.top + rect.height / 2 - 4}px`;
    orb.classList.add('active');
  }
}

function initTabbarOrb() {
  const orb = document.querySelector('.tabbar__orb');
  const buttons = document.querySelectorAll('.tabbar__btn');
  
  // Posicionar orb no botão ativo inicialmente
  setTimeout(updateOrbPosition, 100);
  
  // Atualizar ao clicar
  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      clearTimeout(orbUpdateTimeout);
      orbUpdateTimeout = setTimeout(updateOrbPosition, 50);
    });
  });
}

// ============================================
// HERO BUTTON - Efeito de Partículas
// ============================================
const heroStartBtn = document.getElementById('heroStartBtn');
if (heroStartBtn) {
  heroStartBtn.addEventListener('click', (e) => {
    // Criar partículas
    const particles = heroStartBtn.querySelector('.hero-btn__particles');
    
    for (let i = 0; i < 12; i++) {
      const particle = document.createElement('div');
      particle.style.cssText = `
        position: absolute;
        width: 4px;
        height: 4px;
        background: white;
        border-radius: 50%;
        left: 50%;
        top: 50%;
        pointer-events: none;
      `;
      
      const angle = (i / 12) * Math.PI * 2;
      const velocity = 80 + Math.random() * 40;
      const tx = Math.cos(angle) * velocity;
      const ty = Math.sin(angle) * velocity;
      
      particle.style.setProperty('--x', `${tx}px`);
      particle.style.setProperty('--y', `${ty}px`);
      
      particles.appendChild(particle);
      
      particle.animate([
        { opacity: 1, transform: 'translate(0, 0) scale(1)' },
        { opacity: 0, transform: `translate(${tx}px, ${ty}px) scale(0)` }
      ], {
        duration: 600,
        easing: 'ease-out'
      });
      
      setTimeout(() => particle.remove(), 600);
    }
    
    // Navegar para primeiro treino após animação
    setTimeout(() => {
      const firstWorkout = document.querySelector('[data-workout-id]');
      if (firstWorkout) {
        firstWorkout.click();
      }
    }, 300);
  });
}
