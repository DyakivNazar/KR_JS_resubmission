async function post_details(postId) {
    url.pathname = `/posts/${postId}`;
    let posts = await fetch(url)
        .then(value => value.json());

    let wrapp_post = document.getElementById('wrapp_post');
    for (let [keyPost, post] of Object.entries(posts)) {
        let p = document.createElement('p');
        p.innerText = `${keyPost}: ${post}`;

        wrapp_post.appendChild(p);
    }

    url.pathname = `/posts/${postId}/comments`;
    let comments = await fetch(url)
        .then(value => value.json());

    let wrapp_comments = document.getElementById('wrapp_comments');
    for (const comment of comments) {

        let div_comment = document.createElement('div');
        div_comment.classList.add('div_comment');

        let h3 = document.createElement('h3');
        let h4 = document.createElement('h4');
        let p = document.createElement('p');
        h3.innerText = `email: ${comment.email}`;
        h4.innerText = comment.name;
        p.innerText = comment.body;

        div_comment.append(h3, h4, p);
        wrapp_comments.appendChild(div_comment);
    }
}

let url = new URL('https://jsonplaceholder.typicode.com');

const currentUrl = new URL(location.href);
const postId = currentUrl.searchParams.get('postId');

post_details(postId);
