import './App.css';

import React, { Component } from 'react'
import NavBar from './components/NavBar';
import News from './components/News';
import{
  BrowserRouter as Router,
  Routes,
  Route,
}from 'react-router-dom';



export default class App extends Component {
  apiKey = process.env.REACT_APP_NEWS_API_KEY || 'd5347f1d845e4fe29d156ca6b935e6ac';
  render() {
    return (
      
      <div>
        <Router>
  <NavBar />
  <Routes>
    <Route exact path="/" element={<News apiKey={this.apiKey} key="general" pageSize={5} country="us" category="general" />} />
    <Route exact path="/business" element={<News key="business" pageSize={5} country="us" category="business" />} />
    <Route exact path="/entertainment" element={<News key="entertainment" pageSize={5} country="us" category="entertainment" />} />
    <Route exact path="/health" element={<News key="health" pageSize={5} country="us" category="health" />} />
    <Route exact path="/science" element={<News key="science" pageSize={5} country="us" category="science" />} />
    <Route exact path="/sports" element={<News key="sports" pageSize={5} country="us" category="sports" />} />
    <Route exact path="/technology" element={<News key="technology" pageSize={5} country="us" category="technology" />} />
  </Routes>
</Router>
      </div>
    )
  }  
}


