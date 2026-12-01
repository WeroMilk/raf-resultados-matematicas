"use client";



import { useState, useEffect } from "react";

import { useSearchParams } from "next/navigation";

import LogoSonoraSec from "@/app/components/LogoSonoraSec";



const ERROR_MESSAGES: Record<string, string> = {

  empty: "Campo requerido",

  invalid: "Contraseña incorrecta",

  server: "Error al iniciar sesión. Intenta de nuevo.",

  auth_secret_required:

    "La app no está configurada en el servidor. El administrador debe añadir AUTH_SECRET en Vercel (Variables de entorno).",

};



export default function LoginPage() {

  const [loading, setLoading] = useState(false);

  const searchParams = useSearchParams();

  const errorCode = searchParams.get("error");

  const errorMsg = searchParams.get("msg");

  const [error, setError] = useState("");



  useEffect(() => {

    if (errorCode) {

      const decoded = errorMsg ? decodeURIComponent(errorMsg) : "";

      setError((ERROR_MESSAGES[decoded] ?? ERROR_MESSAGES[errorCode] ?? decoded) || "Error");

    }

  }, [errorCode, errorMsg]);



  return (

    <div

      className="login-shell flex min-h-0 w-full max-w-full flex-1 flex-col"

      style={{

        paddingLeft: "max(1.5rem, env(safe-area-inset-left))",

        paddingRight: "max(1.5rem, env(safe-area-inset-right))",

        paddingTop: "max(2.5rem, env(safe-area-inset-top))",

      }}

    >

      <div className="login-body mx-auto flex w-full max-w-sm flex-1 flex-col items-center gap-8 overflow-y-auto text-center">

        <div className="flex w-full items-center justify-center pt-2">

          <LogoSonoraSec maxWidth={300} className="sm:hidden" priority prominent />

          <LogoSonoraSec maxWidth={360} className="hidden sm:block" priority prominent />

        </div>

        <div className="mt-12 flex flex-col gap-2">

          <h1 className="text-xl font-bold tracking-tight text-foreground">RAF Matemáticas</h1>

          <p className="text-sm text-foreground/70">Ingresa la contraseña de tu C.T.</p>

        </div>

        <form

          action="/api/login"

          method="POST"

          className="w-full flex flex-col gap-5"

          onSubmit={async (e) => {

            e.preventDefault();

            const form = e.currentTarget;

            const input = form.querySelector<HTMLInputElement>('input[name="password"]');

            const password = input

              ? input.value.trim().replace(/\s+/g, "").replace(/[\u200B-\u200D\uFEFF\u00A0]/g, "")

              : "";

            if (!password) {

              setError(ERROR_MESSAGES.empty);

              return;

            }

            setLoading(true);

            setError("");

            try {

              const res = await fetch("/api/login", {

                method: "POST",

                headers: { "Content-Type": "application/json", Accept: "application/json" },

                body: JSON.stringify({ password }),

                credentials: "include",

              });

              const data = (await res.json()) as { ok?: boolean; redirect?: string; error?: string; msg?: string };

              if (data.ok && data.redirect) {

                window.location.href = data.redirect;

                return;

              }

              const err = data.msg ?? data.error ?? "invalid";

              setError(ERROR_MESSAGES[err] ?? ERROR_MESSAGES[err as keyof typeof ERROR_MESSAGES] ?? String(err));

            } catch {

              setError(ERROR_MESSAGES.server);

            } finally {

              setLoading(false);

            }

          }}

        >

          <label className="sr-only" htmlFor="password">

            Contraseña

          </label>

          <input

            id="password"

            name="password"

            type="text"
              inputMode="text"
              autoComplete="off"

            placeholder="Contraseña"

            
            required

            disabled={loading}

            enterKeyHint="go"
              autoCapitalize="none"
              autoCorrect="off"
              spellCheck={false}
              onTouchStart={(e) => e.currentTarget.focus()}
              className="login-password w-full rounded-xl border border-border bg-card px-4 py-3.5 text-foreground placeholder:text-foreground/50 focus:outline-none focus:ring-2 focus:ring-[var(--guinda)] focus:border-[var(--guinda)] disabled:opacity-60"

          />

          {error && <p className="text-center text-sm text-red-600">{error}</p>}

          <button

            type="submit"

            disabled={loading}

            className="btn-guinda w-full rounded-xl py-3.5 font-medium disabled:opacity-60"

          >

            {loading ? "Entrando…" : "Entrar"}

          </button>

        </form>

      </div>



      <footer className="login-footer login-credits shrink-0 px-6 text-center text-xs text-[#757575]">

        <p>Base de Datos creada por:</p>

        <p>Mtra. Martha Camargo y Luis Silvas.</p>

      </footer>

    </div>

  );

}
