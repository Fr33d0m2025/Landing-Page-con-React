export function Card() {
    return (
        <div className="col p-0 m-0 card text-center">
            <img src="https://opensource.fb.com/img/projects/react.jpg" className="card-img-top"/>
            <div className="card-body">
                <h5 className="card-title">Card title</h5>
                <p className="card-text">Some quick example text to build on the card title and make up the bulk of the card’s content.</p>
            </div>
            <div className="card-footer">
                <a href="#" className="btn btn-primary">Find Out More!</a>
            </div>
        </div>
    )
}