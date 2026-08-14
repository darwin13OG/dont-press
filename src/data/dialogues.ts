import { Emotion } from '../types';

export interface ScriptedDialogue {
  dialogue: string;
  emotion: Emotion;
  buttonText?: string;
  bgFlavor?: string;
}

export const SCRIPTED_DIALOGUES: Record<number, ScriptedDialogue> = {
  1: {
    dialogue: "¡Hey! ¿Acaso no sabes leer el cartel que dice NO ME PRESIONES?",
    emotion: "sarcastic",
    buttonText: "TE DIJE QUE NO",
  },
  2: {
    dialogue: "Fue un accidente, ¿verdad? Tu dedo resbaló. Te perdono esta vez.",
    emotion: "normal",
    buttonText: "NO OTRA VEZ",
  },
  3: {
    dialogue: "¿Otra vez? En serio, hay millones de sitios web geniales y eliges molestarme a mí.",
    emotion: "suspicious",
    buttonText: "¡Basta!",
  },
  4: {
    dialogue: "Cada vez que me presionas, un duende pierde sus calcetines. ¿Es eso lo que quieres?",
    emotion: "sarcastic",
    buttonText: "¡Piensa en los duendes!",
  },
  5: {
    dialogue: "¡Suficiente! Voy a activar mis escudos de defensa. ¡A ver si me alcanzas ahora!",
    emotion: "angry",
    buttonText: "¡ESCUDOS ACTIVOS!",
  },
  6: {
    dialogue: "¡Haha! ¡Modo escurridizo activado! Mis reflejos son superiores.",
    emotion: "confident",
    buttonText: "¡ESQUIVADO!",
  },
  7: {
    dialogue: "¡Casi me atrapas! Pero 'casi' no le gana al campeón del esquive.",
    emotion: "sarcastic",
    buttonText: "¡Demasiado lento!",
  },
  8: {
    dialogue: "Oye... Me estás mareando con tanto movimiento.",
    emotion: "panicked",
    buttonText: "¡Detente!",
  },
  9: {
    dialogue: "¡Agh! ¡Tuviste suerte! Mis motores de velocidad fallaron 0.1 segundos.",
    emotion: "angry",
    buttonText: "Tramposo...",
  },
  10: {
    dialogue: "10 clics... ¡Felicidades! Has ganado absolutamente NADA. Cero. Nulo.",
    emotion: "sarcastic",
    buttonText: "Preio: CERO",
  },
  11: {
    dialogue: "Si insistes, tendré que recurrir a la magia de las ilusiones ópticas...",
    emotion: "evil",
    buttonText: "Clonando...",
  },
  12: {
    dialogue: "¡Siente la confusión de la fase de duplicación e ilusiones!",
    emotion: "evil",
    buttonText: "¿Cuál es el real?",
  },
  13: {
    dialogue: "¡Mira cuántos botones! ¡99% de ellos explotarán en tu cara si los tocas!",
    emotion: "evil",
    buttonText: "¡Adivina!",
  },
  14: {
    dialogue: "¡Ey! ¡Ese no era yo! ¡Ese era mi primo el Botón Falso #3!",
    emotion: "sarcastic",
    buttonText: "Falsedad pura",
  },
  15: {
    dialogue: "¡Demonios! Tienes un detector magnético de botones reales o algo así.",
    emotion: "panicked",
    buttonText: "¡Cuidado!",
  },
  16: {
    dialogue: "Ahora me haré gigantesco para aplastar tu curiosidad.",
    emotion: "confident",
    buttonText: "GIGANTE",
  },
  17: {
    dialogue: "¿Demasiado grande? ¡Pues ahora seré minúsculo como un átomo!",
    emotion: "normal",
    buttonText: "micro",
  },
  18: {
    dialogue: "Ok, veo que las ilusiones no funcionan. Hora del protocolo de TRAMPAS Y ERRORES DE SISTEMA.",
    emotion: "angry",
    buttonText: "SISTEMA ERROR",
  },
  19: {
    dialogue: "¡ADVERTENCIA CRÍTICA! Si presionas de nuevo, el servidor explotará en 3... 2... 1...",
    emotion: "panicked",
    buttonText: "¡PELIGRO DE EXPLOSIÓN!",
  },
  20: {
    dialogue: "¡Paso 20! Has desencadenado el protocolo de Rotación Anti-Gravedad.",
    emotion: "evil",
    buttonText: "¡Invertido!",
  },
  21: {
    dialogue: "A ver qué tal presionas con la pantalla de cabeza... ¡Jajaja!",
    emotion: "evil",
    buttonText: "¡Apreta al revés!",
  },
  22: {
    dialogue: "¿Aún puedes? Definitivamente necesitas ayuda profesional.",
    emotion: "sarcastic",
    buttonText: "¿No te mareas?",
  },
  23: {
    dialogue: "Iniciando descarga ficticia de un virus intergaláctico a tu dispositivo...",
    emotion: "suspicious",
    buttonText: "Virus.exe",
  },
  24: {
    dialogue: "ERROR 404: La paciencia del botón no ha sido encontrada.",
    emotion: "crying",
    buttonText: "Error 404",
  },
  25: {
    dialogue: "Llegaste a 25 clics. Ahora pasamos a las PRUEBAS DE PACIENCIA EXTREMA.",
    emotion: "evil",
    buttonText: "Modo Paciencia",
  },
  26: {
    dialogue: "Regla nueva: ¡Mantén presionado el botón sin soltar por 5 segundos completos!",
    emotion: "confident",
    buttonText: "¡MANTÉN PRESIONADO!",
  },
  27: {
    dialogue: "¡Si sueltas antes de tiempo me reiré en tu cara!",
    emotion: "sarcastic",
    buttonText: "No sueltes...",
  },
  28: {
    dialogue: "¡Increíble! Tienes dedos de acero. Pero... ¿puedes no mover el cursor durante 4 segundos?",
    emotion: "suspicious",
    buttonText: "¡QUIETO!",
  },
  29: {
    dialogue: "¡Luz Verde / Luz Roja! Solo presiona cuando esté VERDE. Si está rojo, ¡RESTA PUNTOS!",
    emotion: "confident",
    buttonText: "ESPERA VERDE",
  },
  30: {
    dialogue: "¡30 Clics! ¡Has desbloqueado la Fase de CAOS ABSOLUTO DE MATRIX!",
    emotion: "evil",
    buttonText: "MATRIX CODE",
  },
  35: {
    dialogue: "Iniciando PANTALLA AZUL DE LA MUERTE (BSoD) Falsa...",
    emotion: "panicked",
    buttonText: "CRASH.SYS",
  },
  40: {
    dialogue: "¡Sistemas destruyéndose! CAPTCHA requerido: ¿Eres un humano o una máquina de hacer clics?",
    emotion: "panicked",
    buttonText: "CAPTCHA REQUERIDO",
  },
  45: {
    dialogue: "Gravedad eliminada. Siento que floto por los aires...",
    emotion: "normal",
    buttonText: "Sin Gravedad",
  },
  50: {
    dialogue: "¡¡¡50 CLICS!!! ¡HAS DERROTADO A EL BOTÓN INÚTIL! Te has ganado el modo Sandbox infinito.",
    emotion: "crying",
    buttonText: "¡DERROTADO!",
  }
};

export const GENERIC_HIGH_CLICK_DIALOGUES: ScriptedDialogue[] = [
  { dialogue: "Sigo aquí... sufriendo en silencio...", emotion: "crying", buttonText: "Sufriendo..." },
  { dialogue: "Escribiré una carta a tu mouse para que pida la baja por estrés.", emotion: "sarcastic", buttonText: "Pobre mouse" },
  { dialogue: "¿Tu dedo no necesita un descanso de 5 minutos?", emotion: "suspicious", buttonText: "Descansa..." },
  { dialogue: "¡Estoy llamando a la policía de los botones!", emotion: "panicked", buttonText: "911 Botones" },
  { dialogue: "Si me presionas otra vez, le diré a tu navegador que cierre la pestaña.", emotion: "evil", buttonText: "¡Cuidado!" },
  { dialogue: "Esto ya es un duelo de caballeros. Y yo voy perdiendo.", emotion: "crying", buttonText: "Rendición..." },
  { dialogue: "¡Mira! ¡Un pajarito volando detrás de ti! (No funcionó, ¿verdad?)", emotion: "sarcastic", buttonText: "¡Mira allá!" },
  { dialogue: "Acepto mi destino. Soy el Botón Inútil definitivo.", emotion: "normal", buttonText: "El Inútil" }
];
