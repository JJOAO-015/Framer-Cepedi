import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svgimport React, { useState } from 'react';
import { motion, AnimatePresence } from 'react';
import WelcomeCard from './components/WelcomeCard';
import SubmitButton from './components/SubmitButton';
import TaskList from './components/TaskList';
import './App.css';

function App() {
  const [showToast, setShowToast] = useState(false);

  return (
    <div className="container">
      {/* Parte 1: Card de Boas-vindas */}
      <WelcomeCard />

      {/* Parte 2: Botão com Gestos */}
      <SubmitButton onClick={() => setShowToast(true)} />

      {/* Parte 3: Lista com Variants e Stagger */}
      <TaskList />

      {/* Parte 4: AnimatePresence permite animar componentes quando são removidos do DOM */}
      <AnimatePresence>
        {showToast && (
          <motion.div
            className="toast-alert"
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            // exit: Define a animação de saída (deslizar para fora) antes de desmontar
            exit={{ opacity: 0, x: 100 }}
            onClick={() => setShowToast(false)}
          >
            ✅ Sucesso! Clique aqui para fechar.
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Vite + React</h1>
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
        <p>
          Edit <code>src/App.jsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
    </>
  )
}

export default App
