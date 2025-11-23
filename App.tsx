
import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Gallery } from './components/Gallery';
import { Map } from './components/Map';
import { Footer } from './components/Footer';
import { ChatBubble } from './components/ChatBubble';
import { ChatWindow } from './components/ChatWindow';
import { AuthModal } from './components/AuthModal';
import { AuthProvider } from './context/AuthContext';
import { useAuth } from './hooks/useAuth';

const AppContent: React.FC = () => {
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authInitialView, setAuthInitialView] = useState<'login' | 'register'>('login');
  
  const { isAuthenticated, isVerified } = useAuth();

  const handleReserveClick = () => {
    setIsChatOpen(true);
  };

  const handleChatBubbleClick = () => {
    setIsChatOpen(true);
  }

  // NOTE: This function is kept in case we need to open the auth modal from other places in the future.
  const openAuthModal = (view: 'login' | 'register' = 'login') => {
    setAuthInitialView(view);
    setIsAuthModalOpen(true);
  }


  return (
    <>
      <Navbar onReserveClick={handleReserveClick} />
      <Hero onReserveClick={handleReserveClick} />
      <main>
        <About />
        <Gallery />
        <Map />
      </main>
      <Footer />
      {!isChatOpen && <ChatBubble onClick={handleChatBubbleClick} />}
      <ChatWindow isOpen={isChatOpen} onClose={() => setIsChatOpen(false)} />
      <AuthModal 
        isOpen={isAuthModalOpen} 
        onClose={() => setIsAuthModalOpen(false)}
        initialView={authInitialView}
      />
    </>
  );
}

const App: React.FC = () => {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
};

export default App;