'use client';
import { useEffect, useState } from 'react';
import { TYPING_WORDS } from '@/lib/site';

/** 서버 HTML에는 "롤렉스"가 고정으로 들어가고, 화면에서만 단어가 타이핑되며 바뀜 */
export default function TypingTitle() {
  const [text, setText] = useState('롤렉스');
  useEffect(() => {
    let i = 0, j = TYPING_WORDS[0].length, del = true, timer: ReturnType<typeof setTimeout>;
    const tick = () => {
      const w = TYPING_WORDS[i];
      if (!del) {
        j++; setText(w.slice(0, j));
        if (j >= w.length) { del = true; timer = setTimeout(tick, 1500); return; }
        timer = setTimeout(tick, 105);
      } else {
        j--; setText(w.slice(0, j));
        if (j <= 0) {
          del = false; let n;
          do { n = Math.floor(Math.random() * TYPING_WORDS.length); } while (n === i);
          i = n; timer = setTimeout(tick, 320); return;
        }
        timer = setTimeout(tick, 50);
      }
    };
    timer = setTimeout(tick, 1600);
    return () => clearTimeout(timer);
  }, []);
  return <b className="typed"><span>{text}</span><span className="cur" /></b>;
}
