function Todoitem({todoname,tododate}){
  return <div className="container ">
    <div className="row kg-row" >
      <div className="col-6">
        {todoname}
      </div>
      <div className="col-4">
        {tododate}
      </div>
      <div className="col-1 btn btn-danger kg-button">delete</div>
    </div>
   
  </div>
  
    
    
}
export default Todoitem