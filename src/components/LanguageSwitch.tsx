import type { Language } from '../content';
import { base } from '../site';

const options = [
  { code: 'en', country: 'gb', name: 'English' },
  { code: 'vi', country: 'vn', name: 'Tiếng Việt' },
] as const;

export default function LanguageSwitch({
  value, label, onChange,
}: {
  value: Language;
  label: string;
  onChange: (language: Language) => void;
}) {
  return (
    <div className="language-switch" role="group" aria-label={label}>
      {options.map(({ code, country, name }) => (
        <button
          key={code}
          type="button"
          lang={code}
          aria-label={name}
          aria-pressed={value === code}
          onClick={() => onChange(code)}
        >
          <img src={`${base}flags/${country}.png`} alt="" width="17" height="12" />
          {code.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
