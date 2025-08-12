import { useEffect, useState } from 'react';

export default function Home() {
  const [msg, setMsg] = useState('loading...');
  useEffect(() => {
    fetch('http://localhost:5000/api/hello')
      .then(r => r.json())
      .then(d => setMsg(d.message))
      .catch(() => setMsg('failed'));
  }, []);
  return (
    <div style={{padding:20}}>
      <h1>Interactive Video Platform (MVP)</h1>
      <p>Backend says: {msg}</p>
    </div>
  );
}