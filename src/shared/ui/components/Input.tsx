import { Eye, EyeOff } from "lucide-react";
import { useState, type InputHTMLAttributes } from "react";

interface InputProps
    extends InputHTMLAttributes<HTMLInputElement> {
    label?: string;
    error?: string;
}

export const Input = ({ label, error, id, className, type, ...props }: InputProps) => {
    const [showPassword, setShowPassword] = useState(false);
    const isPassword = type === "password";

    const inputType = isPassword && showPassword
		? "text"
		: type;

    return (
        <div className="space-y-2">
            { label && ( <label htmlFor={id} className="block text-sm font-medium text-text-secondary">{ label }</label> ) }

            <div className="relative">
                <input
                    id={id}
                    type={inputType}
                    className={[
                        "w-full rounded-xl border bg-surface px-4 py-3",
                        "text-sm text-text-primary",
                        "outline-none transition",
                        "placeholder:text-text-muted",
                        "border-border",
                        "focus:border-brand-400/50",
                        "focus:ring-2 focus:ring-brand-400/10",
                        isPassword && "pr-11",
                        error &&
                            "border-danger focus:border-danger",
                        className,
                    ]
                        .filter(Boolean)
                        .join(" ")}
                    {...props}
                />

                {
					isPassword 
						&& (
							<button
								type="button"
								aria-label={ showPassword ? "Hide password" : "Show password" }
								onClick={() => setShowPassword((visible) => !visible,)}
								className="absolute right-3 top-1/2 flex h-8 w-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-lg text-text-muted transition-colors hover:bg-surface-elevated hover:text-text-primary focus:outline-none focus:ring-2 focus:ring-brand-400/20">
								{ showPassword ? ( <EyeOff className="h-4 w-4" /> ) : ( <Eye className="h-4 w-4" /> ) }
							</button>
						)
				}
            </div>

            { error && ( <p className="text-sm text-danger">{ error }</p> ) }
        </div>
    );
};