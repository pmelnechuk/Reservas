import type { Message, User } from '../types';

// TODO: Reemplaza esta URL con la URL de tu webhook de n8n.
const N8N_WEBHOOK_URL = 'https://pmelnechuk.app.n8n.cloud/webhook-test/dbdd6fab-732f-48f7-b1b4-e0d3867a4499';

export const sendMessageToBot = async (userMessage: string, user: User | null): Promise<Message> => {
  let botResponseText: string;

  try {
    const response = await fetch(N8N_WEBHOOK_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        message: userMessage,
        user: {
          name: user?.name,
          email: user?.email,
          phone: user?.phone,
        }
      }),
    });

    if (!response.ok) {
      throw new Error(`El webhook respondió con el estado: ${response.status}`);
    }

    // Espera una respuesta JSON
    const data = await response.json();

    // Extrae el texto de la clave 'reply'
    if (data && data.reply) {
      botResponseText = data.reply;
    } else {
      // Si la clave 'reply' no existe, avisa que el formato es incorrecto.
      botResponseText = "El asistente respondió en un formato inesperado. Asegúrate de que la respuesta del webhook sea un JSON con una clave 'reply'.";
      console.warn("Respuesta inesperada del webhook:", data);
    }

  } catch (error) {
    console.error("Error al comunicarse con el webhook de n8n:", error);
    
    let errorMessage = "Lo siento, estoy teniendo problemas para conectarme. Por favor, intentá de nuevo más tarde.";
    
    if (error instanceof SyntaxError) {
        // Error al parsear JSON
        errorMessage = "El asistente no respondió con un JSON válido. Por favor, revisa la configuración de tu webhook en n8n.";
    } else if (error instanceof TypeError && error.message.includes('Failed to fetch')) {
        // Error de red/CORS
        errorMessage += "\n\nSugerencia: Este error puede ser causado por una configuración de CORS incorrecta en tu webhook. Asegúrate de que tu servicio (n8n) permita solicitudes desde este dominio.";
    }
    botResponseText = errorMessage;
  }

  const botMessage: Message = {
    id: `bot-${Date.now()}`,
    text: botResponseText,
    sender: 'bot',
    timestamp: Date.now(),
  };

  return botMessage;
};
