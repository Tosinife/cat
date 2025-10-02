//alert("connect")

// axios.get(`https://catfact.ninja/facts`)
// .then(res =>{
  
// })

axios.get('https://catfact.ninja/facts')
.then(res=>{
    console.log(res.data.data)
})

axios.get('https://catfact.ninja/breeds')
.then(res=>{
    console.log(res.data.data)
})


const factsContainer= document.querySelector(".container")
const bodyEl= document.body
const prevBtn= document.getElementById("prevBtn")
const nextBtn= document.getElementById("nextBtn")
const breedsContainer= document.querySelector(".container2")
const backBtn= document.getElementById("backBtn")
const forwardBtn= document.getElementById("forwardBtn")
const homefacts= document.getElementById("homefacts")
const homebreeds= document.getElementById("homeBreeds")
const span1= document.getElementById("span1")
const span2= document.getElementById("span2")

async function renderFacts(pageNum){
       const res = await axios.get(`https://catfact.ninja/facts?page=${pageNum}`)
       const facts = res.data.data

       factsContainer.innerHTML=""

        for (let fact of facts){
            const factData= document.createElement("DIV")
            const p= document.createElement("p")
            p.textContent= fact.fact

            factData.append(p)

            factsContainer.append(factData)
        }
}

let page =1

renderFacts()

nextBtn.addEventListener("click", async()=>{
    page += 1

    //const facts =  (page)
    renderFacts(page)
})

prevBtn.addEventListener("click", async()=>{
     page -= 1

    //const facts = (page)
    renderFacts(page)
})

async function renderBreeds(numPage){
    const res = await axios.get(`https://catfact.ninja/breeds?page=${numPage}`)
    const breeds = res.data.data

    //console.log(breeds);
    

    breedsContainer.innerHTML=""

    for(let breed of breeds){


        const breedData= document.createElement("DIV")
        const h3= document.createElement("h3")
        const h4= document.createElement("h4")
        const h5= document.createElement("h5")
        const h6= document.createElement("h6")
        const span= document.createElement("SPAN")

        h3.textContent= breed.breed
        h4.textContent= breed.country
        h5.textContent= breed.origin
        h6.textContent= breed.pattern
        span.textContent= breed.coat

        breedData.append(h3)
        breedData.append(h4)
        breedData.append(h5)
        breedData.append(h6)
        breedData.append(span)
        breedsContainer.append(breedData)
    }
}

let pager =1
renderBreeds()

forwardBtn.addEventListener("click", async()=>{
    pager += 1

    //const facts =  (page2)
    renderBreeds(pager)
})

backBtn.addEventListener("click", async()=>{
     pager -= 1

    //const facts = (page2)
    renderBreeds(pager)
})


homefacts.addEventListener("click", ()=>{
    span1.hidden=false
    span2.hidden=true
})

homebreeds.addEventListener("click", ()=>{
    span2.hidden=false
    span1.hidden=true
})