export interface User {
  id: string;
  email: string;
  isVerified: boolean;
  name: string;
  phone: string;
}

export interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: number;
}