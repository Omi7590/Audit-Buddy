import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'

dotenv.config()

const app = express()
const PORT = process.env.PORT || 3001

// Store request logs
const requestLogs = []
const MAX_LOGS = 100

// Middleware
app.use(cors())
app.use(express.json())

// Request logging middleware
app.use((req, res, next) => {
  const timestamp = new Date().toISOString()
  const method = req.method
  const url = req.url
  const ip = req.ip || req.connection.remoteAddress
  
  // Store request log
  const logEntry = { timestamp, method, url, ip }
  requestLogs.unshift(logEntry) // Add to beginning
  if (requestLogs.length > MAX_LOGS) {
    requestLogs.pop() // Remove oldest if exceeds limit
  }
  
  console.log(`[${timestamp}] ${method} ${url} - IP: ${ip}`)
  next()
})

// Helper function to parse JSON array from AI response
const parseJsonArray = (raw) => {
  const cleaned = raw.replace(/```json/gi, '').replace(/```/g, '').trim()
  try {
    const parsed = JSON.parse(cleaned)
    if (Array.isArray(parsed)) return parsed
  } catch (_) {
    // try to salvage first array
    const match = cleaned.match(/\[[\s\S]*\]/)
    if (match) {
      try {
        const parsed = JSON.parse(match[0])
        if (Array.isArray(parsed)) return parsed
      } catch (_) {
        /* ignore */
      }
    }
  }
  return null
}

// POST endpoint to generate audit questions
app.post('/api/generate-questions', async (req, res) => {
  try {
    const { title, organization, count } = req.body

    // Validate required fields
    if (!title) {
      return res.status(400).json({ error: 'Checklist title is required' })
    }

    if (!process.env.OPENAI_API_KEY) {
      return res.status(500).json({ error: 'OpenAI API key is not configured on the server' })
    }

    const total = Math.min(Math.max(Number(count) || 10, 1), 25)

    // Call OpenAI API
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
      },
      body: JSON.stringify({
        model: 'gpt-4o-mini',
        temperature: 0.2,
        max_tokens: 900,
        messages: [
          {
            role: 'system',
            content:
              'You are a concise compliance auditor. Given a standard, produce a JSON array of audit question objects. No prose, no code fences.',
          },
          {
            role: 'user',
            content: `Standard: ${title}\nContext: ${organization || 'General'}\nGenerate ${total} audit questions.\nRespond as JSON array of objects with keys: "question" (string), "reference" (short string, e.g., ISO 27001 or section), "applicability" (default "Yes/No/N"), "compliance" (default "Yes/No/N"). Do not include any other keys.`,
          },
        ],
      }),
    })

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}))
      return res.status(response.status).json({
        error: `OpenAI request failed with status ${response.status}`,
        details: errorData,
      })
    }

    const data = await response.json()
    const raw = data?.choices?.[0]?.message?.content || '[]'
    const parsed = parseJsonArray(raw)

    if (!parsed) {
      return res.status(500).json({ error: 'Unexpected AI response format.' })
    }

    res.json({ questions: parsed })
  } catch (error) {
    console.error('Error generating questions:', error)
    res.status(500).json({
      error: 'Unable to generate questions right now.',
      message: error.message,
    })
  }
})

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Server is running' })
})

// Root endpoint - display Active message and request logs
app.get('/', (req, res) => {
  const logsHtml = requestLogs.length > 0
    ? requestLogs.map(log => 
        `<tr>
          <td>${log.timestamp}</td>
          <td><strong>${log.method}</strong></td>
          <td>${log.url}</td>
          <td>${log.ip}</td>
        </tr>`
      ).join('')
    : '<tr><td colspan="4" style="text-align: center; color: #666;">No requests yet</td></tr>'
  
  const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <title>Server Status</title>
      <style>
        body {
          font-family: Arial, sans-serif;
          margin: 20px;
          background-color: #f5f5f5;
        }
        .container {
          max-width: 1200px;
          margin: 0 auto;
          background: white;
          padding: 20px;
          border-radius: 8px;
          box-shadow: 0 2px 4px rgba(0,0,0,0.1);
        }
        h5 {
          color: #4CAF50;
          font-size: 24px;
          margin-bottom: 20px;
        }
        table {
          width: 100%;
          border-collapse: collapse;
          margin-top: 20px;
        }
        th {
          background-color: #4CAF50;
          color: white;
          padding: 12px;
          text-align: left;
        }
        td {
          padding: 10px;
          border-bottom: 1px solid #ddd;
        }
        tr:hover {
          background-color: #f9f9f9;
        }
        .method {
          font-weight: bold;
        }
        .method.GET { color: #2196F3; }
        .method.POST { color: #FF9800; }
        .method.PUT { color: #9C27B0; }
        .method.DELETE { color: #F44336; }
      </style>
    </head>
    <body>
      <div class="container">
        <h5>Active</h5>
        <h3>Request Logs (${requestLogs.length})</h3>
        <table>
          <thead>
            <tr>
              <th>Timestamp</th>
              <th>Method</th>
              <th>URL</th>
              <th>IP Address</th>
            </tr>
          </thead>
          <tbody>
            ${logsHtml}
          </tbody>
        </table>
      </div>
    </body>
    </html>
  `
  res.send(html)
})

app.listen(PORT, () => {
  console.log('Active')
  console.log(`Server running on http://localhost:${PORT}`)
  console.log(`OpenAI API key configured: ${process.env.OPENAI_API_KEY ? 'Yes' : 'No'}`)
})

