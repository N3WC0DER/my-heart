// TelegramWebApp.js
import React, { useEffect } from 'react';

const TelegramWebApp = ({ children }) => {
  useEffect(() => {
    // Инициализация Telegram Web App
    if (window.Telegram && window.Telegram.WebApp) {
      const tg = window.Telegram.WebApp;
      
      // Развернуть приложение на весь экран
      tg.expand();
      
      // Настроить кнопку закрытия
      tg.BackButton.show();
      tg.BackButton.onClick(() => {
        tg.close();
      });
      
      // Можно настроить тему Telegram
      document.documentElement.style.setProperty('--tg-theme-bg-color', tg.themeParams.bg_color || '#667eea');
      document.documentElement.style.setProperty('--tg-theme-text-color', tg.themeParams.text_color || '#ffffff');
      
      return () => {
        tg.BackButton.offClick();
        tg.BackButton.hide();
      };
    }
  }, []);

  return <>{children}</>;
};

export default TelegramWebApp;