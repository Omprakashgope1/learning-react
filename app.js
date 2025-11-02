const heading = React.createElement("h1",
                                {id :"heading"},
                                "Hello world from React!");
//creating root from id root created above
console.log(heading);//this react element is object which is understandable by react and read as js
const root = ReactDOM.createRoot(document.getElementById("root"));
//rendering the heading inside the root


//Creating nested element
const parent = React.createElement("div",{id:"parent"},
                    React.createElement("div",{id :"child" },
                    [React.createElement("h1",{},"this is nested object"),
                    React.createElement("h2",{},"this is the second element")] //adding multiple sibling to same parent
                    )
)
root.render(parent);
