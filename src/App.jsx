// import React from "react";
// import './components/Styles.css'
// import Form from "./components/Form";
//  import Header from "./components/Header";
//  import TODOHero from "./components/TODOHero";
//  import TODOList from "./components/TODOList";
// function App() {
//   return (
//     <div className="wrapper">
//       <Header />
//       <TODOHero todos_completed={0} total_todos={0} />
//       <Form />
//       <TODOList todos={[]} />
//     </div>
//   );
// }
// export default App;
import React from 'react';
import TodoList from "./components/TodoList"
function App() {
  return (
    <div >
      <TodoList/>
    </div>
  );
}
export default App;