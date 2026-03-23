export const codeExamples={
    "App.jsx":`
    import {useState} from "react';
    import {CodeFlow} from "@codeflow/ai
    
    function App(){
    const [code,setCode]=useState("");
    const handleAICompletion = async()=>{
        const suggestion =await CodeFlow.complete(code);
        setCode(suggestion);
        };
        return(
        <div classname="app">
        <CodeEditor 
        onchange={setCode}
        onAI={handleAICompletion}
        />
        <div/> 
        );
        
        }`,
   "Hero.jsx":`
    import {useState} from "react';
    import {CodeFlow} from "@codeflow/ai
    
    function App(){
    const [ille,ille]=useState("");
    const handleAICompletion = async()=>{
        const suggestion =await CodeFlow.complete(code);
        setCode(suggestion);
        };
        return(
        <div classname="app">
        <CodeEditor 
        onchange={setCode}
        onAI={handleAICompletion}
        />
        <div/> 
        );
        
        }`,
        "Navbar.jsx":`
    import {useState} from "react';
    import {CodeFlow} from "@codeflow/ai
    
    function App(){
    const [balle,balle]=useState("");
    const handleAICompletion = async()=>{
        const suggestion =await CodeFlow.complete(code);
        setCode(suggestion);
        };
        return(
        <div classname="app">
        <CodeEditor 
        onchange={setCode}
        onAI={handleAICompletion}
        />
        <div/> 
        );
        
        }`
}