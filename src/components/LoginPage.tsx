import { FormEvent, useState } from 'react';

interface Props {
  onEnter: (name: string) => void;
}

export default function LoginPage({ onEnter }: Props) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  const submit = (event: FormEvent) => {
    event.preventDefault();
    onEnter(name.trim() || 'Guest');
  };

  return (
    <main className="login">
      <section className="login__card" aria-labelledby="login-title">
        <div className="login__brand" aria-label="FlashCart">
          <span className="login__mark">F</span>
          <strong>FlashCart</strong>
        </div>
        <div className="login__copy">
          <p className="login__eyebrow">Your next great look starts here</p>
          <h1 id="login-title">Welcome to FlashCart</h1>
          <p>Browse curated picks and build the perfect plan for every occasion.</p>
        </div>
        <form className="login__form" onSubmit={submit}>
          <label>
            Name
            <input
              type="text"
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="Enter your name"
            />
          </label>
          <label>
            Email
            <input
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="you@example.com"
            />
          </label>
          <button className="btn btn--primary login__submit" type="submit">
            Continue
          </button>
          <button className="btn login__guest" type="button" onClick={() => onEnter('Guest')}>
            Continue as guest
          </button>
        </form>
        <p className="login__note">Demo login - no password or account authentication required.</p>
      </section>
    </main>
  );
}
