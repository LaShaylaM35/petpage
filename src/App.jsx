import { useState, useEffect } from 'react'

import './App.css'
import { SupabaseClient } from './components/SupabaseClient'

function App() {
 

  return (
    <>
      <h1>Welcome To My PuppyPage</h1>
      <SupabaseClient />
    </>
  )
}

export default App
