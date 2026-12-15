import SpectraLogo from "./SpectraLogo";
import "./Spectra.css";

type Props = {
  label?: string;
  prompt?: string;
  variant?: "pill" | "link";
  className?: string;
};

export default function SpectraButton({
  label = "Ask Spectra",
  prompt,
  variant = "pill",
  className = "",
}: Props) {
  return (
    <button
      type="button"
      className={`spectra-btn spectra-btn-${variant} ${className}`}
      onClick={() =>
        window.dispatchEvent(new CustomEvent("spectra:open", { detail: { prompt } }))
      }
    >
      <SpectraLogo size={variant === "pill" ? 22 : 18} />
      <span>{label}</span>
    </button>
  );
}
