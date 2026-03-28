# InvoicePro Frontend

A React.js frontend for the InvoicePro invoicing application.

## Tech Stack

- **React 18.2.0** - UI library
- **React Router 6.14.0** - Client-side routing
- **Axios 1.4.0** - HTTP client for API calls

## Features

- 📊 Dashboard with invoice statistics
- 👥 Client management interface
- 📄 Invoice creation and management
- 🔔 Reminder system
- 📱 Responsive design for desktop and mobile
- 🎨 Modern gradient UI with smooth transitions

## Prerequisites

- Node.js 14+ and npm

## Installation

```bash
cd frontend
npm install
```

## Configuration

The frontend connects to the backend API at `http://localhost:8080/api`.

To change the API endpoint, edit `.env`:
```
REACT_APP_API_URL=http://localhost:8080/api
```

## Running the Application

### Development Mode

```bash
npm start
```

The app will be available at: `http://localhost:3000`

### Build for Production

```bash
npm build
```

This creates an optimized production build in the `build/` folder.

## Project Structure

```
frontend/
├── public/
│   └── index.html                    (HTML template)
├── src/
│   ├── components/                   (Reusable React components)
│   ├── pages/                        (Page components)
│   ├── services/
│   │   └── api.js                    (API client with Axios)
│   ├── App.js                        (Main App component with routing)
│   ├── index.js                      (React entry point)
│   └── index.css                     (Global styles)
├── package.json                      (Dependencies & scripts)
├── .env                              (Environment variables)
└── README.md
```

## API Integration

The frontend uses Axios to communicate with the backend. API endpoints are organized in `src/services/api.js`:

### Client API
```javascript
import { clientAPI } from './services/api';

clientAPI.getAll()
clientAPI.getById(1)
clientAPI.create({ clientName: 'Acme Corp', email: '...' })
clientAPI.update(1, clientData)
clientAPI.delete(1)
```

### Invoice API
```javascript
import { invoiceAPI } from './services/api';

invoiceAPI.getAll()
invoiceAPI.getUnpaid()
invoiceAPI.getOverdue()
invoiceAPI.create(invoiceData)
invoiceAPI.markAsPaid(1)
```

### Invoice Item API
```javascript
import { invoiceItemAPI } from './services/api';

invoiceItemAPI.getByInvoice(invoiceId)
invoiceItemAPI.addToInvoice(invoiceId, itemData)
invoiceItemAPI.removeFromInvoice(invoiceId, itemId)
```

### Reminder API
```javascript
import { reminderAPI } from './services/api';

reminderAPI.getByInvoice(invoiceId)
reminderAPI.getPending()
reminderAPI.markAsSent(id)
```

## Routing

The app uses React Router v6 with the following routes:

| Path | Component | Purpose |
|------|-----------|---------|
| `/` | Dashboard | Main dashboard with statistics |
| `/clients` | Clients | Client management |
| `/invoices` | Invoices | Invoice management |
| `/reminders` | Reminders | Reminder management |

## Styling

- Uses CSS Grid and Flexbox for layout
- Gradient design with purple theme (#667eea to #764ba2)
- Mobile-first responsive design
- No external CSS framework (vanilla CSS)

## Next Steps

1. ✅ Frontend setup complete
2. 🔜 Create ClientList and ClientForm components
3. 🔜 Create InvoiceList and InvoiceForm components
4. 🔜 Implement API data fetching with loading/error states
5. 🔜 Add form validation and error handling
6. 🔜 Add modals for create/edit operations
7. 🔜 Deploy to production

## Troubleshooting

### Port 3000 Already in Use

```bash
# On Windows (PowerShell)
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# On macOS/Linux
lsof -i :3000
kill -9 <PID>
```

### Backend Not Responding

- Ensure backend is running on `http://localhost:8080`
- Check CORS configuration in backend (`WebConfig.java`)
- Verify `.env` API URL configuration

### npm Dependency Issues

```bash
# Clear cache and reinstall
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
```

## Environment Variables

Create a `.env` file in the `frontend/` directory:

```
# API Configuration
REACT_APP_API_URL=http://localhost:8080/api

# Optional: Add more environment variables as needed
```

**Note**: Variables must be prefixed with `REACT_APP_` to be accessible in the app.

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Development Tips

### Using React Developer Tools
- Install React Developer Tools browser extension for debugging
- Use "Components" tab to inspect component hierarchy
- Use "Profiler" tab to identify performance bottlenecks

### Making API Calls

Example in a React component:

```javascript
import { invoiceAPI } from '../services/api';
import { useEffect, useState } from 'react';

function InvoiceList() {
  const [invoices, setInvoices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    invoiceAPI.getAll()
      .then(response => setInvoices(response.data))
      .catch(error => console.error('Error:', error))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p>Loading...</p>;

  return (
    <ul>
      {invoices.map(invoice => (
        <li key={invoice.id}>{invoice.invoiceNumber}</li>
      ))}
    </ul>
  );
}

export default InvoiceList;
```

## Production Build Tips

1. Use environment variables for different environments
2. Minimize bundle size with code splitting
3. Enable gzip compression on server
4. Use a CDN for static assets
5. Set appropriate cache headers

---

Ready to build components and pages! 🚀
