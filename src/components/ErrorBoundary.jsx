import React from 'react';

export default class ErrorBoundary extends React.Component {
  constructor(props){ super(props); this.state = { error: null }; }
  static getDerivedStateFromError(error){ return { error }; }
  componentDidCatch(error, info){ console.error("ErrorBoundary caught:", error, info); }
  render(){
    if(this.state.error){
      return (
        <div style={{padding:30,color:'#b33',background:'#fff7f7'}}>
          <h2>Something crashed in the app</h2>
          <pre style={{whiteSpace:'pre-wrap'}}>{String(this.state.error)}</pre>
          <p>Open the browser console or terminal for the full stack trace.</p>
        </div>
      );
    }
    return this.props.children;
  }
}
