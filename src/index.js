import React from 'react';
import { createRoot } from 'react-dom/client';
import { ApolloClient, ApolloProvider, HttpLink, InMemoryCache } from '@apollo/client';
import { Provider } from 'react-redux';
import { BrowserRouter } from 'react-router-dom';
import { store } from './app/store';
import App from './App';
import '@fontsource-variable/montserrat';
import './index.css';

const client = new ApolloClient({
  link: new HttpLink({ uri: '/graphql' }),
  cache: new InMemoryCache()
});

const root = createRoot(document.getElementById('root'));

async function iniciar() {
  try {
    const { worker } = await import('./mocks/browser');
    await worker.start({
      serviceWorker: { url: `${process.env.PUBLIC_URL || ''}/mockServiceWorker.js` },
      onUnhandledRequest: 'bypass',
      quiet: true
    });
  } catch {
    root.render(
      <main className="max-w-lg mx-auto p-10 text-center font-sans">
        <h1 className="text-2xl font-bold">No se pudo iniciar la biblioteca</h1>
        <p className="mt-3">Comprueba que el archivo mockServiceWorker.js esté disponible en public.</p>
        <button className="mt-5 rounded bg-green-800 text-white px-4 py-2" onClick={() => window.location.reload()}>Reintentar</button>
      </main>
    );
    return;
  }

  root.render(
    <React.StrictMode>
      <Provider store={store}>
        <ApolloProvider client={client}>
          <BrowserRouter basename={process.env.PUBLIC_URL || '/'}>
            <App />
          </BrowserRouter>
        </ApolloProvider>
      </Provider>
    </React.StrictMode>
  );
}

iniciar();
