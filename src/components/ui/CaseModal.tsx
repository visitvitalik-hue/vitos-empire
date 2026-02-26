import React from 'react';

// Описываем, какие данные приходят в модалку
interface CaseData {
  title: string;
  desc: string;
  metrics: {
    primary: string;
    secondary: string;
  };
  actionText: string;
  link: string;
}

interface CaseModalProps {
  data: CaseData;
  onClose: () => void;
}

export function CaseModal({ data, onClose }: CaseModalProps) {
  
  // Функция для перехода по ссылке с логированием
  const handleAction = () => {
    console.log(`[ANALYTICS] Переход в бот: ${data.title}`);
    window.open(data.link, '_blank');
  };

  return (
    <div style={{
      position: 'absolute',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      background: 'rgba(0, 0, 0, 0.75)', // Затемнение фона
      backdropFilter: 'blur(15px)', // Тот самый Luxury Blur
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 1000,
      padding: '20px'
    }}>
      <div style={{
        width: '100%',
        maxWidth: '400px',
        padding: '30px',
        border: '1px solid rgba(255, 215, 0, 0.3)', // Золотистая рамка
        borderRadius: '24px',
        background: 'linear-gradient(135deg, rgba(30,30,30,0.9), rgba(10,10,10,1))',
        color: 'white',
        textAlign: 'center',
        boxShadow: '0 20px 40px rgba(0,0,0,0.5)'
      }}>
        {/* Заголовок кейса */}
        <h2 style={{ 
          color: '#FFD700', 
          fontSize: '22px', 
          marginBottom: '15px', 
          letterSpacing: '1px' 
        }}>
          {data.title}
        </h2>

        {/* Описание */}
        <p style={{ 
          fontSize: '15px', 
          lineHeight: '1.6', 
          opacity: 0.9, 
          marginBottom: '25px' 
        }}>
          {data.desc}
        </p>

        {/* Блок с метриками (Цифры успеха) */}
        <div style={{ 
          background: 'rgba(255, 215, 0, 0.1)', 
          padding: '20px', 
          borderRadius: '16px', 
          marginBottom: '25px',
          border: '1px border rgba(255, 215, 0, 0.05)'
        }}>
          <div style={{ 
            color: '#FFD700', 
            fontSize: '18px', 
            fontWeight: 'bold',
            marginBottom: '5px'
          }}>
            {data.metrics.primary}
          </div>
          <div style={{ fontSize: '13px', opacity: 0.7 }}>
            {data.metrics.secondary}
          </div>
        </div>

        {/* Главная кнопка действия */}
        <button 
          onClick={handleAction}
          style={{
            width: '100%',
            padding: '18px',
            background: '#FFD700',
            color: '#000',
            border: 'none',
            borderRadius: '12px',
            fontWeight: 'bold',
            fontSize: '16px',
            cursor: 'pointer',
            marginBottom: '15px',
            transition: 'transform 0.2s ease'
          }}
        >
          {data.actionText}
        </button>

        {/* Кнопка закрытия */}
        <button 
          onClick={onClose}
          style={{
            background: 'none',
            border: 'none',
            color: 'white',
            opacity: 0.5,
            fontSize: '14px',
            cursor: 'pointer'
          }}
        >
          Вернуться в систему
        </button>
      </div>
    </div>
  );
}