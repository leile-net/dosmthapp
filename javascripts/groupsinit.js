let cgroupid = JSON.parse(localStorage.getItem("cgroupid"))

function groupheaderinit(groupid){
    let cgroup = JSON.parse(localStorage.getItem("allgroups"))[groupid]
    const grouppgheader = document.getElementById("grouppgheader")
    grouppgheader.textContent = cgroup.groupname
}

function addgroupcontent(groupid){
    const groupcontentdiv = document.getElementById("groupcontent")
    let cgroup = JSON.parse(localStorage.getItem("allgroups"))[groupid]
    const itemslist = cgroup.groupitems

    let groupcontenttext = ""
    for (const item of itemslist){
          groupcontenttext = groupcontenttext.concat(item)
          groupcontenttext = groupcontenttext.concat(', ')

    }
    groupcontentdiv.style.maxWidth = "60%"
    groupcontentdiv.style.margin = "auto"

    groupcontentdiv.innerHTML = groupcontenttext.substring(0, groupcontenttext.length-2)
}

function groupsinit(groupid){
    groupheaderinit(groupid)
    addgroupcontent(groupid)
    if (!JSON.parse(localStorage.getItem("bgcolor"))) {
        localStorage.setItem("bgcolor", JSON.stringify(defaultbgcolor));
        console.log(bgcolor)
    }
    let bgcolor = JSON.parse(localStorage.getItem("bgcolor"))
    document.body.style.backgroundColor = bgcolor
}

function aes(){

  //bg color
  if ((localStorage.getItem("bgcolor")) == null) {
        localStorage.setItem("bgcolor", JSON.stringify(defaultbgcolor));
  }
  let bgcolor = JSON.parse(localStorage.getItem("bgcolor"))
  document.body.style.backgroundColor = bgcolor

  //font color
  if ((localStorage.getItem("fontcolor")) == null) {
        localStorage.setItem("fontcolor", JSON.stringify(defaultfontcolor));
  }
  let fontcolor = JSON.parse(localStorage.getItem("fontcolor"))
  document.body.style.color = fontcolor


  
}

const defaultbgcolor = "rgb(246, 237, 255)";
groupsinit(cgroupid)
aes()
//export { groupheaderinit, addgroupcontent, groupsinit };


