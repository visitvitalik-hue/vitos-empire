import React from 'react';

export function UIOverlay() {
  return (
    <div style={{
      position: 'absolute',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      pointerEvents: 'none', 
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
      padding: '20px',
      color: 'white',
      fontFamily: 'sans-serif'
    }}>
      {/* Верхний блок */}
      <div style={{ background: 'rgba(0,0,0,0.3)', padding: '10px', borderRadius: '10px', width: 'fit-content' }}>
        <h1 style={{ fontSize: '18px', color: '#FFD700', margin: 0 }}>VITOS EMPIRE</h1>
        <div style={{ fontSize: '11px', opacity: 0.8 }}>Боты, которые работают за вас</div>
      </div>

      {/* Нижний блок — БЕЗ анимаций, чтобы не висло */}
      <div style={{ 
        alignSelf: 'center', 
        textAlign: 'center',
        background: 'rgba(0,0,0,0.5)',
        padding: '15px',
        borderRadius: '15px',
        marginBottom: '30px',
        border: '1px solid rgba(255, 215, 0, 0.2)'
      }}>
        <div style={{ fontSize: '14px', color: '#FFD700', fontWeight: 'bold' }}>
          Жми на плиты — смотри кейсы
        </div>
        <div style={{ fontSize: '10px', opacity: 0.6, marginTop: '5px' }}>
          сферу можно крутить пальцем
        </div>
      </div>
    </div>
  );
}