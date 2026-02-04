# 🏋️ App Treino Academia - PWA

Progressive Web App completo para registro de treinos de musculação.

## ✨ Funcionalidades Implementadas

### 📱 Core
- ✅ **3 Treinos padrão** (A, B, C) com 6 exercícios cada
- ✅ **Registro de séries** com carga e repetições
- ✅ **Cronômetro de descanso** automático com som (beep)
- ✅ **Histórico** de treinos realizados
- ✅ **Visualização de imagens** expandidas dos exercícios
- ✅ **Configurações** personalizáveis (tempo de descanso, som)

### 🔧 Tecnologias
- ✅ **PWA completo** (installable)
- ✅ **Offline-first** (Service Worker)
- ✅ **localStorage** para persistência
- ✅ **Mobile-first** responsivo
- ✅ **Zero frameworks** (HTML, CSS, JS puro)

## 🚀 Como Usar

### 1️⃣ Iniciar servidor local

**Python:**
```bash
python -m http.server 8080
```

**Node.js:**
```bash
npx serve
```

### 2️⃣ Abrir no navegador

```
http://localhost:8080
```

### 3️⃣ Instalar no celular

**Android/iOS:**
1. Abra o Chrome/Safari
2. Acesse via IP local: `http://192.168.X.X:8080`
3. Menu ⋮ → **"Adicionar à tela inicial"** ou **"Instalar app"**

### 4️⃣ Testar offline

1. Com o app aberto, **ative o modo avião**
2. Recarregue a página → funciona normalmente! ✨

## 📖 Como Funciona

### Fluxo de Treino

1. **Escolher treino** (A, B ou C)
2. **Selecionar exercício** 
3. **Registrar série** (carga + repetições)
4. **Timer inicia automaticamente** (60s padrão)
5. **Beep ao finalizar** descanso
6. Repetir até completar todas as séries

### Armazenamento

Todos os dados são salvos localmente no navegador:
- Treinos e exercícios
- Séries realizadas
- Histórico de treinos
- Configurações

**Nenhum dado é enviado para servidor!**

## 📁 Estrutura do Projeto

```
TreinoAcademia/
├── index.html              # Estrutura do app
├── manifest.json           # Configuração PWA
├── sw.js                   # Service Worker (offline)
├── css/
│   └── styles.css          # Estilos mobile-first
├── js/
│   ├── app.js              # Lógica principal
│   ├── data.js             # Armazenamento localStorage
│   └── timer.js            # Cronômetro com som
└── assets/
    └── img/
        ├── icon-192.png    # Ícone do app
        ├── icon-512.png    # Ícone grande
        └── placeholder-exercicio.jpg
```

## 🎯 Próximas Evoluções

### Fase 2 (Futuro)
- [ ] Cadastro de novos treinos
- [ ] Upload de fotos de exercícios
- [ ] Gráficos de evolução
- [ ] Exportar/Importar dados
- [ ] Temas claro/escuro
- [ ] Sincronização na nuvem (opcional)

## 🔒 Privacidade

- ✅ Dados 100% locais
- ✅ Funciona offline
- ✅ Sem login necessário
- ✅ Sem envio de dados

## 🛠️ Desenvolvimento

### Tecnologias Utilizadas
- HTML5 Semantic
- CSS3 (Custom Properties, Grid, Flexbox)
- JavaScript ES6+ (async/await, modules)
- Web APIs: Service Worker, localStorage, Web Audio API
- PWA: Manifest, Offline-first

### Decisões Técnicas

**Por que localStorage?**
- Simplicidade para MVP
- Sem necessidade de backend
- Acesso síncrono rápido
- Suficiente para dados estruturados pequenos

**Por que Cache First?**
- Máxima velocidade no treino
- Funciona 100% offline
- Arquivos estáticos raramente mudam

**Por que Web Audio API?**
- Som funciona sem arquivo externo
- Controle total do beep
- Compatibilidade mobile

## 📱 Compatibilidade

- ✅ Chrome/Edge 90+
- ✅ Safari 14+
- ✅ Firefox 88+
- ✅ Android 5+
- ✅ iOS 14+

## 🐛 Troubleshooting

**Service Worker não registra?**
- Use HTTP/HTTPS (file:// não funciona)
- Limpe o cache do navegador

**Som não toca?**
- Verifique configurações → Som ligado
- Interaja com a página antes (Chrome requer user gesture)

**Dados perdidos?**
- localStorage pode ser limpo pelo navegador
- Não use modo anônimo
- Considere exportar backup (futuro)

## 📝 Licença

MIT License - Livre para uso pessoal e comercial.

---

**Desenvolvido seguindo metodologia PTC FREE + Step-by-Step**

🏋️ Bons treinos!
