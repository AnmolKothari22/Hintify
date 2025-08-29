

const btn = document.createElement("div");
btn.innerText = "hinty!";
btn.style.textAlign="center";
btn.style.alignContent="center";
btn.style.color="black";
btn.style.position = "fixed";
btn.style.width="120px";
btn.style.height="60px";
btn.style.bottom = "5%";
btn.style.right = "5%";


btn.style.background = "antiquewhite";

btn.style.border = "solid";
btn.style.borderColor = "pink";
btn.style.borderRadius = "20px";
btn.style.cursor = "pointer";

const shower = document.createElement("div");
shower.innerText = "Hints";
shower.style.position = "fixed";
shower.style.maxWidth="300px";
shower.style.minWidth="300px";
shower.style.height="200px";
shower.style.overflow="auto";
shower.style.bottom = "12%";
shower.style.right = "12%";
shower.style.padding="5px";

shower.style.background = "antiquewhite";

shower.style.border = "solid";
shower.style.borderColor = "pink";
shower.style.borderRadius = "20px";
btn.style.cursor = "pointer";

// Add click handler
 let sho=0;
    shower.style.display="none";
    btn.addEventListener("click",()=>{
        if(sho%2){
            shower.style.display="none";
        }
        else{
            shower.style.display="block";
        }
        sho++;
     })

// Append to body
document.body.appendChild(shower);
document.body.appendChild(btn);

//getting the tutorial link
const side_low=document.getElementsByClassName("roundbox sidebox sidebar-menu borderTopRound");
const linker_box=side_low[0];
const list_link=linker_box.children[1];
//console.log(list_link);
let hints=new Array();

if(list_link.children.length >=2){
    //console.log(list_link.children[1]);
    const linker=list_link.children[1].children[0].children[0];
    console.log("this is thew thing :");
    console.log(linker.href);
    const p_link=window.location.href;
    chrome.runtime.sendMessage({ action: "ext_tutorial_link2", tut_link:linker.href,p_link }, (response) => {
        console.log("hii--------------");
        let doc = new DOMParser().parseFromString(response.received, "text/html");
       let fl=0;
       let fl2=0;
       let arr= [];
        const tar= doc.querySelector("body");
       // console.log(tar.children);
       for(let i=0;i<tar.children.length;i++){
            const element=tar.children[i];
            if(fl){
                if(element.className=="spoiler"){
                    fl2=1;

                   for(let j=0;j<element.children.length;j++){
                        if(element.children[j].className == "spoiler-title"){
                            const spoil_tile=(element.children[j].innerText.toLowerCase().slice(0, 16));
                           
                            if((spoil_tile.length>=16) && (spoil_tile.slice(0, 16)=="rate the problem")){
                              //  console.log(element.children[j].innerText.toLowerCase()[16]);
                                break;
                            }
                        }
                        if(element.children[j].className == "spoiler-content"){
                            let pu=1;
                            for(let k=0;k<element.children[j].children.length;k++){
                               // console.log(element.children[j].children[k].tagName.toLowerCase());
                                if(((element.children[j].children[k].tagName.toLowerCase()) == "pre")){
                                    pu=0;
                                    break;
                                }
                            }
                            if(pu){
                                arr.push(element.children[j].textContent);
                            }
                        }
                    }
                }
                if(fl2){
                    if(!((element.className) == "spoiler")){
                        //console.log("culprit");
                        //console.log(element.children.className);
                        break;
                    }
                }

            }
            console.log(fl);
          
            for(let j=0;j<element.children.length;j++){
               // console.log(element.children[j].href);

                if(element.children[j].href == p_link){
                   fl=1;
                }
            }

           
       }

       //message for gemini
       console.log(arr);
     
       let mess= "create a 3 to 8 hint wise approach for the question link:"+p_link+" whose editorial content is:( "
       for(let i=0;i<arr.length;i++){
            mess=mess+" "+arr[i];
       }
       mess=mess+` ) please refer to editorial material as much as possible and give response strictly in hint_1="" ,hint_2="" so on...format only `;
        
       chrome.runtime.sendMessage({action:"ask_gemini" , prom:mess},(response)=>{
            if(response.stat=="ok"){
                console.log(response.reply);
                let ress=response.reply.candidates[0].content.parts[0].text;  //store real returned string
              
             
                let i=0;
                while(i+5<ress.length){
                    if(ress.slice(i,i+5)=="hint_"){
                        ress=ress.slice(i+7);
                        i=i+7;
                        break;
                    }
                   i=i+1;
                }
              
                console.log(ress);

                let j=0;
                let tem="";

                while(j+5< ress.length){
                    //console.log(ress.slice(j,j+5));
                    if(ress.slice(j,j+5) == "hint_"){
                       
                       // console.log(tem);
                        hints.push(tem);
                        tem="";
                        j=j+7;       
                    }
                    else{
                        tem=tem+ress[j];
                        j=j+1;
                    }
                }
                hints.push(tem);
                console.log(hints);
                let arr = new Array(hints.length).fill(0);

                
                for(let i=0;i<hints.length;i++){
                    const tem=document.createElement("div");
                    tem.style="width:auto; background-color:lightpink ; border: solid; margin: 5px; padding:5px";
                    tem.innerText="hint "+(i+1);

                    tem.addEventListener("click",()=>{
                    if((arr[i]%2)==0){
                        tem.innerText=hints[i];
                    }
                    else{
                        tem.innerText="hint "+(i+1);
                    }
                    arr[i]++;
                })
        console.log(shower);
        shower.appendChild(tem);

    }

            }
            else{
                  console.log(response.error);
            }
       })

    });

   



}
else{
    //no tutorial....too new problem
}




