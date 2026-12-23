load('config.js');
function execute(key, page) {
    let response = fetch(BASE_URL + '/frontend/search/search', {
        method: "POST",
        headers: {
            "Content-Type": "application/x-www-form-urlencoded; charset=UTF-8"
        },
        body: {
            search: key,
            type: "0"
        }
    });
    if (response.ok) {
        let doc = response.html();
        let data = [];

        doc.select('li').forEach(e => {
            let a = e.select('a').first();
            if (!a) return;
            let nameEl = e.select('.search_info .name').first();
            let coverEl = e.select('.search_avatar img').first();
            let ps = e.select('.search_info p');
            let chap = ps.size() > 0 ? ps.last().text().trim() : '';

            data.push({
                name: nameEl ? nameEl.text().trim() : '',
                link: a.attr('href'),
                cover: coverEl ? coverEl.attr('src') : '',
                host: BASE_URL,
                description: chap,
            });
        });

        return Response.success(data, '');
    }
    return null;
}