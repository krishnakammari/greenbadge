export function BrandLogo({ variant = 'dark', size = 'md' }) {
  const iconSize = size === 'sm' ? 'h-8 w-8' : size === 'lg' ? 'h-12 w-12' : 'h-10 w-10';
  const titleSize = size === 'sm' ? 'text-lg' : size === 'lg' ? 'text-2xl' : 'text-xl';
  const isLight = variant === 'light';

  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <svg
        viewBox="0 0 44 44"
        className={`${iconSize} shrink-0`}
        aria-hidden="true"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M22 3L6 9.2V21C6 31.1 12.8 39.8 22 42.5C31.2 39.8 38 31.1 38 21V9.2L22 3Z"
          fill={isLight ? '#FFFFFF' : '#0B3D2E'}
          stroke="#C8A24B"
          strokeWidth="2.2"
        />
        <path
          d="M22 8.2L10.5 12.7V20.9C10.5 28.4 15.5 34.8 22 37C28.5 34.8 33.5 28.4 33.5 20.9V12.7L22 8.2Z"
          fill={isLight ? '#0B3D2E' : '#11523E'}
          fillOpacity={isLight ? '0.08' : '0.45'}
        />
        <path
          d="M15.8 22.3L20 26.5L28.6 17.5"
          stroke={isLight ? '#0B3D2E' : '#FFFFFF'}
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span className="flex flex-col leading-none">
        <span
          className={`font-display ${titleSize} font-extrabold tracking-tight ${
            isLight ? 'text-white' : 'text-charcoal-950'
          }`}
        >
          Green<span className={isLight ? 'text-[#5cd19e]' : 'text-forest-800'}>Badge</span>
        </span>
        <span
          className={`mt-0.5 text-[10px] font-semibold uppercase tracking-[0.2em] ${
            isLight ? 'text-forest-100/75' : 'text-charcoal-500'
          }`}
        >
          Security Services
        </span>
      </span>
    </span>
  );
}
