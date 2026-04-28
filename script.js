let notices = JSON.parse(localStorage.getItem("notices")) || []


function addNotice() {

let title = document.getElementById("title").value

let desc = document.getElementById("desc").value

let year = document.getElementById("year").value

let date = document.getElementById("date").value


let notice = {

title,

desc,

year,

date

}


notices.push(notice)


localStorage.setItem("notices", JSON.stringify(notices))


alert("Notice Added Successfully")


document.getElementById("title").value = ""

document.getElementById("desc").value = ""

}


function showNotices(selectedYear) {

let table = document.getElementById("noticeTable")


table.innerHTML = `

<tr>

<th>Title</th>

<th>Description</th>

<th>Date</th>

</tr>

`


let notices = JSON.parse(localStorage.getItem("notices")) || []


notices.forEach(n => {

if(n.year == selectedYear){

table.innerHTML +=

`

<tr>

<td>${n.title}</td>

<td>${n.desc}</td>

<td>${n.date}</td>

</tr>

`

}

})

}

