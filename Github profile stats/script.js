const api = 'https://api.github.com/users';
const imgElem=document.querySelector('.userImg');
const nameElem=document.querySelector('.name');
const usernameElem=document.querySelector('.username');
const followerElem=document.querySelector('.followers');
const followingElem=document.querySelector('.following');
const companyElem=document.querySelector('.company');
const locationElem=document.querySelector('.location');
const dataInput=document.querySelector('.dataInput');
const findBtn=document.querySelector('.findBtn');
const errorElem=document.querySelector('.error');
let response;
let data;
let repoResponse;
let repoData;   
findBtn.addEventListener('click',()=>{
    const username = dataInput.value.trim(); 
    
    
    if(username.length > 0){
        getData(username);
    }else{
        errorElem.textContent = "Could not find user.";
    }
});

async function getData(username) {

     response = await fetch(api + '/' + username);
     data = await response.json();
     repoResponse = await fetch(api + '/' + username + '/repos');
     repoData = await repoResponse.json();
     if(response.status === 404 && repoResponse.status === 404){
        errorElem.textContent = "Could not find user.";
        dataInput.value = "";
        errorElem.textContent = "";
        return;
     }else{
        errorElem.textContent = "";
     }
     displayData();
}
async function displayData() {

    
const repoListElem = document.querySelector('.repoList');
    repoData.forEach(repo => {
        repoListElem.style.display = 'block';
        
        const listItem = document.createElement('li');
        listItem.innerHTML=`
            <div class='repoItem'>
            <h3> Username : ${repo?.owner?.login}</h3>
                <h3>title : ${repo?.name}</h3>
                <div class="repoStats">
                    <h4>${repo?.stargazers_count} Stars</h4>
                    <h4>${repo?.forks_count} Forks</h4>
                </div>
                <p>Language: ${repo?.language || "Not specified"}</p>
                <strong>Description: ${repo?.description || "No description available"}</strong>
                <a href="${repo?.html_url}" target="_blank" class="btn">View Repository</a>
            </div>
        `;
        // const repoDiv = document.createElement('a');
        // repoDiv.textContent = repo.name;
        // listItem.appendChild(repoDiv);
        repoListElem.appendChild(listItem);        
    });
    imgElem.style.display = 'block';
    imgElem.src = data?.avatar_url;
    nameElem.textContent=`${data?.name}`;
    usernameElem.textContent=`${data?.login}`;
    followerElem.textContent=`${data?.followers} Followers`;
    followingElem.textContent=`${data?.following} Following`;
    companyElem.textContent = `Company: ${data?.company ? data.company : "Not specified"}`;
    locationElem.textContent=` Location: ${data?.location}`;
    console.log(data);


}

// getData();
