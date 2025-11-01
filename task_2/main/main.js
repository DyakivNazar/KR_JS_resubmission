async function users() {
    let url = new URL('https://jsonplaceholder.typicode.com');
    url.pathname = '/users';

    let users = await fetch(url)
        .then(value => value.json());

    let wrapp_users = document.getElementById('wrapp_users');

    for (let user of users) {

        let div_user = document.createElement('div');
        div_user.className = 'div_user';

        for (const userKey in user) {
            let p = document.createElement('p');
            if (userKey === 'id' || userKey === 'name') {
                p.innerText = `${userKey}: ${user[userKey]}`;
                div_user.appendChild(p);
            }
        }

        let a = document.createElement('a');
        a.textContent = `Детальна інфорація про користувача`;
        let user_det = new URL('../user_details/user_details.html', location.href)
        user_det.searchParams.set('userId', user.id);
        a.href = user_det;

        div_user.appendChild(a);

        wrapp_users.appendChild(div_user);
    }
}

users();