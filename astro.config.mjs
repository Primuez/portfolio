import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';

const CRM_CONTACT_ENDPOINT = 'https://primuez-crm.vercel.app/api/contact';

function contactDevPlugin() {
  return {
    name: 'contact-dev-api',
    configureServer(server) {
      server.middlewares.use('/api/contact', async (req, res, next) => {
        if (req.method === 'POST') {
          let body = '';
          req.on('data', chunk => { body += chunk; });
          req.on('end', async () => {
            try {
              const upstream = await fetch(CRM_CONTACT_ENDPOINT, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: body || '{}'
              });
              const text = await upstream.text();
              res.setHeader('Content-Type', 'application/json');
              res.statusCode = upstream.status;
              res.end(text);
            } catch (err) {
              res.statusCode = 502;
              res.end(JSON.stringify({ success: false, error: err.message }));
            }
          });
          return;
        }
        next();
      });
    }
  };
}

// https://astro.build/config
export default defineConfig({
  integrations: [react()],
  vite: {
    plugins: [tailwindcss(), contactDevPlugin()],
  },
  server: {
    port: 5000,
    host: '0.0.0.0',
  },
  preview: {
    port: 5000,
    host: '0.0.0.0',
  },
});
