import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCoffee } from '@fortawesome/free-solid-svg-icons';

export default function Award(){
    return(
    <div className='container p-5 mb-5'>
        <div className='row text-center'>
            <div className='col-lg-6 col-sm-12 p-5'>
            <img src='images/largestBroker.svg' alt='award image' />
            </div>
            <div className='col-lg-6 col-sm-12 p-5'>
                <h1>Largest stock broker in india</h1>

                <p className='mb-5'>
                    2+ million Zerodha clients contribute to over 15% of all volume
                    in India daily by trading and investing in:
                </p>
        <div className='row'>
            <div className='col-6'> 
               <ul>
                 <li>
                   <p>Future and Options</p> 
                 </li>   
                  <li>
                   <p>Commodity derivatives</p> 
                 </li>   
                 <li>
                   <p>Currency derivatives</p> 
                 </li> 
                </ul>
            </div>   
             <div className='col-6'>
                <ul>
                 <li>
                   <p>Stock & IPOs</p> 
                 </li>   
                  <li>
                   <p>Direct mutual funds</p> 
                 </li>  
                  <li>
                   <p>Bonds and Govt. Security</p> 
                 </li> 
                 </ul>
             </div>   
        </div> 
                <img src='images/pressLogos.png' className='mt-5' style={{width:'90%'}}/>
            </div>
        </div>
    </div>
    )

}
