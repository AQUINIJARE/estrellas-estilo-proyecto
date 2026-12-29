import { useState } from 'react';
import StatusMessages from '../components/StatusMessages';

function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState({ loading: false, success: '', error: '' });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.includes('@') || !formData.message.trim()) {
      setStatus({ loading: false, success: '', error: 'Completá todos los campos con datos válidos.' });
      return;
    }

    setStatus({ loading: true, success: '', error: '' });
    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: '48c0a642-6e8b-43f3-bcc4-b3535b8a8b02',
          name: formData.name,
          email: formData.email,
          message: formData.message,
        }),
      });

      const result = await response.json();
      if (!response.ok || !result.success) {
        throw new Error(result.message || 'Error al enviar el mensaje.');
      }

      setStatus({ loading: false, success: '¡Mensaje enviado con éxito!', error: '' });
      setFormData({ name: '', email: '', message: '' });
    } catch (err) {
      setStatus({ loading: false, success: '', error: err.message });
    }
  };

  return (
    <section id="form">
      <h2>Contacto</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="name">Nombre:</label>
          <input type="text" id="name" name="name" value={formData.name} onChange={handleChange} required />
        </div>
        <div>
          <label htmlFor="email">Correo Electrónico:</label>
          <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} required />
        </div>
        <div>
          <label htmlFor="message">Mensaje:</label>
          <textarea id="message" name="message" rows="4" value={formData.message} onChange={handleChange} required />
        </div>
        <StatusMessages type="error" message={status.error} />
        <StatusMessages type="success" message={status.success} />
        <div className="botones-form">
          <button type="submit" disabled={status.loading}>
            {status.loading ? 'Enviando...' : 'Enviar'}
          </button>
        </div>
      </form>
    </section>
  );
}

export default Contact;