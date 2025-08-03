// import { useState } from 'react'

// import './App.css'

// function App() {
//   const [text, setText] = useState('')
//   const [texts,setTexts]=useState([])
//   const [editingIndex, setEditingIndex] = useState(null);

//   function handleAdd()
//   {
//      if (text.trim() === '') {
//       alert("Please enter some text");
      
//     }
//     else if (editingIndex != null) {
      
//       const updatedText = [...texts];
//       updatedText[editingIndex] = text;
//       setTexts(updatedText);
//       setEditingIndex(null);
//     } else {
    
//       setTexts([...texts, text]);
//     }

//     setText(''); // Clear input after add/update
//   }
  

//   function handleEdit(indexToEdit)
//   {
//       setText(texts[indexToEdit])
//       setEditingIndex(indexToEdit)
//   }

//   function handleDelete(indexToRemove) {
//     const deletedTexts = texts.filter((index) => index === indexToRemove)
//     setTexts(deletedTexts)
//   }

//   return (
//     <>  

//         <input type="text" placeholder='enter value' value={text} onChange={(e)=>setText(e.target.value)} />
//         <button onClick={handleAdd}>Add</button>

//         {texts.map((t,index)=>
//         (
//             <li key={index}>
//               {t}
//               <button onClick={()=>handleEdit(index)}>Edit</button>
//               <button onClick={()=>handleDelete(index)}>Delete</button>
              
//             </li>
//         ))}

//     </>
//   )
// }

// export default App



