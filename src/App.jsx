import { useReducer } from "react";


const emptyData = {
  name:'',
  password: '',
  email: '',
  city:'',
  address:''
}


  const reducer = (data,action) => {
    return {...data,[action.type]:action.val}
  }



function App() {


  const [state,dispatch] = useReducer(reducer, emptyData)

  console.log(state);


  return (
    <div>
      <h1>Validation with useActionState in React</h1>


      
        <input onChange={(event) => dispatch({val:event.target.value,type:'name'})} type="text"  placeholder='Enter Name'/>
        <br /><br />

        <input  type="text" onChange={(event) => dispatch({val:event.target.value,type:'password'})} placeholder='Enter Password'/>
        <br /><br />

        <input  type="text" onChange={(event) => dispatch({val:event.target.value,type:'email'})}  placeholder='Enter Email'/>
        <br /><br />

        <input  type="text" onChange={(event) => dispatch({val:event.target.value,type:'city'})}  placeholder='Enter City'/>
        <br /><br />

        <input  type="text" onChange={(event) => dispatch({val:event.target.value,type:'address'})}  placeholder='Enter Address'/>
        <br /><br />

        <ul>
          <li>Name:{state.name}</li>
          <li>Password:{state.password}</li>
          <li>Email:{state.email}</li>
          <li>City:{state.city}</li>
          <li>Address:{state.address}</li>
        </ul>

        <button onClick={() => console.log(state)}>Add Details</button>
      
    </div>
  );
}

export default App;
