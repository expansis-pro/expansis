// src/components/VideoModalButton.jsx
'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { pushEvent } from '@/utils/trackingUtils';

/**
 * Botón que abre un video de Vimeo en una ventana emergente.
 * El reproductor se carga solo al abrir la ventana, para no hacer más lenta la página.
 * Se cierra con ✕, con Escape o haciendo clic fuera del video. Abre y cierra con una animación
 * breve (fondo que se funde y video que crece desde un 94 %); sin animación si el sistema pide menos movimiento.
 * Mientras se desvanece al cerrar ya no captura clics, para que la página responda de inmediato.
 * `hash` solo se necesita si el video queda como "No listado" en Vimeo.
 */
const VideoModalButton = ({
	vimeoId,
	hash = null,
	poster,
	title,
	children,
	className = 'btn-secondary',
	trackName = 'video_corporativo',
}) => {
	const [open, setOpen] = useState(false);
	const [mounted, setMounted] = useState(false);
	const reduceMotion = useReducedMotion();
	useEffect(() => setMounted(true), []);
	const closeRef = useRef(null);
	const triggerRef = useRef(null);

	const params = new URLSearchParams({
		autoplay: '1',
		dnt: '1',
		title: '0',
		byline: '0',
		portrait: '0',
		color: 'D96B27',
	});
	if (hash) params.set('h', hash);
	const src = `https://player.vimeo.com/video/${vimeoId}?${params.toString()}`;

	const openModal = () => {
		setOpen(true);
		pushEvent('video_play', { video_name: trackName, video_provider: 'vimeo' });
	};

	const closeModal = useCallback(() => {
		setOpen(false);
		triggerRef.current?.focus();
	}, []);

	useEffect(() => {
		if (!open) return undefined;
		const onKey = (e) => {
			if (e.key === 'Escape') closeModal();
		};
		const previousOverflow = document.body.style.overflow;
		document.body.style.overflow = 'hidden';
		document.addEventListener('keydown', onKey);
		closeRef.current?.focus();
		return () => {
			document.body.style.overflow = previousOverflow;
			document.removeEventListener('keydown', onKey);
		};
	}, [open, closeModal]);

	return (
		<>
			<button ref={triggerRef} type='button' onClick={openModal} className={className}>
				{children}
			</button>

			{mounted &&
				createPortal(
					<AnimatePresence>
						{open && (
							<motion.div
								key='video-modal'
								role='dialog'
								aria-modal='true'
								aria-label={title}
								onClick={closeModal}
								initial={{ opacity: 0 }}
								animate={{ opacity: 1 }}
								exit={{ opacity: 0, pointerEvents: 'none' }}
								transition={{ duration: reduceMotion ? 0 : 0.25, ease: 'easeOut' }}
								className='fixed inset-0 z-[1000] flex items-center justify-center bg-[#0B0C0F]/90 backdrop-blur-sm p-4 sm:p-8'>
								<motion.div
									className='relative w-full max-w-5xl'
									onClick={(e) => e.stopPropagation()}
									initial={{ opacity: 0, scale: 0.94, y: 16 }}
									animate={{ opacity: 1, scale: 1, y: 0 }}
									exit={{ opacity: 0, scale: 0.96, y: 10 }}
									transition={reduceMotion ? { duration: 0 } : { type: 'spring', stiffness: 260, damping: 26, mass: 0.9 }}>
									<button
										ref={closeRef}
										type='button'
										onClick={closeModal}
										aria-label='Cerrar video'
										className='absolute -top-12 right-0 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-zinc-300 hover:text-white cursor-pointer'>
										Cerrar
										<span aria-hidden='true' className='text-xl leading-none'>✕</span>
									</button>
									<div
										className='relative w-full aspect-video bg-fondo border border-white/10'
										style={poster ? { backgroundImage: `url(${poster})`, backgroundSize: 'cover', backgroundPosition: 'center' } : undefined}>
										<iframe
											src={src}
											title={title}
											className='absolute inset-0 w-full h-full'
											allow='autoplay; fullscreen; picture-in-picture'
											allowFullScreen
										/>
									</div>
								</motion.div>
							</motion.div>
						)}
					</AnimatePresence>,
					document.body,
				)}
		</>
	);
};

export default VideoModalButton;
