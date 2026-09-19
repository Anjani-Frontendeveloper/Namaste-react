/*
<div id="parent">
    <div id="child1">
        <h1>heading 1</h1>
        <h2>heading 2</h2>
    </div>
    <div id="child2">
        <h1>heading 1</h1>
        <h2>heading 2</h2>
    </div>
</div>

*/

const parent = React.createElement("div", 
    {id:"parent"},
    [React.createElement("div",{id:"child1"}, [
        React.createElement("h1",{id:"child1"},"Child1 heading1"),
        React.createElement("h2",{id:"child2"},"Child1 heading2")
    ]),
    React.createElement("div",{id:"child2"}, [
        React.createElement("h1",{id:"child2h1"},"Child2 heading1"),
        React.createElement("h2",{id:"child2h2"},"Child2 heading2")
    ]),
]);


// const heading = React.createElement("h1",{},"Hello Im using React");

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(parent);