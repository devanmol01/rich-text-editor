
const formatDoc=(cmd,value=false)=>{
    if(value){
        document.execCommand(cmd,false,value);
    }else{
        document.execCommand(cmd);
    };
};
const handleAddLink=()=>{
    const url=prompt('Enter the URL');
    formatDoc('createlink',url);
};

let content=document.getElementById('content');
content.addEventListener('mouseenter',()=>{
    let anchors=document.querySelectorAll('a');

    anchors.forEach((anchor)=>{
        anchor.addEventListener('mouseenter',(e)=>{
            anchor.setAttribute("target","_blank")
            content.setAttribute("contentEditable","false")
        })
            anchor.addEventListener('mouseleave',(e)=>{
            content.setAttribute('contentEditable','true')
        })
    })   
})
let fileName=document.getElementById("file-name")
const handleFileExport=(value)=>{
    if(value==='new'){
        content.innerHTML="";
        fileName.value="File Name"

    }
    if(value==='pdf'){
        html2pdf(content).save(fileName.value)
    }
    if(value==='text'){
        const extractedText=content.innerHTML;
        const blob= new Blob([extractedText]);
        const url=URL.createObjectURL(blob);
        const a=document.createElement('a');
        a.href=url;
        a.download=fileName.value+'.txt';
        a.click();
    }
}

let active=false;
let showCode=document.getElementById('show-code');
showCode.addEventListener('click',()=>{
    active=!active;
    showCode.dataset.active=active;
    if(active){
        content.textContent=content.innerHTML;
        content.setAttribute('contentEditable','false')
    }else{
        content.innerHTML=content.textContent;
        content.setAttribute('contentEditable','true')
    }
})