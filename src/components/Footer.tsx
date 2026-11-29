import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer style={{ padding: '1rem', textAlign: 'center', color: '#aaa' }}>
      <a href="/" style={{ margin: '0 0.5rem', color: '#fff' }}>Home</a>
      <a href="/#about" style={{ margin: '0 0.5rem', color: '#fff' }}>About</a>
      <a href="/#contact" style={{ margin: '0 0.5rem', color: '#fff' }}>Contact</a>
      <a href="/privacy-policy.html" style={{ margin: '0 0.5rem', color: '#fff' }}>Privacy Policy</a>
    </footer>
  );
};

export default Footer;
