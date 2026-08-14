import { Input } from "@/shared/ui/components/Input";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";

interface LoginForm {
	email: string;
	password: string;
}

export const LoginPage = () => {
	const navigate = useNavigate();

	const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<LoginForm>({
		defaultValues: {
			email: "",
			password: "",
		}
	});

	return (
		<main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#07110D] px-4">
			<div aria-hidden="true" className="pointer-events-none absolute -left-32 -top-32 h-96 w-96 rounded-full bg-emerald-500/15 blur-[140px]"/>
			<div aria-hidden="true" className="pointer-events-none absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-emerald-700/10 blur-[140px]"/>

			<section className="relative w-full max-w-md">
				<div className="rounded-3xl border border-white/10 bg-white/[0.045] p-8 shadow-2xl shadow-black/30 backdrop-blur-2xl sm:p-10">
					<div className="mb-10 text-center">
						<div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-2xl border border-emerald-400/20 bg-emerald-400/10">
							<span className="text-xl font-semibold text-emerald-400">X</span>
						</div>

						<h1 className="text-2xl font-semibold tracking-tight text-emerald-50">Welcome back</h1>
						<p className="mt-2 text-sm text-emerald-100/50">Sign in to continue to XPND</p>
					</div>

					<form onSubmit={handleSubmit(() => {})} className="space-y-5">
						<Input 
							id="email" 
							type="email" 
							label="Email" 
							placeholder="you@example.com" 
							autoComplete="email" 
							{
								...register("email", {
									required: "Email is required",
									pattern: {
										value: /^\S+@\S+$/i,
										message: "Enter a valid email",
									}
								})
							}
							error={errors.email?.message}
						 />

						<Input 
							id="password"
							type="password"
							label="Password"
							placeholder="••••••••"
							autoComplete="current-password"
							{
								...register("password", {
									required: "Password is required",
								})
							}
							error={errors.password?.message}
						/>

						<button type="submit" disabled={isSubmitting} className="w-full cursor-pointer rounded-xl px-4 py-3 bg-brand-500 text-brand-950 text-sm font-semibold shadow-lg shadow-brand-950/20 transition-colors duration-200 hover:bg-brand-400 active:bg-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-400/40 disabled:cursor-not-allowed disabled:opacity-50">
							{ isSubmitting ? "Signing in..." : "Sign in" }
						</button>
					</form>

					<p className="mt-8 text-center text-sm text-white/40">
						Don't have an account?{" "}
						<Link to="/register" className="font-medium text-emerald-400 transition hover:text-emerald-300">Create one</Link>
					</p>
				</div>
				<p className="mt-6 text-center text-xs text-white/20">Your finances, organized.</p>
			</section>
		</main>
	)
}
