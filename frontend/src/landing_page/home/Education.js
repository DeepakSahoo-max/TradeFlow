import React  from "react";

function Education(){
    return( 
        <div className="container">
            <div className="row">

                <div className="col-6">
                     <img src="media/images/education.svg" style={{width:"70%"}}/>
                </div>

                 <div className="col-6">
                    <h1 className='mb-3' fs-2>  Free and Open market education</h1>
                    <p className="mt-5">Varsity, the largest online stock market education book in the world
covering everything from the basics to advanced trading.
20</p>
                    <a className="mx-5" style={{textDecoration:'none'}} href="">Versity<i class="fa-solid fa-arrow-right-long"></i></a>
                    <p className="mt-5">TradingQ&A, the most active trading and investment community in
India for all your market related queries. </p>
                     <a className="mx-5" style={{textDecoration:'none'}} href="">TradingQ&A<i class="fa-solid fa-arrow-right-long"></i></a>

                </div>
                
            </div>
         </div>
     );
     
}

export default Education;