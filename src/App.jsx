import { v4 as uuidv4} from 'uuid'
import {BrowserRouter as Router, Route, Routes, NavLink} from 'react-router-dom'
import {useState} from'react'
import Header from './components/Header'
import FeedBackList from './components/FeedBackList'
import FeedBackData from './data/FeedBackData'
import Card from './components/shared/Card'
import Feedbackstats from './components/Feedbackstats'
import FeedbackForm from './components/FeedbackForm'
import Aboutpage from './pages/AboutPage'
import AboutPage from './pages/AboutPage'
import AboutIconLink from './components/AboutIconLink'
import {FeedbackProvider} from './context/FeedbackContext'
function App(){

   

    
   

    return (
        <FeedbackProvider>
        <Router basename="/my-react-app">
        <Header/>
        <div className='container'>
            <Routes>
            <Route exact path= '/'
            element={
                <>
            <FeedbackForm />
            <Feedbackstats />
            <FeedBackList   />
            </>
            }>
                 </Route>
             
           
   <Route path='/about' element={<AboutPage/>}/>
    </Routes>
   
   <AboutIconLink/>
     </div>
        </Router>
        </FeedbackProvider>
    )
}
export default App










/*function App(){
    const title='blog post'
    const body='this is my blog post'
    const loading = false
    const showComments = true
    const comments = [
        {id:1, text: 'comment one'},
        {id:2, text: 'comment two'},
        {id:3, text: 'comemt three'},
    ]
    if(loading) return <h1>Loading...</h1>
    

      const commentBlock =(

    <div className ='comments'>
        <h3>comments({comments.length})</h3>
        <ul>
            {comments.map((comment,index) => (
                <li key={index}>{comment.text}</li>
            ))}
        </ul>
    </div>
      )
       return(
        <div className='container'>
        <h1> {title.toUpperCase()} </h1>
        
    <p>{body}</p>
      {showComments && commentBlock}  
    </div>
       )
    }
    export default App

/*import React from 'react'
function App(){
    return React.createElement(
        'div',
        {className: 'container'},
        React.createElement('h1',{},'MY APP')
    )*/


/*export default App*/