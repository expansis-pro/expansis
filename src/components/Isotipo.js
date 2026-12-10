// src/components/Isotipo.js
// Isotipo de Expansis Pro (Guía de marca, dic 2026): cinco escalones en ascenso
// y el círculo sobre el último escalón. u = ancho de escalón (20 unidades),
// círculo de diámetro u y 0,5 u de aire sobre el escalón. Tinta plana, sin efectos.
// Reemplazar por ExpansisPro_Isotipo_color.svg cuando estén los archivos finales.
export default function Isotipo({ className = 'w-4 h-auto', color = '#D96B27', title }) {
	return (
		<svg
			viewBox="0 0 100 136"
			className={className}
			role={title ? 'img' : undefined}
			aria-hidden={title ? undefined : true}
			aria-label={title}
			focusable="false"
		>
			<path d="M0 136V110H20V90H40V70H60V50H80V30H100V136Z" fill={color} />
			<circle cx="90" cy="10" r="10" fill={color} />
		</svg>
	);
}
