type Props = {
  value: string;
  onChange: (value: string) => void;
  type?: string;
  placeholder?: string;
  error?: string;
  onSubmit?: () => void;
  isDisabled?: boolean;
};

export default function TextInput({
  value,
  onChange,
  type = "text",
  placeholder,
  error,
  onSubmit,
  isDisabled = false,
}: Props) {
  return (
    <div className="form-field">
      <label>
        <input
          type={type}
          value={value}
          placeholder={placeholder}
          onChange={(e) => onChange(e.target.value)}
        />
        {onSubmit && (
          <button
            type="button"
            onClick={onSubmit}
            disabled={isDisabled}
            className="input-submit-btn"
          >
            ↑
          </button>
        )}
      </label>

      {error && <span className="error">{error}</span>}
    </div>
  );
}
