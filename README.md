# 🔴 EL BOTÓN INÚTIL: La Prueba de Paciencia

Un videojuego web completo, cómico, impredecible y altamente adictivo en español, inspirado en clásicos virales de humor e interacción como *"There Is No Game"* y *"The Stanley Parable"*.

![El Botón Inútil](https://img.shields.io/badge/Juego-Web_Interactive-red?style=for-the-badge)
![Tecnologías](https://img.shields.io/badge/Tech-React_19_|_Vite_|_Express_|_Gemini_AI-blue?style=for-the-badge)
![Sonido](https://img.shields.io/badge/Audio-Web_Audio_API-green?style=for-the-badge)

---

## 🎮 ¿De qué trata el juego?

En el centro de la pantalla hay un **BOTÓN GIGANTE EN 3D** estilo botón rojo de emergencia con un cartel claro: **"NO ME PRESIONES"**. 

Tu único objetivo es desafiar las advertencias del botón y presionarlo una y otra vez. Sin embargo, "El Botón" es una entidad cobrando vida que se volverá progresivamente más sarcástica, tramposa e impredecible.

### 🌟 Características Principales

1. **Estética Pop-Art / Arcade Humor**:
   - Fondo dinámico que cambia de color y atmósfera según el nivel de furia del botón.
   - Caja de diálogo animada con avatar gesticular que cambia de cara (Sarcástico, Pánico, Enfadado, Malvado, Llorando, Confiado).
   - Contador de clics, indicador de furia y panel de logros desbloqueables.

2. **Mecánicas de Caos Aleatorio e Impredecible**:
   - **Esquive con Auto-Reacomodo**: El botón salta y se escurre al acercar el ratón o tocar la pantalla táctil, regresando suavemente al centro.
   - **Giro y Escala**: Se expande a tamaño gigante, se vuelve diminuto o gira 360°.
   - **Señuelos Clones**: Duplicación de botones falsos de plástico flotantes.
   - **Trampas Falsas**: Alertas emergentes cómicas (Error 404, Cuenta regresiva de autodestrucción, Pantalla Azul BSoD y CAPTCHAs de verificación humana).
   - **Paciencia Extrema**: Pruebas de mantener presionado el botón por 5 segundos continuos con indicador de carga circular.
   - **Efecto Invertido**: Giros de pantalla de 180°.

3. **Narrador IA con Gemini (`gemini-3.6-flash`)**:
   - Conexión opcional con la API de Gemini que actúa como la voz viva del Botón, respondiendo con sarcasmo en tiempo real ante cada acción del jugador.
   - Sistema de diálogo local con más de 60 líneas cómicas en español para funcionamiento offline inmediato.

4. **Efectos de Sonido Sintetizados (Web Audio API)**:
   - 100% procedural sin archivos pesados ni dependencias externas.
   - Clics gomosos con variación de tono, tonos de resorte ("boing"), pitidos de alarma, estallidos de señuelos y fanfarria de logros.

5. **Logros y Persistencia (`localStorage`)**:
   - Registro de récords de clics y estadísticas detalladas del jugador.
   - 16+ logros desbloqueables con medallas (ej: *Rebelde*, *Persistente*, *Reflejos de Ninja*, *Maestro Zen*, *Soberano de Matrix*, *Hackerman*).

6. **Modo Sandbox Infinito**:
   - Al alcanzar 50 clics desbloqueas el panel de control absoluto para modificar el texto del botón, sus temas de color y forzar cualquier trampa o fase a tu antojo.

---

## 🛠️ Tecnologías Utilizadas

- **Frontend**: React 19, Vite, Framer Motion, Lucide React Icons, Tailwind CSS v4.
- **Backend / API**: Express.js, TypeScript (`tsx`, `esbuild`).
- **IA**: Google GenAI SDK (`@google/genai`) con el modelo `gemini-3.6-flash`.
- **Audio**: Web Audio API (Sintetizador analógico por software).

---

## 🚀 Instalación y Ejecución Local

1. **Clonar el repositorio e instalar dependencias**:
   ```bash
   npm install
   ```

2. **Configurar Variables de Entorno**:
   Crea o verifica el archivo `.env` tomando como base `.env.example`:
   ```env
   GEMINI_API_KEY="TU_CLAVE_DE_GEMINI_API"
   ```

3. **Iniciar servidor de desarrollo**:
   ```bash
   npm run dev
   ```
   Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

4. **Compilación para Producción**:
   ```bash
   npm run build
   npm start
   ```

---

## 📱 Compatibilidad Responsiva

Diseñado y optimizado para funcionar sin problemas en:
- Computadoras de Escritorio (Ratón, teclado y hover).
- Teléfonos Móviles y Tabletas (Eventos táctiles `touchstart` / `pointerdown`).

---

## 📄 Licencia

Este proyecto está bajo la Licencia Apache 2.0.
