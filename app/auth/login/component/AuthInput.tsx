import React, { forwardRef } from "react";

type Props = {
  label: string;
  type?: "text" | "email" | "password";
  placeholder?: string;
  icon?: React.ReactNode;
  rightSlot?: React.ReactNode;
  name?: string;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onBlur?: (e: React.FocusEvent<HTMLInputElement>) => void;
  error?: string;
  disabled?: boolean;
};

const AuthInput = forwardRef<HTMLInputElement, Props>(function AuthInput(
  {
    label,
    type = "text",
    placeholder,
    icon,
    rightSlot,
    name,
    value,
    onChange,
    onBlur,
    error,
    disabled,
  },
  ref
) {
  return (
    <div>
      <label className="block text-[13px] font-semibold text-slate-500 mb-2">
        {label}
      </label>

      <div className="relative">
        {icon ? (
          <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
            {icon}
          </div>
        ) : null}

        <input
          ref={ref}
          name={name}
          type={type}
          placeholder={placeholder}
          {...(value !== undefined ? { value } : { defaultValue: "" })}
          onChange={onChange}
          onBlur={onBlur}
          disabled={disabled}
          autoComplete={type === "email" ? "email" : type === "password" ? "current-password" : undefined}
          className={[
            "w-full h-12 rounded-xl bg-white outline-none",
            "border focus:ring-4",
            error
              ? "border-red-300 focus:border-red-500 focus:ring-red-100"
              : "border-slate-200 focus:border-[#135BEC] focus:ring-blue-100",
            icon ? "pl-11 pr-12" : "pl-4 pr-12",
            "text-slate-700 placeholder:text-slate-400",
          ].join(" ")}
        />

        {rightSlot ? (
          <div className="absolute right-3 top-1/2 -translate-y-1/2">
            {rightSlot}
          </div>
        ) : null}
      </div>
      {error ? (
        <p className="mt-1.5 text-[12px] font-medium text-red-500">{error}</p>
      ) : null}
    </div>
  );
});

export default AuthInput;
