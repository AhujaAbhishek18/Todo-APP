import Todoitem from "./todoitem";
import styles from "./todoitems.module.css"
function Todoitems ({todoItems}){
  return<>
  <div className={styles.itemscontainer}>
    {todoItems.map((items)=>(
         <Todoitem todoname={items.name} tododate={items.date} ></Todoitem>
    ))}
        
      </div>
  </>
}
export default Todoitems