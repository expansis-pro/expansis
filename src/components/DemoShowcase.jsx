// Tienda demo navegable: capturas + botón con contraseña.
// Recibe `demo` desde solutionsData (campo opcional por solución).

export default function DemoShowcase({ demo }) {
    if (!demo) return null;

    return (
        <section id="demo" className="py-20 bg-[#15171B] border-b border-white/10">
            <div className="container-pro max-w-5xl mx-auto px-4">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
                    <div>
                        <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-primario block mb-2">
                            [ TIENDA DEMO ]
                        </span>
                        <h2 className="text-2xl sm:text-3xl font-light text-white">{demo.title}</h2>
                    </div>
                    <p className="text-sm text-zinc-400 font-light leading-relaxed max-w-md">{demo.description}</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
                    {demo.images.map((img) => (
                        <figure key={img.src} className="border border-white/10 bg-[#1E2025]">
                            <div className="aspect-[16/10] overflow-hidden bg-black">
                                <img
                                    src={img.src}
                                    alt={img.alt}
                                    width={1440}
                                    height={900}
                                    loading="lazy"
                                    decoding="async"
                                    className="w-full h-full object-cover object-top"
                                />
                            </div>
                            <figcaption className="px-4 py-3 font-mono text-[11px] text-zinc-400 border-t border-white/10">
                                {img.caption}
                            </figcaption>
                        </figure>
                    ))}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-[1fr_auto] gap-8 items-center p-6 sm:p-8 border border-white/10 bg-[#1E2025]">
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2">
                        {demo.features.map((f) => (
                            <li key={f} className="text-xs text-zinc-300 font-light leading-relaxed pl-4 relative">
                                <span className="absolute left-0 text-primario">›</span>
                                {f}
                            </li>
                        ))}
                    </ul>
                    <div className="flex flex-col items-start md:items-end gap-3">
                        <a
                            href={demo.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 px-6 py-3 bg-primario text-black text-sm font-medium hover:bg-white transition-colors"
                        >
                            Ver tienda demo →
                        </a>
                        <p className="font-mono text-[11px] text-zinc-400">
                            Contraseña: <span className="text-white select-all">{demo.password}</span>
                        </p>
                    </div>
                </div>

                <p className="mt-4 text-[11px] text-zinc-500 font-light">{demo.disclaimer}</p>
            </div>
        </section>
    );
}
