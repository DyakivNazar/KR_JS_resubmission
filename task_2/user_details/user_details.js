async function user_info_details(userId) {
    url.pathname = `/users/${userId}`;

    let users = await fetch(url)
        .then(value => value.json());

    let div_user = document.getElementById('wrapp_user');

    for (let [keyuser, user] of Object.entries(users)) {

        let p = document.createElement('p');
        if (typeof user === 'object') {
            let div_obj = document.createElement('div');
            let title = document.createElement('p');
            title.innerText = `${keyuser}:`;

            let ul = document.createElement('ul');
            let obj = user;

            for (const [key, value] of Object.entries(obj)) {
                let li_obj = document.createElement('li');

                if (typeof value === 'object') {

                    let titleUl = document.createElement('ul');
                    titleUl.innerText = `${key}:`;

                    for (const [keyV, valueV] of Object.entries(value)) {
                        let li_obj_v = document.createElement('li');
                        li_obj_v.innerText = `${keyV}: ${valueV}`;
                        titleUl.appendChild(li_obj_v);
                        li_obj.appendChild(titleUl);

                    }
                } else {
                    li_obj.innerText = `${key}: ${value}`;
                }
                ul.append(li_obj);
            }

            div_obj.append(title, ul);
            div_user.appendChild(div_obj);
        } else {

            p.innerText = `${keyuser}: ${user}`;
            div_user.appendChild(p);
        }
    }
}

async function user_post_details(userId) {
    url.pathname = `/users/${userId}/posts`;
    let posts = await fetch(url)
        .then(value => value.json());

    let wrapp_posts = document.getElementById('wrapp_posts');
    for (let post of posts) {
        let div_post = document.createElement('div');
        div_post.className = 'div_post';

        let h2 = document.createElement('h2');
        let p = document.createElement('p');
        h2.innerText = post.title;
        p.innerText = post.body;
        div_post.append(h2);

        let a = document.createElement('a');
        a.textContent = `Детальна інфорація про пост`;
        let post_det = new URL('../post_details/post_details.html', location.href)
        post_det.searchParams.set('postId', post.id);
        a.href = post_det;

        div_post.append(a);

        wrapp_posts.appendChild(div_post);
    }
}
let url = new URL('https://jsonplaceholder.typicode.com');

const currentUrl = new URL(location.href);
const userId = currentUrl.searchParams.get('userId');

user_info_details(userId);

let post_user = document.getElementById('post_user');

post_user.onclick = () => {
    user_post_details(userId)
    post_user.remove();
}