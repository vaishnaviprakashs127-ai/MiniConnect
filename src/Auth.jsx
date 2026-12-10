import { useState } from 'react'

function Auth({ onLogin, demoUser }) {
  const [username, setUsername] = useState('')

  function handleSubmit(event) {
    event.preventDefault()

    const name = username.trim()
    if (!name) return

    onLogin({
      id: name.toLowerCase().replace(/\s+/g, ''),
      name,
      username: name
    })
  }

  return (
    <form onSubmit={handleSubmit} className="auth-form">
      <label>Enter your name</label>
      <input
        value={username}
        onChange={(event) => setUsername(event.target.value)}
        placeholder="Your name"
        required
      />
      <button type="submit">Login</button>

      <button
        type="button"
        onClick={() => onLogin(demoUser)}
      >
        Use Demo Account
      </button>
    </form>
  )
}

export default Auth