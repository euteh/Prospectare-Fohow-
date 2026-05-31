import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";
import { google } from "googleapis";
import cookieParser from "cookie-parser";
import session from "express-session";
import dotenv from "dotenv";

declare module "express-session" {
  interface SessionData {
    tokens: any;
    spreadsheetId: string;
  }
}

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: '50mb' }));
  app.use(cookieParser());
  app.use(session({
    secret: process.env.SESSION_SECRET || 'fohow-secret-key',
    resave: false,
    saveUninitialized: true,
    cookie: { 
      secure: true, 
      sameSite: 'none',
      maxAge: 24 * 60 * 60 * 1000 // 24 hours
    }
  }));

  const oauth2Client = new google.auth.OAuth2(
    process.env.GOOGLE_CLIENT_ID,
    process.env.GOOGLE_CLIENT_SECRET,
    `${process.env.APP_URL || 'http://localhost:3000'}/auth/google/callback`
  );

  // Google Auth Routes
  app.get('/api/auth/google/url', (req, res) => {
    const scopes = [
      'https://www.googleapis.com/auth/spreadsheets',
      'https://www.googleapis.com/auth/drive.file',
      'https://www.googleapis.com/auth/userinfo.email'
    ];

    const url = oauth2Client.generateAuthUrl({
      access_type: 'offline',
      scope: scopes,
      prompt: 'consent'
    });

    res.json({ url });
  });

  app.get(['/auth/google/callback', '/auth/google/callback/'], async (req, res) => {
    const { code } = req.query;
    try {
      const { tokens } = await oauth2Client.getToken(code as string);
      // Store tokens in session or cookie
      (req.session as any).tokens = tokens;
      
      res.send(`
        <html>
          <body>
            <script>
              if (window.opener) {
                window.opener.postMessage({ type: 'GOOGLE_AUTH_SUCCESS' }, '*');
                window.close();
              } else {
                window.location.href = '/';
              }
            </script>
            <p>Autentificare reușită! Această fereastră se va închide automat.</p>
          </body>
        </html>
      `);
    } catch (error) {
      console.error('Error exchanging code for tokens:', error);
      res.status(500).send('Authentication failed');
    }
  });

  // Sync to Google Sheets
  app.post('/api/sync/google-sheets', async (req, res) => {
    const tokens = (req.session as any).tokens;
    if (!tokens) {
      return res.status(401).json({ error: 'Not authenticated with Google' });
    }

    const { prospects } = req.body;
    if (!prospects || !Array.isArray(prospects)) {
      return res.status(400).json({ error: 'Invalid prospects data' });
    }

    try {
      oauth2Client.setCredentials(tokens);
      const sheets = google.sheets({ version: 'v4', auth: oauth2Client });
      const drive = google.drive({ version: 'v3', auth: oauth2Client });

      // 1. Find or create the spreadsheet
      let spreadsheetId = (req.session as any).spreadsheetId;
      
      if (!spreadsheetId) {
        // Search for existing "Fohow Prospects Sync" sheet
        const response = await drive.files.list({
          q: "name = 'Fohow Prospects Sync' and mimeType = 'application/vnd.google-apps.spreadsheet' and trashed = false",
          fields: 'files(id, name)',
          pageSize: 1
        });

        if (response.data.files && response.data.files.length > 0) {
          spreadsheetId = response.data.files[0].id;
        } else {
          // Create new
          const spreadsheet = await sheets.spreadsheets.create({
            requestBody: {
              properties: { title: 'Fohow Prospects Sync' }
            }
          });
          spreadsheetId = spreadsheet.data.spreadsheetId;
        }
        (req.session as any).spreadsheetId = spreadsheetId;
      }

      // 2. Prepare data
      const headers = ['Companie', 'Status', 'Telefon', 'Email', 'Locație', 'Cod CAEN', 'Ultima Interacțiune', 'Note'];
      const rows = prospects.map(p => [
        p.company || '',
        p.status || '',
        p.phone || '',
        p.email || '',
        p.location || '',
        p.caenCode || '',
        p.lastInteraction || '',
        p.notes || ''
      ]);

      // 3. Update the sheet
      await sheets.spreadsheets.values.update({
        spreadsheetId,
        range: 'Sheet1!A1',
        valueInputOption: 'RAW',
        requestBody: {
          values: [headers, ...rows]
        }
      });

      res.json({ success: true, spreadsheetId });
    } catch (error) {
      console.error('Error syncing to Google Sheets:', error);
      res.status(500).json({ error: 'Sync failed' });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
