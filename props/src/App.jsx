import React from 'react'
import Card from './components/Card'

const App = () => {
  return (
    <div className="parent">
      
      
      <Card  user='Nihal ' age={21} img="https://plus.unsplash.com/premium_photo-1795337444677-d62c74fb68aa?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"/>
      
      <Card  user='Nayan' age={18} img="https://plus.unsplash.com/premium_photo-1774350362632-e82851c7de2b?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"/>
      



    </div>
  )
}

export default App
