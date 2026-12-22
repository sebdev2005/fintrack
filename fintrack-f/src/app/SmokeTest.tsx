// src/app/SmokeTest.tsx
// Componente TEMPORAL para comprobar la conexión de punta a punta. Se borra después.
import { useState, type FormEvent } from 'react';
import { supabase } from '../lib/supabase';
import { apiFetch, ApiError } from '../lib/apiClient';

export default function SmokeTest() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [path, setPath] = useState('/api/accounts');
  const [output, setOutput] = useState('');

  async function handleLogin(e: FormEvent) {
    e.preventDefault();

    // signInWithPassword no lanza excepción si las credenciales fallan:
    // devuelve el problema en "error"
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });

    if (error) {
      setOutput(`Error de Supabase: ${error.message}`);
      return;
    }
    // No se imprime el token, solo el id del usuario
    setOutput(`Sesión iniciada. Usuario: ${data.user?.id}`);
  }

  async function handleLogout() {
    const { error } = await supabase.auth.signOut();
    setOutput(error ? `Error al salir: ${error.message}` : 'Sesión cerrada');
  }

  async function handleRequest() {
    try {
      const result = await apiFetch<unknown>(path);
      setOutput(JSON.stringify(result, null, 2));
    } catch (e) {
      if (e instanceof ApiError) {
        // El backend sí respondió, pero con un error
        setOutput(`ApiError ${e.status}: ${e.message}`);
      } else {
        // La petición ni siquiera llegó (backend apagado, red, CORS)
        setOutput(`Error que NO viene del backend: ${String(e)}`);
      }
    }
  }

  return (
    <div style={{ maxWidth: 520, margin: '2rem auto', fontFamily: 'sans-serif' }}>
      <h2>Prueba de conexión (temporal)</h2>

      <form onSubmit={handleLogin} style={{ display: 'grid', gap: 8 }}>
        <input
          type="email"
          placeholder="correo"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          type="password"
          placeholder="contraseña"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <div style={{ display: 'flex', gap: 8 }}>
          <button type="submit">Entrar</button>
          <button type="button" onClick={handleLogout}>Salir</button>
        </div>
      </form>

      <hr style={{ margin: '1.5rem 0' }} />

      <div style={{ display: 'grid', gap: 8 }}>
        <input value={path} onChange={(e) => setPath(e.target.value)} />
        <button type="button" onClick={handleRequest}>Llamar a la API</button>
      </div>

      <pre style={{ marginTop: '1.5rem', whiteSpace: 'pre-wrap', wordBreak: 'break-word' }}>
        {output}
      </pre>
    </div>
  );
}