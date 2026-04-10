import { Ollama } from 'ollama'
import express from 'express'

const app = express()

app.get('/api', async (req, res) => {
  const ollama = new Ollama({ host: 'http://localhost:11434' })
  const response = await ollama.chat({
    model: "gemma3:4b",
    messages: [
      { role: "user", content: req.query.prompt || "What is the capital of France?" }
    ]
  })
  res.send(response.message.content)
})

app.listen(3000)