/* ========= src/modules/navigation/useNavigation.js ========= */
import { useState } from 'react';

export const useNavigation = (initialStack = ["root"]) => {
  const [stack, setStack] = useState(initialStack);
  
  const currentKey = stack[stack.length - 1];
  
  const goNext = (key) => {
    setStack(s => [...s, key]);
  };
  
  const goBack = () => {
    setStack(s => (s.length > 1 ? s.slice(0, -1) : s));
  };
  
  const goHome = () => {
    setStack(["root"]);
  };
  
  const canGoBack = stack.length > 1;
  
  return {
    stack,
    currentKey,
    goNext,
    goBack,
    goHome,
    canGoBack
  };
};

