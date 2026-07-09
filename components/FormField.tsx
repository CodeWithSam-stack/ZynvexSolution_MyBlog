import { InputHTMLAttributes, TextareaHTMLAttributes, forwardRef } from "react";

interface FormFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
}

export const FormField = forwardRef<HTMLInputElement, FormFieldProps>(
  ({ label, error, id, className, ...props }, ref) => {
    return (
      <div className="mb-4">
        <label
          htmlFor={id}
          className="block text-sm font-medium text-ink dark:text-ink-light mb-1.5"
        >
          {label}
        </label>
        <input
          id={id}
          ref={ref}
          {...props}
          className={`w-full bg-white dark:bg-white/5 border rounded-xl px-3.5 py-2.5 text-sm placeholder:text-sepia/50 focus:outline-none focus:ring-2 transition-all ${
            error
              ? "border-rust-400 focus:ring-rust-300/40"
              : "border-sepia/20 focus:ring-moss-400/40 focus:border-moss-400"
          } ${className || ""}`}
        />
        {error && <p className="text-xs text-rust-500 mt-1.5">{error}</p>}
      </div>
    );
  }
);
FormField.displayName = "FormField";

interface FormTextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
  error?: string;
}

export const FormTextarea = forwardRef<HTMLTextAreaElement, FormTextareaProps>(
  ({ label, error, id, ...props }, ref) => {
    return (
      <div className="mb-4">
        <label
          htmlFor={id}
          className="block text-sm font-medium text-ink dark:text-ink-light mb-1.5"
        >
          {label}
        </label>
        <textarea
          id={id}
          ref={ref}
          {...props}
          className={`w-full bg-white dark:bg-white/5 border rounded-xl px-3.5 py-2.5 text-sm placeholder:text-sepia/50 focus:outline-none focus:ring-2 transition-all resize-none ${
            error
              ? "border-rust-400 focus:ring-rust-300/40"
              : "border-sepia/20 focus:ring-moss-400/40 focus:border-moss-400"
          }`}
        />
        {error && <p className="text-xs text-rust-500 mt-1.5">{error}</p>}
      </div>
    );
  }
);
FormTextarea.displayName = "FormTextarea";