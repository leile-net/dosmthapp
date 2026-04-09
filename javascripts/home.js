import fs from "fs";
import path from "path";

const allgroups = []
const defaultbgcolor ="rgb(246, 237, 255)"
const defaultbgcolor_hex = "#f6edff"
const defaultfontcolor = "rgb(37, 11, 64)"
const defaultfontcolor_hex = "#250b40"

const creatgroupbutton = document.getElementById("creategroupbutton")
const settingsbutton = document.getElementById("homesettings")

function addSafeNavigation(button, url, id) {
  if (!button) return;

  button.addEventListener('click', e => {
   

    e.preventDefault();
    setTimeout(() => (window.location.href = url), 100);
  });
}

function creategroup(button) {
  if (!button) return;

  button.addEventListener('click', e => {
    //create new div asking for group name & group items
    const creategroupwindow = document.createElement("div")
    creategroupwindow.textContent = "create a group"
    creategroupwindow.id = "creategroupwindow"
    creategroupwindow.append(document.createElement("br"))
    creategroupwindow.append(document.createElement("br"))

    //create group name input
    const groupnameinput = document.createElement("input")
    groupnameinput.type = "text"
    groupnameinput.id = "groupnameinput"
    groupnameinput.placeholder = "Group name"
    creategroupwindow.append(groupnameinput)
    creategroupwindow.append(document.createElement("br"))

    //create group item adder
    const groupadditem = document.createElement("input")
    groupadditem.type = "text"
    groupadditem.id = "groupnameinput"
    groupadditem.placeholder = "Items (list, stuff, here)"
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
    button.disabled = true

    //close window on cancel button click
    cancelbutton.addEventListener('click', e =>{
      creategroupwindow.remove()
      button.disabled = false
    })

    //add new group to list and close window on ok button click
    okbutton.addEventListener('click', e =>{
      if (groupnameinput.value && groupadditem.value){
        creategroupwindow.remove()
        const newgroupname = groupnameinput.value
        const newgroupitems = (groupadditem.value).split(",")
        
        
        const newgroup = {groupname: newgroupname, groupitems:newgroupitems}

        //add new group to all groups
        allgroups.push(newgroup)
        for (const group of allgroups){
          console.log(group.groupname)
        }
        if (!JSON.parse(localStorage.getItem("allgroups"))) {
            localStorage.setItem("allgroups", JSON.stringify(allgroups));
        }
        else{
          localStorage.setItem("allgroups", JSON.stringify(JSON.parse(localStorage.getItem("allgroups")).concat(allgroups)));
        }
        window.location.href = "index.html"
        button.disabled = false

      }
    })
    
  });
}

function createhomegroupbuttons(){
  if (!JSON.parse(localStorage.getItem("allgroups"))) return;

  let allgroups = JSON.parse(localStorage.getItem("allgroups"))
  if (allgroups.length>0){
    for (let i = 0; i < allgroups.length; i++) {
      let cgroup = allgroups[i]
      const newbtn = document.createElement("div")
      newbtn.classList.add("btn")
      newbtn.id = String(i)
      newbtn.textContent = cgroup.groupname
      //newbtn.style.fontSize = "12px"


      newbtn.addEventListener('click', e => {
        localStorage.setItem("cgroupid", JSON.stringify(i));
        //window.location.href = path.join( "..", "group.html")
        //window.location.href = new URL('../group.html', window.location.href).href;
        
        window.location.href = './group.html';
        //alert("OOGA BOOGA")
       
      })
      document.body.appendChild(newbtn)
      document.body.appendChild(document.createElement("br"))
      document.body.appendChild(document.createElement("br"))


  }
  }
  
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

function settings(button){
  if (!button) return;

  button.addEventListener('click', e => {
    //create new div for settings window
    const settingswindow = document.createElement("div")
    settingswindow.textContent = "settings"
    settingswindow.id = "settingswindow"
    settingswindow.draggable = "true"
    settingswindow.append(document.createElement("br"))

    //create bgcolor  input
    const bgcolorinput = document.createElement("input")
    bgcolorinput.type = "color"
    bgcolorinput.id = "bgcolorinput"
    
    bgcolorinput.value = JSON.parse(localStorage.getItem("bgcolor"))
    if (bgcolorinput.value == "#000000"){
      bgcolorinput.value = defaultbgcolor_hex
    }
    const bgcolorinputlabel = document.createElement("label")
    bgcolorinputlabel.for = "bgcolorinput"
    bgcolorinputlabel.textContent = " select a bg color"

    //reset bg color button
    const resetbgcolorbtn = document.createElement("div")
    resetbgcolorbtn.classList.add("btn")
    resetbgcolorbtn.textContent = "reset bg color"

    //create font color input
    const fontcolorinput = document.createElement("input")
    fontcolorinput.type = "color"
    fontcolorinput.id = "fontcolorinput"
   
    fontcolorinput.value = JSON.parse(localStorage.getItem("fontcolor"))
     if (fontcolorinput.value == "#000000"){
      fontcolorinput.value = defaultfontcolor_hex
    }

    const fontcolorinputlabel = document.createElement("label")
    fontcolorinputlabel.for = "bgcolorinput"
    fontcolorinputlabel.textContent = " select a font color"
    

    //reset font color button
    const resetfontcolorbtn = document.createElement("div")
    resetfontcolorbtn.classList.add("btn")
    resetfontcolorbtn.textContent = "reset font color"

    //add settings elements to window
    settingswindow.append(document.createElement("br"))

    settingswindow.append(bgcolorinput)
    settingswindow.append(bgcolorinputlabel)
    settingswindow.append(document.createElement("br"))

    settingswindow.append(resetbgcolorbtn)
    
    settingswindow.append(document.createElement("br"))
    settingswindow.append(document.createElement("br"))



    settingswindow.append(fontcolorinput)
    settingswindow.append(fontcolorinputlabel)
    settingswindow.append(document.createElement("br"))

    settingswindow.append(resetfontcolorbtn)

    settingswindow.append(document.createElement("br"))
    settingswindow.append(document.createElement("br"))


    //create cancel button
    const cancelbutton = document.createElement("div")
    cancelbutton.classList.add("btn")
    cancelbutton.id = "settingscancelbutton"
    cancelbutton.textContent = "cancel"
    settingswindow.append(cancelbutton)

    //create ok button
    const okbutton = document.createElement("div")
    okbutton.classList.add("btn")
    okbutton.id = "settingsokbutton"
    okbutton.textContent = "ok"
    settingswindow.append(okbutton)

    
    document.body.appendChild(settingswindow)
    button.disabled = true

    //reset bg color on btn click
    resetbgcolorbtn.addEventListener('click', e =>{
        bgcolorinput.value = defaultbgcolor_hex
    })

    //reset font color on btn click
    resetfontcolorbtn.addEventListener('click', e =>{
        fontcolorinput.value = defaultfontcolor_hex
    })

    //close window on cancel button click
    settingscancelbutton.addEventListener('click', e =>{
      settingswindow.remove()
      button.disabled = false
    })

    //settings ok
    settingsokbutton.addEventListener('click', e =>{
      if (bgcolorinput.value != "black" && fontcolorinput.value != "black"){

        //set bg color
        const newbgcolor = bgcolorinput.value
        localStorage.setItem("bgcolor", JSON.stringify(newbgcolor));
        
        //set font color
        const newfontcolor = fontcolorinput.value
        localStorage.setItem("fontcolor", JSON.stringify(newfontcolor));

        window.location.href = "index.html"
        button.disabled = false

      }
    })
    
  })
}


aes()
creategroup(creategroupbutton)
createhomegroupbuttons()
settings(settingsbutton)
