interface AnimatedCounterProps {
  end: number;
  /** Ignorado: o número não conta mais na tela (mantido pra não mexer nas páginas) */
  duration?: number;
  prefix?: string;
  suffix?: string;
  className?: string;
  /** Casas decimais a exibir (ex: 1 para 8,4) */
  decimals?: number;
  /** Separador de milhar (ex: "." para BR) */
  thousandSeparator?: string;
  /** Separador decimal */
  decimalSeparator?: string;
}

/** Número fixo, já no HTML pré-renderizado (antes saía "0" pros buscadores). */
export function AnimatedCounter({
  end,
  prefix = '',
  suffix = '',
  className = '',
  decimals = 0,
  thousandSeparator = '',
  decimalSeparator = ',',
}: AnimatedCounterProps) {
  const [intPart, decPart] = end.toFixed(decimals).split('.');
  const intFmt = thousandSeparator ? intPart.replace(/\B(?=(\d{3})+(?!\d))/g, thousandSeparator) : intPart;
  return (
    <span className={`tabular-nums ${className}`}>
      {prefix}{decPart ? `${intFmt}${decimalSeparator}${decPart}` : intFmt}{suffix}
    </span>
  );
}
