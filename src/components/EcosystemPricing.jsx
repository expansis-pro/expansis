// src/components/EcosystemPricing.jsx
'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { solutionsData, monthlyOverview, pricingTerms } from '@/data/solutionsData';

const tabMeta = {
	'marca-personal-profesionales': {
		code: 'MOD-01',
		image: '/assets/images/marca-personal.webp',
	},
	'empresas-b2b': {
		code: 'MOD-02',
		image: '/assets/images/empresa-b2b.webp',
	},
	ecommerce: {
		code: 'MOD-03',
		image: '/assets/images/ecommerce.webp',
	},
};

export default function EcosystemPricing() {
	const plans = solutionsData.map((solution) => ({
		...solution,
		...(tabMeta[solution.slug] || { code: 'MOD', image: '/assets/images/ecommerce.webp' }),
		tabLabel: solution.tabLabel || solution.title,
	}));

	const [activeTab, setActiveTab] = useState(plans[1]?.slug || 'empresas-b2b');
	const currentPlan = plans.find((p) => p.slug === activeTab) || plans[0];

	return (
		<section id='planes-ecosistema' className='py-20 md:py-24 bg-[#15171B] text-white border-t border-b border-white/10'>
			<div className='container-pro max-w-5xl mx-auto px-4'>
				{/* Cabecera */}
				<div className='mb-10 md:mb-12'>
					<span className='font-mono text-xs uppercase tracking-[0.25em] text-primario block mb-2'>[ Planes ]</span>
					<h2 className='text-3xl md:text-5xl font-light tracking-tight text-white'>Elige según el tamaño de tu negocio</h2>
				</div>

				{/* Pestañas */}
				<div className='flex sm:grid sm:grid-cols-3 overflow-x-auto sm:overflow-visible no-scrollbar snap-x snap-mandatory border border-white/15 bg-[#1A1C21] divide-x divide-white/15'>
					{plans.map((plan) => {
						const isActive = activeTab === plan.slug;
						return (
							<button
								key={plan.slug}
								onClick={() => setActiveTab(plan.slug)}
								className={`py-3.5 px-5 sm:py-4 sm:px-6 text-left transition-all relative shrink-0 snap-start min-w-[140px] sm:min-w-0 flex-1 cursor-pointer ${
									isActive ? 'bg-white text-black' : 'bg-transparent text-zinc-400 hover:text-white hover:bg-white/[0.02]'
								}`}>
								<div className='flex items-center justify-between mb-1'>
									<span className={`font-mono text-[10px] tracking-widest uppercase ${isActive ? 'text-zinc-600' : 'text-zinc-500'}`}>{plan.code}</span>
									{isActive && <span className='w-1.5 h-1.5 bg-primario' />}
								</div>
								<span className='text-sm sm:text-base font-medium tracking-wide block whitespace-nowrap'>{plan.tabLabel}</span>
							</button>
						);
					})}
				</div>

				{/* Plan activo */}
				<AnimatePresence mode='wait'>
					<motion.div
						key={currentPlan.slug}
						initial={false}
						animate={{ opacity: 1, y: 0 }}
						exit={{ opacity: 0, y: -8 }}
						transition={{ duration: 0.18 }}
						className='relative border border-t-0 border-white/15 bg-[#1E2025] overflow-hidden'>
						<img src={currentPlan.image} alt={currentPlan.title} className='absolute inset-0 z-0 w-full h-full object-cover opacity-15 contrast-125 pointer-events-none' />
						<div className='absolute inset-0 z-0 bg-gradient-to-r from-[#1E2025] via-[#1E2025]/90 to-[#1E2025]/75 pointer-events-none' />

						<div className='relative z-10 grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 p-6 sm:p-10'>
							{/* Precio y acción */}
							<div className='flex flex-col'>
								<h3 className='text-2xl sm:text-3xl font-normal text-white mb-2'>{currentPlan.tabLabel}</h3>
								<p className='text-sm text-zinc-300 font-light mb-8'>{currentPlan.forWho}</p>

								<span className='text-3xl sm:text-4xl text-white font-medium'>{currentPlan.pricing.setup}</span>
								<span className='text-xs text-zinc-400 font-mono mt-2 mb-8'>{currentPlan.pricing.setupShort}</span>

								<div className='mt-auto space-y-3'>
									<button
										onClick={() => window.dispatchEvent(new Event('open-contact-drawer'))}
										className='w-full py-4 bg-primario text-white text-xs font-mono uppercase tracking-[0.2em] font-semibold hover:bg-primario/90 transition-colors cursor-pointer'>
										Cotizar {currentPlan.tabLabel} →
									</button>
									<Link href={`/soluciones/${currentPlan.slug}`} className='block text-center text-xs text-zinc-400 hover:text-white transition-colors py-1'>
										Ver detalle del plan →
									</Link>
								</div>
							</div>

							{/* Qué incluye */}
							<ul className='space-y-4 md:pt-2'>
								{currentPlan.highlights?.map((item) => (
									<li key={item} className='flex items-start gap-3 text-sm sm:text-base font-light text-zinc-100'>
										<span className='text-primario shrink-0 select-none'>✓</span>
										<span className='leading-snug'>{item}</span>
									</li>
								))}
							</ul>
						</div>
					</motion.div>
				</AnimatePresence>

				{/* Gestión mensual: igual para todos los planes */}
				<div className='mt-10 md:mt-12'>
					<span className='font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-400 block mb-3'>Gestión mensual · igual para todos los planes</span>
					<div className='grid grid-cols-1 sm:grid-cols-3 border border-white/15 divide-y sm:divide-y-0 sm:divide-x divide-white/15'>
						{monthlyOverview.map((opt) => (
							<div key={opt.name} className={`p-5 ${opt.highlight ? 'bg-primario/10' : 'bg-black/30'}`}>
								<div className='flex items-center gap-2 mb-1'>
									<span className='text-sm font-medium text-white'>{opt.name}</span>
									{opt.highlight && <span className='text-[9px] font-mono uppercase tracking-wider text-primario'>★ Recomendado</span>}
								</div>
								<span className='block text-lg text-white font-mono'>{opt.price}</span>
								<span className='block text-xs text-zinc-400 font-light mt-1'>{opt.short}</span>
							</div>
						))}
					</div>
				</div>

				{/* Condiciones en una línea */}
				<p className='mt-6 text-xs text-zinc-500 font-light'>
					{pricingTerms} ·{' '}
					<Link href='/faq' className='text-zinc-300 underline underline-offset-2 hover:text-white'>
						Más detalles en Preguntas frecuentes
					</Link>
				</p>
			</div>
		</section>
	);
}
