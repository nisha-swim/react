
import React from 'react'
import Navbar from './components/Navbar.jsx'
import Header from './components/Header.jsx'
import Card from './components/Card.jsx'

function App() {
  return (
    <div>
      <h1>My First React App</h1>
      <Navbar />
      <Header />
      {/* <Card
        title="React Basics"
        description="Learn the basics of React" />

      <Card
        title="JSX in React"
        description="Learn JSX syntax in React" />
      <Card
        title="Props React"
        description="Pass data from parent to child" /> */}

        <Card 
        title="Users"
        count={10}
        isActive={true}
        />
     
    </div>
  )
}

export default App
