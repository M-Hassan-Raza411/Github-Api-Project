const api = 'https://api.github.com/users';
const imgElem = document.querySelector('.userImg');
const nameElem = document.querySelector('.name');
const usernameElem = document.querySelector('.username');
const followerElem = document.querySelector('.followers');
const followingElem = document.querySelector('.following');
const companyElem = document.querySelector('.company');
const locationElem = document.querySelector('.location');
const dataInput = document.querySelector('.dataInput');
const findBtn = document.querySelector('.findBtn');
const errorElem = document.querySelector('.error');
const repoListElem = document.querySelector('.repoList');

function setError(message) {
  errorElem.textContent = message;
}

function resetProfile() {
  imgElem.style.display = 'none';
  nameElem.textContent = 'Search a GitHub user';
  usernameElem.textContent = 'Type a username to see profile stats';
  followerElem.textContent = '0 Followers';
  followingElem.textContent = '0 Following';
  companyElem.textContent = 'Company: Not specified';
  locationElem.textContent = 'Location: Not specified';
  repoListElem.innerHTML = '';
}

function renderRepos(repos) {
  repoListElem.innerHTML = '';

  if (!repos.length) {
    repoListElem.innerHTML = '<li class="empty-state">This user has no public repositories yet.</li>';
    return;
  }

  repos.forEach((repo) => {
    const listItem = document.createElement('li');
    listItem.className = 'repo-card';
    listItem.innerHTML = `
      <div class="repoItem">
        <div>
          <p class="repo-owner">${repo?.owner?.login || 'Unknown user'}</p>
          <h3>${repo?.name || 'Untitled repository'}</h3>
        </div>
        <div class="repoStats">
          <span>${repo?.stargazers_count || 0} ★</span>
          <span>${repo?.forks_count || 0} Forks</span>
        </div>
        <p class="repo-language">${repo?.language ? 'Language: ' + repo.language : 'Language: Not specified'}</p>
        <p class="repo-description">${repo?.description || 'No description available for this repository.'}</p>
        <a href="${repo?.html_url || '#'}" target="_blank" rel="noreferrer" class="btn">View Repository</a>
      </div>
    `;
    repoListElem.appendChild(listItem);
  });
}

async function getData(username) {
  setError('');
  resetProfile();

  try {
    const [userResponse, repoResponse] = await Promise.all([
      fetch(`${api}/${username}`),
      fetch(`${api}/${username}/repos`)
    ]);

    if (!userResponse.ok || !repoResponse.ok) {
      setError('Could not find that GitHub user.');
      dataInput.value = '';
      return;
    }

    const data = await userResponse.json();
    const repoData = await repoResponse.json();

    imgElem.style.display = 'block';
    imgElem.src = data?.avatar_url || 'https://github.githubassets.com/images/modules/logos_page/GitHub-Mark.png';
    nameElem.textContent = data?.name || data?.login || 'GitHub User';
    usernameElem.textContent = data?.login ? `@${data.login}` : 'Unknown user';
    followerElem.textContent = `${data?.followers ?? 0} Followers`;
    followingElem.textContent = `${data?.following ?? 0} Following`;
    companyElem.textContent = `Company: ${data?.company || 'Not specified'}`;
    locationElem.textContent = `Location: ${data?.location || 'Not specified'}`;

    renderRepos(repoData || []);
  } catch (error) {
    setError('Something went wrong while loading GitHub data.');
    console.error(error);
  }
}

findBtn.addEventListener('click', () => {
  const username = dataInput.value.trim();

  if (!username) {
    setError('Please enter a GitHub username.');
    return;
  }

  getData(username);
});

dataInput.addEventListener('keydown', (event) => {
  if (event.key === 'Enter') {
    event.preventDefault();
    findBtn.click();
  }
});

resetProfile();
