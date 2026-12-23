load('config.js');
function execute(url) {
    let response = fetch(url);
    if (!response.ok) return null;

    let doc = response.html();

    let author = '';
    let authorEl = doc.select('.list-info li.author .col-xs-9').first();
    if (authorEl) author = authorEl.text().trim();

    let ongoing = false;
    let statusEl = doc.select('.list-info li.status .col-xs-9').first();
    if (statusEl) {
        ongoing = statusEl.text().trim().toLowerCase().indexOf('hoàn thành') < 0;
    }

    let genres = [];
    doc.select('.list01 li a').forEach(a => {
        genres.push({
            title: a.text().trim(),
            input: BASE_URL + a.attr('href'),
            script: 'gen.js',
        });
    });

    return Response.success({
        name: doc.select('.book_other h1').text().trim(),
        cover: doc.select('.book_avatar img').first().attr('src'),
        author: author,
        description: doc.select('.story-detail-info').first().html(),
        host: BASE_URL,
        ongoing: ongoing,
        genres: genres,
    });
}