// ========= modals/ContactsModal.jsx =========
import React, { useRef } from "react";
import { useOutside } from "../hooks/useOutside";

export const ContactsModal = ({
    onClose,
    i18n,
    className = "bg-white rounded-lg p-6 w-[90vw] max-w-md relative",
    overlayClassName = "fixed inset-0 bg-black/50 flex items-center justify-center z-50",
    listClassName = "space-y-2 text-sm",
}) => {
    const ref = useRef(null);
    useOutside(true, ref, onClose);

    return (
        <div className={overlayClassName} onMouseDown={onClose}>
            <div ref={ref} onMouseDown={(e) => e.stopPropagation()} className={className}>
                <button
                    onClick={onClose}
                    aria-label={i18n.close_aria}
                    className="absolute top-2 right-2 p-2 text-gray-600 hover:text-gray-800"
                >
                    ✕
                </button>
                <h2 className="text-xl font-semibold mb-4 text-center">{i18n.title}</h2>
                <ul className={listClassName}>
                    <li>
                        <strong>{i18n.address_label}</strong> {i18n.address_value}
                    </li>
                    <li>
                        <strong>{i18n.phone_label}</strong> {i18n.phone_value}
                    </li>
                    <li>
                        <strong>{i18n.email_label}</strong> {i18n.email_value}
                    </li>
                    <li>
                        <strong>{i18n.site_label}</strong>{" "}
                        <a
                            className="text-blue-600 underline"
                            href={i18n.site_href}
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            {i18n.site_text}
                        </a>
                    </li>
                </ul>
            </div>
        </div>
    );
};
