// ============================================
// CAMADA DE ARMAZENAMENTO LOCAL (localStorage)
// ============================================

const Storage = {
  // Chaves do localStorage
  KEYS: {
    WORKOUTS: 'treino_workouts',
    HISTORY: 'treino_history',
    SETTINGS: 'treino_settings'
  },

  // Obter dados do localStorage
  get(key) {
    try {
      const data = localStorage.getItem(key);
      return data ? JSON.parse(data) : null;
    } catch (error) {
      console.error('Erro ao ler localStorage:', error);
      return null;
    }
  },

  // Salvar dados no localStorage
  set(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (error) {
      console.error('Erro ao salvar localStorage:', error);
      return false;
    }
  },

  // Remover dados
  remove(key) {
    localStorage.removeItem(key);
  },

  // Limpar tudo
  clear() {
    localStorage.clear();
  }
};

// ============================================
// MODELO DE DADOS
// ============================================

const Data = {
  // Estrutura de treinos
  workouts: [],
  
  // Estrutura de histórico
  history: [],
  
  // Configurações
  settings: {
    restTime: 60,
    soundEnabled: true
  },

  // Inicializar dados (carregar do localStorage ou criar padrão)
  init() {
    // Carregar treinos
    const savedWorkouts = Storage.get(Storage.KEYS.WORKOUTS);
    if (savedWorkouts && savedWorkouts.length > 0) {
      this.workouts = savedWorkouts;
    } else {
      // Treinos padrão (primeira vez)
      this.workouts = [
        {
          id: 'treino-a',
          name: 'Treino A',
          description: 'Peito, Ombro, Tríceps',
          exercises: [
            {
              id: 'ex-1',
              name: 'Supino Reto',
              series: 4,
              reps: '8-12',
              image: 'assets/img/placeholder-exercicio.jpg',
              sets: []
            },
            {
              id: 'ex-2',
              name: 'Supino Inclinado',
              series: 3,
              reps: '10-12',
              image: 'assets/img/placeholder-exercicio.jpg',
              sets: []
            },
            {
              id: 'ex-3',
              name: 'Desenvolvimento',
              series: 3,
              reps: '10-12',
              image: 'assets/img/placeholder-exercicio.jpg',
              sets: []
            },
            {
              id: 'ex-4',
              name: 'Elevação Lateral',
              series: 3,
              reps: '12-15',
              image: 'assets/img/placeholder-exercicio.jpg',
              sets: []
            },
            {
              id: 'ex-5',
              name: 'Tríceps Testa',
              series: 3,
              reps: '12-15',
              image: 'assets/img/placeholder-exercicio.jpg',
              sets: []
            },
            {
              id: 'ex-6',
              name: 'Tríceps Corda',
              series: 3,
              reps: '12-15',
              image: 'assets/img/placeholder-exercicio.jpg',
              sets: []
            }
          ]
        },
        {
          id: 'treino-b',
          name: 'Treino B',
          description: 'Costas, Bíceps',
          exercises: [
            {
              id: 'ex-7',
              name: 'Barra Fixa',
              series: 4,
              reps: '6-10',
              image: 'assets/img/placeholder-exercicio.jpg',
              sets: []
            },
            {
              id: 'ex-8',
              name: 'Remada Curvada',
              series: 4,
              reps: '8-12',
              image: 'assets/img/placeholder-exercicio.jpg',
              sets: []
            },
            {
              id: 'ex-9',
              name: 'Pulldown',
              series: 3,
              reps: '10-12',
              image: 'assets/img/placeholder-exercicio.jpg',
              sets: []
            },
            {
              id: 'ex-10',
              name: 'Remada Cavalinho',
              series: 3,
              reps: '12-15',
              image: 'assets/img/placeholder-exercicio.jpg',
              sets: []
            },
            {
              id: 'ex-11',
              name: 'Rosca Direta',
              series: 3,
              reps: '10-12',
              image: 'assets/img/placeholder-exercicio.jpg',
              sets: []
            },
            {
              id: 'ex-12',
              name: 'Rosca Martelo',
              series: 3,
              reps: '12-15',
              image: 'assets/img/placeholder-exercicio.jpg',
              sets: []
            }
          ]
        },
        {
          id: 'treino-c',
          name: 'Treino C',
          description: 'Pernas, Glúteos',
          exercises: [
            {
              id: 'ex-13',
              name: 'Agachamento Livre',
              series: 4,
              reps: '8-12',
              image: 'assets/img/placeholder-exercicio.jpg',
              sets: []
            },
            {
              id: 'ex-14',
              name: 'Leg Press 45°',
              series: 4,
              reps: '10-15',
              image: 'assets/img/placeholder-exercicio.jpg',
              sets: []
            },
            {
              id: 'ex-15',
              name: 'Cadeira Extensora',
              series: 3,
              reps: '12-15',
              image: 'assets/img/placeholder-exercicio.jpg',
              sets: []
            },
            {
              id: 'ex-16',
              name: 'Mesa Flexora',
              series: 3,
              reps: '12-15',
              image: 'assets/img/placeholder-exercicio.jpg',
              sets: []
            },
            {
              id: 'ex-17',
              name: 'Stiff',
              series: 3,
              reps: '10-12',
              image: 'assets/img/placeholder-exercicio.jpg',
              sets: []
            },
            {
              id: 'ex-18',
              name: 'Panturrilha em Pé',
              series: 4,
              reps: '15-20',
              image: 'assets/img/placeholder-exercicio.jpg',
              sets: []
            }
          ]
        }
      ];
      this.save();
    }

    // Carregar histórico
    const savedHistory = Storage.get(Storage.KEYS.HISTORY);
    this.history = savedHistory || [];

    // Carregar configurações
    const savedSettings = Storage.get(Storage.KEYS.SETTINGS);
    if (savedSettings) {
      this.settings = savedSettings;
    }
  },

  // Salvar todos os dados
  save() {
    Storage.set(Storage.KEYS.WORKOUTS, this.workouts);
    Storage.set(Storage.KEYS.HISTORY, this.history);
    Storage.set(Storage.KEYS.SETTINGS, this.settings);
  },

  // Obter treino por ID
  getWorkout(workoutId) {
    return this.workouts.find(w => w.id === workoutId);
  },

  // Obter exercício por ID dentro de um treino
  getExercise(workoutId, exerciseId) {
    const workout = this.getWorkout(workoutId);
    if (!workout) return null;
    return workout.exercises.find(ex => ex.id === exerciseId);
  },

  // Adicionar série a um exercício
  addSet(workoutId, exerciseId, weight, reps) {
    const exercise = this.getExercise(workoutId, exerciseId);
    if (!exercise) return false;

    exercise.sets.push({
      weight: parseFloat(weight),
      reps: parseInt(reps),
      timestamp: Date.now()
    });

    this.save();
    return true;
  },

  // Remover última série
  removeLastSet(workoutId, exerciseId) {
    const exercise = this.getExercise(workoutId, exerciseId);
    if (!exercise || exercise.sets.length === 0) return false;

    exercise.sets.pop();
    this.save();
    return true;
  },

  // Finalizar treino (salvar no histórico)
  finishWorkout(workoutId) {
    const workout = this.getWorkout(workoutId);
    if (!workout) return false;

    // Contar total de séries executadas
    const totalSets = workout.exercises.reduce((sum, ex) => sum + ex.sets.length, 0);
    const totalExercises = workout.exercises.filter(ex => ex.sets.length > 0).length;

    if (totalSets === 0) return false;

    // Adicionar ao histórico
    this.history.unshift({
      id: Date.now(),
      workoutId: workout.id,
      workoutName: workout.name,
      date: new Date().toLocaleDateString('pt-BR'),
      timestamp: Date.now(),
      totalExercises,
      totalSets
    });

    // Limpar séries do treino para próxima vez
    workout.exercises.forEach(ex => ex.sets = []);

    this.save();
    return true;
  }
};
