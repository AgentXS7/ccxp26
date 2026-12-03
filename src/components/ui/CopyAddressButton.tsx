import type React from 'react';
import { useEffect, useRef, useState } from 'react';
import { Check, Copy } from 'lucide-react';
import type { AttractionMeta } from '../../types';

/**
 * Retorna o melhor endereço copiável de um local (útil para colar no Uber/99/Maps).
 * Se um lugar adicionado pelo grupo ficou só com o fallback genérico "São Paulo - SP",
 * inclui o nome do local e o bairro para facilitar a busca no app de corrida.
 */
export function getCopyableAttractionAddress(
  attr: Pick<AttractionMeta, 'name' | 'address' | 'region'>
): string {
  const raw = attr.address?.trim() || '';
  if (raw && raw.toLowerCase() !== 'são paulo - sp') {
    return raw;
  }
  const cleanRegion = attr.region
    .replace(/^\d+\.\s*/, '')
    .replace(/Sugestões Extras do Grupo/i, '')
    .trim();
  return cleanRegion
    ? `${attr.name.trim()} — ${cleanRegion}, São Paulo - SP`
    : `${attr.name.trim()}, São Paulo - SP`;
}

/**
 * Copia texto para a área de transferência.
 * Usa a Clipboard API quando disponível e cai para execCommand
 * (iOS antigo / PWA em contextos onde a API falha).
 */
export async function copyTextToClipboard(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard?.writeText && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // segue para o fallback
  }
  try {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.top = '0';
    ta.style.left = '0';
    ta.style.opacity = '0';
    ta.style.fontSize = '16px'; // evita zoom no iOS
    document.body.appendChild(ta);
    ta.select();
    ta.setSelectionRange(0, text.length);
    const ok = document.execCommand('copy');
    document.body.removeChild(ta);
    return ok;
  } catch {
    return false;
  }
}

interface CopyAddressButtonProps {
  address: string;
  /** Mostra o texto "Copiar" ao lado do ícone */
  showLabel?: boolean;
  className?: string;
}

export function CopyAddressButton({ address, showLabel = false, className = '' }: CopyAddressButtonProps) {
  const [status, setStatus] = useState<'idle' | 'copied' | 'error'>('idle');
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const text = address?.trim();
  if (!text) return null;

  const handleClick = async (e: React.MouseEvent) => {
    // Os cards são clicáveis: não deixa o clique abrir a ficha do lugar
    e.preventDefault();
    e.stopPropagation();
    const ok = await copyTextToClipboard(text);
    setStatus(ok ? 'copied' : 'error');
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setStatus('idle'), 1800);
  };

  const label = status === 'copied' ? 'Copiado!' : status === 'error' ? 'Não deu' : 'Copiar';

  return (
    <button
      type="button"
      onClick={handleClick}
      title={status === 'copied' ? 'Endereço copiado!' : 'Copiar endereço'}
      aria-label={status === 'copied' ? 'Endereço copiado' : 'Copiar endereço'}
      className={`inline-flex items-center justify-center gap-1 shrink-0 rounded-lg border transition active:scale-95 ${
        status === 'copied'
          ? 'bg-[#47C5B8]/15 border-[#47C5B8]/45 text-[#8AE5DB]'
          : status === 'error'
            ? 'bg-[#EC6B6B]/15 border-[#EC6B6B]/40 text-[#FFD0D0]'
            : 'hoyo-card-inner text-ink-soft hover:text-ink hover:border-gold/50'
      } ${showLabel ? 'px-2 py-1 text-[11px] font-bold' : 'p-1.5'} ${className}`}
    >
      {status === 'copied' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
      {showLabel && <span>{label}</span>}
      <span className="sr-only" aria-live="polite">
        {status === 'copied' ? 'Endereço copiado' : ''}
      </span>
    </button>
  );
}
