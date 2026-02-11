import React, { useEffect, useRef, useState, useCallback } from 'react';

const BeatingHeart = () => {
  const svgRef = useRef(null);
  const animationFrameRef = useRef(null);
  const lastTimeRef = useRef(0);
  const beatIndexRef = useRef(0);
  const scaleRef = useRef(1);

  const [heartRateMode, setHeartRateMode] = useState('default');
  const [isTransitioning, setIsTransitioning] = useState(false);

  // Два режима биения сердца
  const generalBeatIntervals = {
    default: [1.032, 1.129, 1.042, 1.02, 1.051, 0.995, 1.076, 1.069, 1.047, 1.097, 1.033, 1.022, 1.095, 1.06, 1.04, 1.046, 1.079, 1.011, 1.092, 0.991, 1.024, 1.037, 1.034, 1.038, 1.2, 1.05, 1.06, 1.14, 1.126, 1.064, 1.027, 1.036, 1.085, 1.095, 1.11, 1.169, 1.138, 1.075, 1.112, 1.045, 1.036, 1.081, 1.057, 0.965], // Обычный ритм
    rapid: [0.852, 0.846, 0.805, 0.828, 0.827, 0.848, 0.841, 0.746, 0.825, 0.877, 0.85, 0.866, 0.815, 0.837, 0.886, 0.879, 0.854, 0.886, 0.88, 0.859, 0.823, 0.89, 0.887, 0.842, 0.853, 0.82, 0.815, 0.845, 0.858, 0.899, 0.872, 0.824, 0.831, 0.846, 0.804, 0.863, 0.897, 0.882, 0.847, 0.86, 0.853]    // Быстрый ритм
    //rapid: [0.752, 0.746, 0.705, 0.728, 0.727, 0.748, 0.741, 0.646, 0.725, 0.777, 0.75, 0.766, 0.715, 0.737, 0.786, 0.779, 0.754, 0.786, 0.78, 0.759, 0.723, 0.79, 0.787, 0.742, 0.753, 0.72, 0.715, 0.745, 0.758, 0.799, 0.772, 0.724, 0.731, 0.746, 0.704, 0.763, 0.797, 0.782, 0.747, 0.76, 0.753]    // Очень быстрый ритм
  };

  // Получаем текущие интервалы в зависимости от режима
  const getCurrentIntervals = useCallback(() => {
    return generalBeatIntervals[heartRateMode];
  }, [heartRateMode]);

  // Функция для переключения режима
  const toggleHeartRate = useCallback(() => {

    setIsTransitioning(true);
    
    // Плавное переключение с небольшой задержкой
    setTimeout(() => {
      setHeartRateMode(prev => prev === 'default' ? 'rapid' : 'default');
      // Сброс индекса удара при переключении
      beatIndexRef.current = 0;
      lastTimeRef.current = 0;
      
      // Завершаем анимацию перехода
      setTimeout(() => setIsTransitioning(false), 300);
    }, 100);
  });
  
  // Анимация биения
  const animateHeart = useCallback((timestamp) => {
    if (!lastTimeRef.current) {
      lastTimeRef.current = timestamp;
    }
    
    const elapsed = (timestamp - lastTimeRef.current) / 1000;
    const currentIntervals = getCurrentIntervals();
    
    if (elapsed >= currentIntervals[beatIndexRef.current]) {
      // Начинаем новый удар
      lastTimeRef.current = timestamp;
      beatIndexRef.current = (beatIndexRef.current + 1) % currentIntervals.length;
      
      // Для быстрого режима - более интенсивное биение
      const maxScale = heartRateMode === 'rapid' ? 1.35 : 1.25;
      scaleRef.current = maxScale;
    }
    
    // Плавное возвращение к нормальному размеру
    if (scaleRef.current > 1) {
      const returnSpeed = heartRateMode === 'rapid' ? 0.25 : 0.15;
      scaleRef.current += (1 - scaleRef.current) * returnSpeed;
      
      if (scaleRef.current < 1.01) {
        scaleRef.current = 1;
      }
    }
    
    // Применяем трансформацию
    if (svgRef.current) {
      svgRef.current.style.transform = `scale(${scaleRef.current})`;
    }
    
    animationFrameRef.current = requestAnimationFrame(animateHeart);
  }, [getCurrentIntervals, heartRateMode]);
  
  // Эффект для запуска/остановки анимации
  useEffect(() => {
    animationFrameRef.current = requestAnimationFrame(animateHeart);
    
    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [animateHeart]);


  // Функция обработки клика/тапа
  const handleInteraction = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleHeartRate();
  }, [toggleHeartRate]);

  return (
    <div
      style={styles.container}
      onClick={(e) => e.preventDefault()}
      onTouchStart={handleInteraction}
      onTouchEnd={handleInteraction}
      onMouseDown={handleInteraction}
      onMouseUp={handleInteraction}
    >
        <div style={styles.heartContainer} ref={svgRef}>
            <svg 
            width="300" 
            height="300" 
            viewBox="0 0 200 200"
            style={styles.svg}
            >
            {/* Внешнее свечение */}
            <defs>
                {/* Радиальный градиент для сердца */}
                <radialGradient id="heartGradient" cx="50%" cy="50%" r="70%">
                <stop offset="0%" stopColor="#ffa1d3" stopOpacity="0.9" />
                <stop offset="50%" stopColor="#ffb6da" stopOpacity="0.9" />
                <stop offset="100%" stopColor="#fed0d6" stopOpacity="0.9" />
                </radialGradient>
                
                {/* Фильтр свечения */}
                <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
                <feGaussianBlur stdDeviation="8" result="blur" />
                <feFlood floodColor="#ffa1d3" floodOpacity="0.8" result="color" />
                <feComposite in="color" in2="blur" operator="in" result="glow" />
                <feMerge>
                    <feMergeNode in="glow" />
                    <feMergeNode in="SourceGraphic" />
                </feMerge>
                </filter>
            </defs>
            
            {/* Сердце с градиентом и свечением */}
            <path
                d="M100,185 C150,150 190,110 190,70 C190,30 150,10 100,50 C50,10 10,30 10,70 C10,110 50,150 100,185 Z"
                fill="url(#heartGradient)"
                filter="url(#glow)"
                style={styles.heart}
            />
            </svg>
        </div>
    </div>
  );
};

const styles = {
  container: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: '100vh',
    overflow: 'hidden',
    position: 'relative',
    cursor: 'pointer',
    userSelect: 'none',
    WebkitTapHighlightColor: 'transparent',
    WebkitTouchCallout: 'none',
    
  },
  heartContainer: {
    transition: 'transform 0.05s ease-out',
    transformOrigin: 'center center',
  },
  svg: {
    filter: 'drop-shadow(0 0 70px rgba(255, 105, 180, 0.7))',
    overflow: 'visible',
    pointerEvents: 'none',
  },
  heart: {
    stroke: '#FFB6C1',
    strokeWidth: '2',
    strokeOpacity: '0.5',
  },
};

export default BeatingHeart;