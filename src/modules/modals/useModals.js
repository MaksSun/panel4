/* ========= src/modules/modals/useModals.js ========= */
import { useState } from 'react';

export const useModals = () => {
  const [modals, setModals] = useState({
    contacts: false,
    russia: false,
    kray: false,
    city: false,
    industry: false,
    hospitals: false,
    rail: false,
    culture: false,
    alsib: false,
    dikson: false,
    air: false,
    vkPosts: false, // Добавляем для будущего виджета ВК
  });

  const openModal = (modalName) => {
    setModals(prev => ({ ...prev, [modalName]: true }));
  };

  const closeModal = (modalName) => {
    setModals(prev => ({ ...prev, [modalName]: false }));
  };

  const closeAllModals = () => {
    setModals(Object.keys(modals).reduce((acc, key) => {
      acc[key] = false;
      return acc;
    }, {}));
  };

  // Функция для обработки клика по пункту меню
  const handleMenuItemClick = (item, navigation) => {
    if (item.next) {
      navigation.goNext(item.next);
    }
    if (item.modal) {
      openModal(item.modal);
    }
  };

  return {
    modals,
    openModal,
    closeModal,
    closeAllModals,
    handleMenuItemClick
  };
};

