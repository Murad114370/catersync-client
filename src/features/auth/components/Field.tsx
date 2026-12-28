"use client";

import { Eye, EyeOff } from "lucide-react";
import { useId, useState, type InputHTMLAttributes } from "react";

type Props = InputHTMLAttributes<HTMLInputElement> & {
    label: string;
    error?: string;
};

export function Field({
    label,
    error,
    type = "text",
    className = "",
    ...props
}: Props) {
    const [show, setShow] = useState(false);
    const autoId = useId();
    const inputId = props.id ?? autoId;
    const isPassword = type === "password";

    return (
        <div className="min-w-0">
            <label
                htmlFor={inputId}
                className="mb-1.5 block text-xs font-semibold tracking-wide text-primary"
            >
                {label}
            </label>
            <div className="relative">
                <input
                    id={inputId}
                    type={isPassword && show ? "text" : type}
                    aria-invalid={!!error}
                    aria-describedby={error ? `${inputId}-error` : undefined}
                    className={`h-11 w-full rounded-xl border bg-background px-3.5 text-sm text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-ring/40 ${error
                            ? "border-destructive focus:border-destructive focus:ring-destructive/20"
                            : "border-input"
                        } ${isPassword ? "pr-11" : ""} ${className}`}
                    {...props}
                />
                {isPassword && (
                    <button
                        type="button"
                        onClick={() => setShow((prev) => !prev)}
                        aria-label={show ? "Hide password" : "Show password"}
                        className="absolute inset-y-0 right-0 flex items-center bg-transparent px-3 text-muted-foreground hover:bg-transparent hover:text-primary"
                    >
                        {show ? <EyeOff size={17} /> : <Eye size={17} />}
                    </button>
                )}
            </div>
            {error && (
                <p
                    id={`${inputId}-error`}
                    className="mt-1 text-xs font-medium text-destructive"
                >
                    {error}
                </p>
            )}
        </div>
    );
}