import type { FormikProps } from 'formik';

type FormInputProps<TValues extends Record<string, unknown> = Record<string, string>> = {
  id: string;
  name: string;
  type?: string;
  label?: string;
  placeholder?: string;
  formik: FormikProps<TValues>;
  required?: boolean;
  disabled?: boolean;
  colSpan?: string;
  bg?: string;
};

export default function FormInput<TValues extends Record<string, unknown> = Record<string, string>>({
  id,
  name,
  type = 'text',
  label,
  placeholder,
  formik,
  required = true,
  disabled = false,
  colSpan = '',
  bg = ''
}: FormInputProps<TValues>) {
  const hasError = Boolean(formik.touched?.[name as keyof TValues] && formik.errors?.[name as keyof TValues]);
  const errorText = formik.errors?.[name as keyof TValues];

  const inputClasses = `w-full px-4 py-3 border rounded-sm focus:outline-none focus:ring-1 focus:ring-[var(--app-ring)] transition ${hasError
      ? 'border-rose-500 bg-rose-50'
      : 'border-[var(--app-border)] bg-[var(--app-surface)]'
    } ${disabled ? 'opacity-60 cursor-not-allowed' : ''} ${bg}`;

  return (
    <section className={colSpan}>
      {/* Label */}
      {label && (
        <label
          className="block text-sm font-semibold text-[var(--app-text)] mb-2"
          htmlFor={id}
        >
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </label>
      )}

      {/* Input */}
      <input
        type={type}
        id={id}
        name={name}
        value={String(formik.values?.[name] ?? '')}
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        required={required}
        aria-invalid={hasError}
        aria-describedby={hasError ? `${id}-error` : undefined}
        disabled={disabled}
        className={inputClasses}
        placeholder={placeholder}
      />

      {/* Error Message */}
      {hasError && typeof errorText === 'string' && (
        <p id={`${id}-error`} role="alert" className="text-sm text-red-600 mt-1 flex items-center gap-1">
          <span>⚠️</span>
          {errorText}
        </p>
      )}
    </section>
  );
}
