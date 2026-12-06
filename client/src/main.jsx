import React from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.jsx';
import './app.css';

class AppErrorBoundary extends React.Component {
  constructor(props){super(props);this.state={error:null}}
  static getDerivedStateFromError(error){return {error}}
  componentDidCatch(error,info){console.error('Kin app render error:',error,info)}
  render(){
    if(this.state.error)return <main style={{minHeight:'100vh',display:'grid',placeItems:'center',padding:24,background:'#e8e4da',color:'#292820',fontFamily:'sans-serif'}}><section style={{maxWidth:540,padding:28,borderRadius:12,background:'#f8f5ed',border:'1px solid #d9d3c8'}}><h1 style={{marginTop:0}}>Kin couldn?t open this page</h1><p>Refresh the site. If it happens again, use the error details below to report the issue.</p><pre style={{whiteSpace:'pre-wrap',overflowWrap:'anywhere',fontSize:12,color:'#883d30'}}>{String(this.state.error?.message||this.state.error)}</pre><button style={{padding:'10px 16px',border:0,borderRadius:6,background:'#687f61',color:'white',cursor:'pointer'}} onClick={()=>window.location.reload()}>Refresh Kin</button></section></main>;
    return this.props.children;
  }
}

createRoot(document.getElementById('root')).render(<React.StrictMode><AppErrorBoundary><App/></AppErrorBoundary></React.StrictMode>);
