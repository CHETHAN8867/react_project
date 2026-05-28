function card(props) {
    return(
        <div className="parent">
        <div className="card">
            <img src={props.img} alt="" />
            <h1>{props.user}</h1>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit.0</p>
            <button className="btn"> view profile</button>

        </div>
        </div>
    )
}
export default card;