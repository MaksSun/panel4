import React from "react";

/**
 * Карточка в левом сайдбаре.
 * Пробрасывает ВСЕ пропсы (в том числе onClick) во внутренний <div>.
 */
export const SidebarCard = ({
  title,
  children,
  className = "",
  ...rest          // ← приём доп.‑пропсов
}) => (
  <div
    {...rest}      // ← проброс внутрь, onClick теперь работает
    className={`bg-white rounded-2xl shadow-md p-4 ${className}`}
  >
    {title && (
      <h2 className="text-sm font-semibold mb-2 text-center">{title}</h2>
    )}
    {children}
  </div>
);
