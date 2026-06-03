let blogArr =[ 
              { 
                 title:'JavaScript',
                 content:'This is Javascript.it is used to develop dynamic web pages. it is scripting language'
              },
          
              { 
                 title:'Angular',
                 content:'it is framework in  Javascript.it is used to develop dynamic web pages. it is scripting language'
              }  
 

           ]

const blogContainer= document.getElementById('blogContainer');
const blogForm= document.getElementById('blogForm');
const titleControl= document.getElementById('title');
const contentControl= document.getElementById('content');


 
function snackbar(msg,icon){
             swal.fire({ 
                  title:msg ,
                  icon:icon ,
                  timer:1500
             })
}


function createBlog(blog){  

        return new Promise((resolve,reject)=>{  
            
          setTimeout(() => {
            let success  = Math.random() > .5;
            
            if(success){ 
                blogArr.push(blog);
                  let res = 'Blog created successfully....!!!'; 
                  resolve(res) ;
                 
               }else{ 
                  let err =  "Blog is failed....."
                       reject(err); 
                 }


            },400);
        })  


 } 

 //SetTimeOut : it only delays the function execution and also delays scheduling  a one-time task
 
 //setInterval : it is used to run a function repeatedly at fixed time interval (digital clock)

 function fetchBlog(){
       return new Promise((resolve,reject)=>{ 
             
         setTimeout(() => {
          let success= Math.random() > .5 ; 
          if(success){ 
            let res = 'Blog fetched successfully......!'; 
               
                resolve(res); 
           
           }else{ 
             err ='Blog is fetch failed.......!'; 
                  reject(err);
                  blogArr.pop() ; 
                 
               }   
 
           },300);   

        })
 }


   
    function createCard(arr){
         let res =" "; 
         
         arr.forEach(ele=>{ 
             res +=`<div class="col-md-6">
                          <div class="card">
                            <div class="card-header">
                                 ${ele.title}
                            </div>
                               ${ele.content}
                            <div class="card-body"></div>
                        </div> 
                     </div>`
         })
         blogContainer.innerHTML= res ;

     }       



function onSubmitHandler(eve){ 
        
       eve.preventDefault(); 

   let blogObj ={
           title:titleControl.value ,
           content:contentControl.value
      }
      
     //Add into BackEnd 
        createBlog(blogObj)
             .then((res)=>{ 
                  snackbar(res.msg , "success");
                  return fetchBlog() ;
              })
             .then((res)=>{
                 snackbar(res.msg,'success'); 
                 createCard(blogArr);  
             }) 
             .catch((err)=>{ 
                snackbar(err.msg, 'error');   
             })
             
        }




blogForm.addEventListener('submit', onSubmitHandler)