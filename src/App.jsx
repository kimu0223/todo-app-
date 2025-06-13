import { useState } from 'react'
//import './App.css'

function App() {
  const todos = [
    '牛乳を買う',
    '卵を買う',
    'パンを買う',
    'reacrを学習する',
  ];

  return (
      <div>
        <h1>TO Doリスト</h1>
        <ul>
          {todos.map((todos, index) => (
            <li key={index}>{todos}</li> 
          ))}
        </ul>
      </div>
  )
}

export default App
