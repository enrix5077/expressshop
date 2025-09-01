'use client'

import { useState } from 'react'

export default function TestPage() {
  const [messages, setMessages] = useState([
    { id: 1, text: '🤖 GPT-5-mini Test Chat listo. Envía un mensaje para probar.', sender: 'system' }
  ])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)

  const testGPT5Mini = async () => {
    if (!input.trim()) return

    const userMessage = { id: Date.now(), text: input, sender: 'user' }
    setMessages(prev => [...prev, userMessage])
    const currentInput = input
    setInput('')
    setLoading(true)

    try {
      const response = await fetch('/api/test-gpt5-direct', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: currentInput })
      })

      if (!response.ok) {
        const errorText = await response.text()
        throw new Error(`${response.status}: ${errorText}`)
      }

      const data = await response.json()
      
      setMessages(prev => [...prev, {
        id: Date.now() + 1,
        text: data.response || data.output_text || 'Sin respuesta',
        sender: 'bot'
      }])

    } catch (error) {
      setMessages(prev => [...prev, {
        id: Date.now() + 1,
        text: `❌ Error: ${error.message}`,
        sender: 'error'
      }])
    }

    setLoading(false)
  }

  return (
    <div style={{ 
      padding: '20px', 
      fontFamily: 'Arial, sans-serif', 
      maxWidth: '700px', 
      margin: '0 auto',
      backgroundColor: '#f0f2f5',
      minHeight: '100vh'
    }}>
      <h1 style={{ color: '#333', textAlign: 'center' }}>🧪 GPT-5-mini Test</h1>
      
      {/* Chat Area */}
      <div style={{
        height: '400px',
        backgroundColor: 'white',
        border: '1px solid #ddd',
        borderRadius: '8px',
        padding: '15px',
        overflow: 'auto',
        marginBottom: '15px',
        boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
      }}>
        {messages.map((msg) => (
          <div key={msg.id} style={{
            marginBottom: '15px',
            textAlign: msg.sender === 'user' ? 'right' : 'left'
          }}>
            <div style={{
              display: 'inline-block',
              padding: '8px 12px',
              borderRadius: '18px',
              maxWidth: '70%',
              backgroundColor: 
                msg.sender === 'user' ? '#007bff' :
                msg.sender === 'error' ? '#dc3545' :
                msg.sender === 'system' ? '#6c757d' : '#f1f1f1',
              color: 
                msg.sender === 'user' || msg.sender === 'error' || msg.sender === 'system' 
                ? 'white' : '#333',
              fontSize: '14px',
              lineHeight: '1.4'
            }}>
              {msg.text}
            </div>
          </div>
        ))}
        
        {loading && (
          <div style={{ textAlign: 'left', marginBottom: '15px' }}>
            <div style={{
              display: 'inline-block',
              padding: '8px 12px',
              borderRadius: '18px',
              backgroundColor: '#f1f1f1',
              color: '#666'
            }}>
              🤖 GPT-5-mini procesando...
            </div>
          </div>
        )}
      </div>

      {/* Input Area */}
      <div style={{ display: 'flex', gap: '10px' }}>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && !loading && testGPT5Mini()}
          placeholder="Escribe tu mensaje aquí..."
          style={{
            flex: 1,
            padding: '12px',
            border: '1px solid #ddd',
            borderRadius: '20px',
            fontSize: '14px',
            outline: 'none'
          }}
          disabled={loading}
        />
        <button
          onClick={testGPT5Mini}
          disabled={loading || !input.trim()}
          style={{
            padding: '12px 20px',
            backgroundColor: loading ? '#ccc' : '#007bff',
            color: 'white',
            border: 'none',
            borderRadius: '20px',
            cursor: loading ? 'not-allowed' : 'pointer',
            fontSize: '14px'
          }}
        >
          {loading ? '...' : 'Enviar'}
        </button>
      </div>

      <div style={{ 
        marginTop: '20px', 
        padding: '15px', 
        backgroundColor: '#e7f3ff', 
        borderRadius: '8px', 
        fontSize: '14px' 
      }}>
        <h3 style={{ margin: '0 0 10px 0' }}>ℹ️ Información:</h3>
        <p><strong>Modelo:</strong> gpt-5-mini</p>
        <p><strong>API:</strong> Responses API (/v1/responses)</p>
        <p><strong>Configuración:</strong> reasoning: minimal, verbosity: low</p>
        <p><strong>Prueba:</strong> Envía mensajes para validar que GPT-5-mini responde correctamente</p>
      </div>
    </div>
  )
}
