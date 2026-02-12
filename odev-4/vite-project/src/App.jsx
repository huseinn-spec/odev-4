import React, { useState } from 'react';

const App = () => {
  const [email, setEmail] = useState('');
  const [pass, setPass] = useState('');
  const [hata, setHata] = useState('');
  const [basarili, setBasarili] = useState(false);

  const girisDene = () => {
    if (!email || !pass) {
      setHata("Lütfen boşlukları doldurun!");
    } else if (email === "ornek@xyz.com" && pass === "12345") {
      setBasarili(true);
    } else {
      setHata("Bilgiler hatalı!");
    }
  };

  if (basarili) return (
    <div style={ortala}>
      <div style={{border: '1px solid green', padding: '20px'}}>Giriş Başarılı</div>
    </div>
  );

  return (
    <div style={ortala}>
      <div style={{ border: '1px solid #ccc', padding: '20px', borderRadius: '5px' }}>
        <h3>Üye Giriş Formu</h3>
        <div>E-Posta: <input value={email} onChange={e => setEmail(e.target.value)} /></div>
        <div style={{margin: '10px 0'}}>Parola: <input type="password" value={pass} onChange={e => setPass(e.target.value)} /></div>
        
        <button onClick={() => {setEmail(''); setPass(''); setHata('');}}>Temizle</button>
        <button onClick={girisDene} style={{marginLeft: '10px'}}>Giriş Yap</button>

        {hata && <div style={{color: 'red', marginTop: '10px'}}>{hata}</div>}
      </div>
    </div>
  );
};

// Tam ortalamayı sağlayan kısım burası
const ortala = {
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  height: '100vh', // Sayfanın tüm yüksekliğini kullanır
  width: '100vw'   // Sayfanın tüm genişliğini kullanır
};

export default App;