let cgroupid = JSON.parse(localStorage.getItem("cgroupid"))

console.log("cgroupid is", cgroupid)
function rollgroup(button, groupid) {
  let cgroup = JSON.parse(localStorage.getItem("allgroups"))[groupid]
  const itemslist = cgroup.groupitems
  if (!button) return;

  button.addEventListener('click', e => {
        let max = itemslist.length;
        let min = 0;
        let index = Math.floor(Math.random() * (max - min) + min);
        console.log(itemslist[index]);
        let result = itemslist[index];


        /* const resultdiv = document.getElementById("resultdiv") 
        resultdiv.textContent = result
        document.body.appendChild(resultdiv) */

        //create new div showing result
        console.log("alksdjflaksdj")
        const resultwindow = document.createElement("div")
        resultwindow.textContent = result;
        resultwindow.id = "resultwindow"
        resultwindow.append(document.createElement("br"))
        resultwindow.append(document.createElement("br"))

        //create ok button
        const resultokbutton = document.createElement("div")
        resultokbutton.classList.add("btn")
        resultokbutton.id = "resultokbutton"
        resultokbutton.textContent = "ok"
        resultwindow.append(resultokbutton)

        //close window on ok button click
        resultokbutton.addEventListener('click', e =>{
          resultwindow.remove()
        })
        document.body.appendChild(resultwindow)


    })
}

function deletegroup (button, groupid){
  if (!button) return;

  button.addEventListener('click', e => {
    let callgroups = JSON.parse(localStorage.getItem("allgroups")).slice()
    if (callgroups.length>1){
        callgroups.splice(groupid,groupid)     
    }
    else{
        callgroups = []
    }
    
    localStorage.setItem("allgroups", JSON.stringify(callgroups));
    window.location.href = "./index.html"
  })
}

function editgroup (button, groupid){
  if (!button) return;
  let cgroup = JSON.parse(localStorage.getItem("allgroups"))[groupid]
  const itemslist = cgroup.groupitems
  let itemsliststr = ""
  for (const item of itemslist){
    itemsliststr = itemsliststr.concat(item)
    itemsliststr = itemsliststr.concat(",")
  }
  itemsliststr = itemsliststr.substring(0, itemsliststr.length-1)
 //console.log(itemsliststr)

  button.addEventListener('click', e => {
    //create new div asking for group name & group items
    const creategroupwindow = document.createElement("div")
    creategroupwindow.textContent = "edit group"
    creategroupwindow.id = "creategroupwindow"
    creategroupwindow.append(document.createElement("br"))
    creategroupwindow.append(document.createElement("br"))

    //create group name input
    const groupnameinput = document.createElement("input")
    groupnameinput.type = "text"
    groupnameinput.id = "groupnameinput"
    groupnameinput.value = cgroup.groupname
    creategroupwindow.append(groupnameinput)
    creategroupwindow.append(document.createElement("br"))

    //create group item adder
    const groupadditem = document.createElement("input")
    groupadditem.type = "text"
    groupadditem.id = "groupnameinput"
    groupadditem.value = itemsliststr
    creategroupwindow.append(groupadditem)
    creategroupwindow.append(document.createElement("br"))
    creategroupwindow.append(document.createElement("br"))

    //create cancel button
    const cancelbutton = document.createElement("div")
    cancelbutton.classList.add("btn")
    cancelbutton.id = "cancelbutton"
    cancelbutton.textContent = "cancel"
    creategroupwindow.append(cancelbutton)

    //create ok button
    const okbutton = document.createElement("div")
    okbutton.classList.add("btn")
    okbutton.id = "okbutton"
    okbutton.textContent = "ok"
    creategroupwindow.append(okbutton)

    document.body.appendChild(creategroupwindow)

    //close window on cancel button click
    cancelbutton.addEventListener('click', e =>{
      creategroupwindow.remove()
    })

    //add new group to list and close window on ok button click
    okbutton.addEventListener('click', e =>{
      if (groupnameinput.value && groupadditem.value){
        creategroupwindow.remove()
        const newgroupname = groupnameinput.value
        const newgroupitems = (groupadditem.value).split(",")
        
        
        const newgroup = {groupname: newgroupname, groupitems:newgroupitems}
        let callgroups = JSON.parse(localStorage.getItem("allgroups"))
        callgroups[groupid] = newgroup
        
        localStorage.setItem("allgroups", JSON.stringify(callgroups));
        window.location.href = "./group.html"
      }
    })
    
  })
}

const rollgroupbutton = document.getElementById("rollbutton")
const deletegroupbutton = document.getElementById("deletegroupbutton")
const editgroupbutton = document.getElementById("editgroupbutton")

rollgroup(rollgroupbutton,cgroupid)
deletegroup(deletegroupbutton, cgroupid)
editgroup(editgroupbutton, cgroupid)


  