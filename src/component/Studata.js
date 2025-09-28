import React from "react";
import styles from './styles.module.css'

class Studata extends React.Component{
    render(){ 
        return(
             <div>
      <h2 className={styles.head}>Student Table with data</h2>
      <table className={styles.table} >
       
             <tr className={styles.table_border}>
          <td className={styles.table_border }>Name</td>
          <td className={styles.table_border } >Department</td>
        </tr>

        
       
        <tr >
          <td className={styles.table_border}>Gopi</td>
          <td className={styles.table_border}>CSE</td>
        </tr>
        <tr >
          <td className={styles.table_border}>Gowtham</td>
          <td className={styles.table_border}>ECE</td>
        </tr>
      </table>
      
     
      </div>
        )
    }
}
export default Studata;