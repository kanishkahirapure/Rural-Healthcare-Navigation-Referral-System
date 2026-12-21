import { useLanguage } from "../context/useLanguage";
import "./LanguageSwitcher.css";

export default function LanguageSwitcher({ className = "" }) {
  const { language, setLanguage, t } = useLanguage();

  return (
    <label className={`language-switcher ${className}`.trim()}>
      <span>{t("Choose language")}</span>
      <select
        aria-label={t("Choose language")}
        value={language}
        onChange={(event) => setLanguage(event.target.value)}
      >
        <option value="en">English</option>
        <option value="hi">हिंदी</option>
      </select>
    </label>
  );
}
