import sky from './assets/SKY.jpg'
const Course1 = "HTML";
function Course(){
    return(
        <div className="card">
            <img src={sky} alt=""/>
            <h3>{Course1}</h3> 
            <p>my first website page in react</p>     
        </div>
    )
}
export default Course