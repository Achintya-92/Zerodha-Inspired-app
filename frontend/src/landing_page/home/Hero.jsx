export default function Hero(){
    return(
    <div className='container p-5'>
        <div className='row text-center'>
            <img src="images/homeHero.png" alt="Hero Image" className="mb-5"/>
              <h1 className="mt-5">
Invest in Everything
              </h1>
              <p>
                Online plateform to invest in stocks, derivatives, mutual fund
              </p>
              <button className="p-2 btn btn-primary align-center" style={{width:'18%',marginLeft:'40%'}} >Signup Now</button>
        </div>
    </div>
    )
}