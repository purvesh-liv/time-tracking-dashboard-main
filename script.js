const daily = document.getElementById("daily")
const weekly = document.getElementById("weekly");
const monthly = document.getElementById("monthly");
const all_cards = document.querySelectorAll(".card")


let dashboardData;
async function getData(){
     try {
       const response = await fetch("/data.json");

       if (!response.ok) {
         throw new Error(`HTTP error! status: ${response.status}`);
       }
       const data = await response.json();
       //console.log(data);
       return data;

     } catch (error) {
       console.error("Failed to fetch data:", error);
     }
}

daily.addEventListener("click", () => {
     updateDashboard("daily");
});

weekly.addEventListener("click", () => {
  updateDashboard("weekly");
});

monthly.addEventListener("click", () => {
  updateDashboard("monthly");
});

getData().then(data =>{
    dashboardData = data

    console.log(dashboardData);
    console.log(dashboardData.title);
    
})

function updateDashboard(timeframe){
    if(timeframe ==="daily"){
        label = "yesterday"
    }
    if(timeframe === "weekly"){
        label = "last week";
    }
    if(timeframe === "monthly"){
        label = "last month";
    };
          all_cards.forEach(card => {
          
            const activity = card.dataset.card;
            const hour = card.querySelector(".hour");
            const previous = card.querySelector(".previous-hour");
            
            
            let found = dashboardData.find((item) => {
              return item.title.toLowerCase() === activity;
                
            });
            if (found){
                 const hour = card.querySelector(".hour");
                 const previous = card.querySelector(".previous-hour");
                
                 hour.textContent =` ${found.timeframes[timeframe].current}hrs`;
                 previous.textContent = ` ${label}-${found.timeframes[timeframe].previous}`;
                 
                }
          });
          
        
}
