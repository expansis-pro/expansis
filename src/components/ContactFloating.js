// src/components/ContactFloating.js
'use client';
import React from 'react';
import Isotipo from '@/components/Isotipo';

const ContactFloating = () => {
    const handleAction = () => {
        // Dispara el evento global para abrir el panel Off-Canvas
        window.dispatchEvent(new Event('open-contact-drawer'));
    };

    return (
        <button
            onClick={handleAction}
            aria-label="Abrir formulario de contacto"
            className="fixed bottom-6 right-6 z-50 bg-primario hover:bg-primario/90 text-ghostWhite px-5 py-[18px] shadow-2xl transition-all duration-300 flex items-center justify-center group cursor-pointer"
        >
            {/* Isotipo de marca en blanco cálido sobre relleno cobre sólido */}
            <Isotipo color="#FAF9F7" className="w-5 h-auto transition-transform duration-300 group-hover:-translate-y-0.5" />
            <span className="max-w-0 overflow-hidden whitespace-nowrap group-hover:max-w-xs group-hover:ml-3 transition-all duration-300 font-mono text-xs uppercase tracking-[0.18em]">
                Contactar
            </span>
        </button>
    );
};

export default ContactFloating;
