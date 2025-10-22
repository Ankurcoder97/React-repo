const element = React.createElement("h1",{id:"first",className:"Rahul",style:{backgroundColor:"blue",fontSize:"30px",color:"pink"}},"Hello Coder Army");
const element2 = React.createElement("h1",{id:"first",className:"Rahul",style:{backgroundColor:"blue",fontSize:"30px",color:"pink"}},"kaise ho sab");

// ReactDOM.render(element,document.getElementById('root'))

const root = ReactDOM.createRoot(document.getElementById('root'));
// root.render(element);
// root.render(element2);//Iye print hoga
const div1 = React.createElement('div',{},[element,element2]);
root.render(div1);


// {/* <div>
//     <div>
//         <h1>
//             <p>aur bhai kaisa hai</p>
//         </h1>
//     </div>
// </div>  */}


