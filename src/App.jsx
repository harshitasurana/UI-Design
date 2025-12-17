import React from 'react'

import Section1 from './components/Section1/Section1'
import Section2 from './components/Section2/Section2'
const App = () => {
  const user=[
    {
      img:'https://images.unsplash.com/photo-1543842598-80e757a668d8?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8d29ya2luZyUyMHByb2ZmZXNpb25hbHxlbnwwfHwwfHx8MA%3D%3D',
      color:'lightseagreen',
      intro:'',
      tag:'Satisfied'
    },
    {
      img:'https://plus.unsplash.com/premium_photo-1661520964726-1c7c061e3234?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDI1fHx8ZW58MHx8fHx8',
      color:'royalblue',
      intro:'',
      tag:'Underserved'
    },
    {
      img:'https://images.unsplash.com/photo-1600275669439-14e40452d20b?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fHBlcnNvbiUyMHdvcmtpbmd8ZW58MHx8MHx8fDA%3D',
      color:'brown',
      intro:'',
      tag:'Underbanked'
    },
    {
      img:'https://images.unsplash.com/photo-1615956227970-73c634f457ae?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fHBlcnNvbiUyMHdvcmtpbmd8ZW58MHx8MHx8fDA%3D',
      color:'red',
      intro:'',
      tag:'Average'
    }
  ]
  return (

    <div>    
      <Section1 user={user} />
      <Section2 />
    </div>
  )
}

export default App
