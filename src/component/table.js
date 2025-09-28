import React from "react";

class Table extends React.Component{
    constructor(){
        super()
        this.state=[{
            name:'gopi',
            age:'21',
            college:'JACSI',
            place:'TUTY'
        },{
            name:'Gowtham',
            age:'22',
            college:'RECT',
            place:'Nazareth'
        },{
            name:'Rifai',
            age:'21',
            college:'Udhaya',
            place:'Tirunelvelli'
        }]
    }
    render()
    {
        return(
            <>
           <table>
      <tr >
        {Object.keys(this.state[0]).map((key) => (
          <th>{key}</th>
        ))}
      </tr>
      {this.state.map((item) => (
        <tr key={item.name}>
          {Object.values(item).map((val) => (
            <td>{val}</td>
          ))}
        </tr>
      ))}
    </table>      
            </>

        )
    }
}
export default Table;