import { useEffect, useRef, useState } from 'react';

// Recria o efeito de digitação/apagar do script.js original (typeLoop)
export function useTypedEffect(words) {
  const [text, setText] = useState('');
  const wordIndex = useRef(0);
  const charIndex = useRef(0);
  const deleting = useRef(false);

  useEffect(() => {
    let timeoutId;

    function tick() {
      const current = words[wordIndex.current];

      if (deleting.current) {
        charIndex.current -= 1;
        setText(current.substring(0, charIndex.current));
        if (charIndex.current < 0) {
          deleting.current = false;
          wordIndex.current = (wordIndex.current + 1) % words.length;
          charIndex.current = 0;
          timeoutId = setTimeout(tick, 110);
          return;
        }
      } else {
        charIndex.current += 1;
        setText(current.substring(0, charIndex.current));
        if (charIndex.current > current.length) {
          deleting.current = true;
          timeoutId = setTimeout(tick, 1400);
          return;
        }
      }

      timeoutId = setTimeout(tick, deleting.current ? 60 : 110);
    }

    timeoutId = setTimeout(tick, 110);
    return () => clearTimeout(timeoutId);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return text;
}
