import { InputHTMLAttributes, TextareaHTMLAttributes, SelectHTMLAttributes, forwardRef } from "react";
import clsx from "clsx";

interface FieldWrapperProps {
  label?: string;
  error?: string;
  required?: boolean;
  children: React.ReactNode;
}

export function FieldWrapper({ label, error, required, children }: FieldWrapperProps) {
  return (
    <div className="w-full">
      {label && (
        <label className="mb-1.5 block text-sm font-medium text-slate-700">
          {label} {required && <span className="text-red-500">*</span>}
        </label>
      )}
      {children}
      {error && <p className="mt-1 text-xs text-red-600">{error}</p>}
    </div>
  );
}

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(({ label, error, required, className, ...props }, ref) => (
  <FieldWrapper label={label} error={error} required={required}>
    <input
      ref={ref}
      className={clsx(
        "w-full rounded-xl border bg-white px-4 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 transition-colors",
        error ? "border-red-400" : "border-slate-300 focus:border-primary",
        className
      )}
      {...props}
    />
  </FieldWrapper>
));
Input.displayName = "Input";

interface TextAreaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
}

export const TextArea = forwardRef<HTMLTextAreaElement, TextAreaProps>(
  ({ label, error, required, className, ...props }, ref) => (
    <FieldWrapper label={label} error={error} required={required}>
      <textarea
        ref={ref}
        className={clsx(
          "w-full rounded-xl border bg-white px-4 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 transition-colors",
          error ? "border-red-400" : "border-slate-300 focus:border-primary",
          className
        )}
        {...props}
      />
    </FieldWrapper>
  )
);
TextArea.displayName = "TextArea";

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
  options: { value: string; label: string }[];
  placeholder?: string;
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  ({ label, error, required, options, placeholder, className, ...props }, ref) => (
    <FieldWrapper label={label} error={error} required={required}>
      <select
        ref={ref}
        className={clsx(
          "w-full rounded-xl border bg-white px-4 py-2.5 text-sm text-slate-800 transition-colors",
          error ? "border-red-400" : "border-slate-300 focus:border-primary",
          className
        )}
        {...props}
      >
        {placeholder && <option value="">{placeholder}</option>}
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </FieldWrapper>
  )
);
Select.displayName = "Select";
