import { Link } from "react-router-dom";
import { useState, } from "react"

function Home() {
  const [correo, setCorreo] = useState("");
  const [contrasenia, setContrasenia] = useState("");
  const [showPwd, setShowPwd] = useState(false);
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMsg("");
    setLoading(true);
    try {
      // TODO: Cambia este endpoint por tu autenticación real
      // Ejemplo de request (ajústalo a tu API):
      const res = await fetch("http://localhost:8000/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ correo, contrasenia }),
      });

      if (!res.ok) {
        const errText = await res.text().catch(() => "");
        throw new Error(`HTTP ${res.status} ${errText}`);
      }

      // const data = await res.json();
      setMsg("Inicio de sesión correcto ✅");
      // Redirige o guarda token según tu flujo:
      // localStorage.setItem("token", data.token)
      // navigate("/dashboard")
    } catch (err) {
      setMsg("Correo o contraseña inválidos");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen grid md:grid-cols-2 bg-white text-neutral-900">
      {/* LADO IZQUIERDO (marca) */}
      <div className="hidden md:flex items-center justify-center bg-[color:#c5a485]">
        <div className="text-center">
          {/* Logo cuadrado */}
          <div className="mx-auto mb-8 size-56 rounded-sm bg-[color:#9a4f1b] grid place-items-center shadow">
            {/* Coloca tu SVG/imagen aquí; dejo una “V” simple */}
            <span className="text-white text-8xl font-bold select-none">V</span>
          </div>
          <h1 className="text-5xl font-extrabold tracking-wide text-[color:#9a4f1b]">
            VERNE SIP
          </h1>
        </div>
      </div>

      {/* LADO DERECHO (formulario) */}
      <div className="flex items-center justify-center p-6">
        <div className="w-full max-w-md">
          <h2 className="text-4xl md:text-5xl font-extrabold drop-shadow-sm mb-8 text-center">
            Iniciar Sesión
          </h2>

          <div className="rounded-[28px] border border-black/10 shadow-[0_6px_0_#c1a387] p-6 md:p-8">
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Correo */}
              <div>
                <label className="block text-lg font-semibold mb-2">Usuario</label>
                <div className="flex items-center gap-3 rounded-full border border-black/15 bg-white px-4 py-2.5">
                  {/* Icono usuario */}
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="size-5 opacity-60"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M12 12a5 5 0 1 0-5-5 5 5 0 0 0 5 5Zm0 2c-4.33 0-8 2.17-8 4.84V21h16v-2.16C20 16.17 16.33 14 12 14Z" />
                  </svg>
                  <input
                    type="text"
                    placeholder="Usuario"
                    className="w-full bg-transparent outline-none placeholder:text-neutral-400"
                    value={correo}
                    onChange={(e) => setCorreo(e.target.value)}
                    required
                  />
                </div>
              </div>

              {/* Contraseña */}
              <div>
                <label className="block text-lg font-semibold mb-2">Contraseña</label>
                <div className="flex items-center gap-3 rounded-full border border-black/15 bg-white px-4 py-2.5">
                  {/* Icono lupa/clave */}
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="size-5 opacity-60"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M12 1a5 5 0 0 0-5 5v2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V10a2 2 0 0 0-2-2h-2V6a5 5 0 0 0-5-5Zm3 7H9V6a3 3 0 0 1 6 0Z" />
                  </svg>
                  <input
                    type={showPwd ? "text" : "password"}
                    placeholder="Contraseña"
                    className="w-full bg-transparent outline-none placeholder:text-neutral-400"
                    value={contrasenia}
                    onChange={(e) => setContrasenia(e.target.value)}
                    required
                    minLength={4}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPwd((s) => !s)}
                    className="text-sm px-2 py-1 rounded-full hover:bg-black/5"
                    aria-label={showPwd ? "Ocultar contraseña" : "Mostrar contraseña"}
                  >
                    {showPwd ? "Ocultar" : "Ver"}
                  </button>
                </div>
              </div>

              {/* Botón */}
              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-full bg-[color:#9f7f5f] text-white py-3 text-lg font-semibold shadow-[0_6px_0_#b99f82] hover:translate-y-[1px] hover:shadow-[0_5px_0_#b99f82] active:translate-y-[2px] active:shadow-[0_4px_0_#b99f82] transition"
              >
                {loading ? "Ingresando…" : "ACEPTAR"}
              </button>

              {/* Mensaje */}
              {msg && (
                <p className="text-center text-sm mt-1">
                  {msg}
                </p>
              )}

              {/* Enlace registro */}
              <p className="text-center text-sm text-neutral-600 mt-2">
                <span className="inline-flex items-center gap-1">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="size-4 opacity-70"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M12 2a6 6 0 0 0-6 6v3H4a2 2 0 0 0-2 2v7h20v-7a2 2 0 0 0-2-2h-2V8a6 6 0 0 0-6-6Z" />
                  </svg>
                  ¿No tienes cuenta?
                </span>{" "}
                <a href="/usuario-registrar" className="font-semibold text-[color:#3d6fb6] hover:underline">
                  Regístrate ahora
                </a>
              </p>
            </form>
          </div>
        </div>
      </div>
    </div>
  );

}

export default Home;