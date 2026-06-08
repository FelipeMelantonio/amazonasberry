import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Lock, Mail, UserCircle } from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/login")({
  head: () => ({
    meta: [
      { title: "Login — Amazonas Berry" },
      { name: "description", content: "Acesse ou crie sua conta na Amazonas Berry." },
    ],
  }),
  component: Login,
});

function Login() {
  const [mode, setMode] = useState<"login" | "register">("login");
  const isLogin = mode === "login";

  return (
    <div className="container mx-auto grid min-h-[calc(100vh-4rem)] items-center gap-10 px-4 py-16 md:px-8 lg:grid-cols-[1fr_420px]">
      <div className="max-w-2xl">
        <span className="inline-flex items-center gap-2 rounded-md border border-leaf/25 bg-leaf/10 px-3 py-1 text-xs font-bold uppercase text-leaf">
          <UserCircle className="h-3.5 w-3.5" />
          Área do cliente
        </span>
        <h1 className="mt-5 font-display text-4xl font-bold leading-tight md:text-6xl">
          Entre para acompanhar seus pedidos.
        </h1>
        <p className="mt-4 max-w-xl text-muted-foreground">
          No protótipo, esta área mostra como o cliente poderá acessar a conta, criar cadastro e
          seguir para o pedido com seus dados salvos.
        </p>
        <Link
          to="/"
          hash="produtos"
          className="mt-8 inline-flex items-center gap-2 rounded-md border border-border px-6 py-3 font-semibold transition hover:border-leaf hover:text-leaf"
        >
          Ver produtos <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      <div className="rounded-lg border border-border bg-surface p-6 shadow-[var(--shadow-card)]">
        <div className="grid grid-cols-2 rounded-lg bg-background p-1">
          <button
            type="button"
            onClick={() => setMode("login")}
            className={`rounded-md px-4 py-2 text-sm font-bold transition ${
              isLogin
                ? "bg-leaf text-leaf-foreground"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            Login
          </button>
          <button
            type="button"
            onClick={() => setMode("register")}
            className={`rounded-md px-4 py-2 text-sm font-bold transition ${
              !isLogin
                ? "bg-leaf text-leaf-foreground"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            Registrar
          </button>
        </div>

        <form className="mt-6 space-y-4">
          {!isLogin ? (
            <Field
              icon={<UserCircle className="h-4 w-4" />}
              label="Nome"
              placeholder="João da Silva"
            />
          ) : null}
          <Field
            icon={<Mail className="h-4 w-4" />}
            label="E-mail"
            type="email"
            placeholder="voce@email.com"
          />
          <Field
            icon={<Lock className="h-4 w-4" />}
            label="Senha"
            type="password"
            placeholder="••••••••"
          />

          <button
            type="button"
            className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-leaf px-6 py-4 font-bold text-leaf-foreground transition hover:bg-leaf/90"
          >
            {isLogin ? "Entrar" : "Criar conta"} <ArrowRight className="h-4 w-4" />
          </button>
        </form>

        <p className="mt-5 text-center text-sm text-muted-foreground">
          {isLogin ? "Ainda não tem conta?" : "Já tem cadastro?"}{" "}
          <button
            type="button"
            onClick={() => setMode(isLogin ? "register" : "login")}
            className="font-bold text-leaf hover:text-leaf/80"
          >
            {isLogin ? "Registrar" : "Fazer login"}
          </button>
        </p>
      </div>
    </div>
  );
}

function Field({
  icon,
  label,
  ...rest
}: {
  icon: React.ReactNode;
  label: string;
} & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className="block">
      <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
        {label}
      </span>
      <span className="mt-1.5 flex items-center gap-3 rounded-lg border border-border bg-background px-4 py-3 transition focus-within:border-leaf focus-within:ring-2 focus-within:ring-leaf/20">
        <span className="text-leaf">{icon}</span>
        <input
          {...rest}
          className="w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground/70"
        />
      </span>
    </label>
  );
}
