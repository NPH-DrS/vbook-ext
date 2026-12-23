load('config.js');
// Script dùng chung cho mọi trang danh sách có phân trang dạng /duong-dan/trang-N
// (tab trang chủ, thể loại, thể loại từ trang chi tiết...)
function execute(url, page) {
    if (!page) page = '1';

    let currentPage = parseInt(page);
    let requestUrl = url;
    if (currentPage > 1) {
        requestUrl = url + '/trang-' + currentPage;
    }

    let response = fetch(requestUrl);
    if (!response.ok) return null;

    let doc = response.html();
    let data = [];

    doc.select('.list_grid.grid li').forEach(e => {
        let linkEl = e.select('.book_avatar a').first();
        let titleEl = e.select('.book_name h3 a').first();
        if (!linkEl || !titleEl) return;
        let coverEl = e.select('.book_avatar img').first();
        let cover = coverEl ? coverEl.attr('src') : '';
        let chapEl = e.select('.last_chapter a').first();

        data.push({
            name: titleEl.text().trim(),
            link: BASE_URL + linkEl.attr('href'),
            cover: cover,
            host: BASE_URL,
            description: chapEl ? chapEl.text().trim() : '',
        });
    });

    // Phát hiện trang kế tiếp thông qua .page_redirect (link chứa /trang-<số>)
    let next = '';
    let nextPage = currentPage + 1;
    doc.select('.page_redirect a').forEach(a => {
        let href = a.attr('href');
        if (href && href.indexOf('/trang-' + nextPage) >= 0) {
            next = nextPage.toString();
        }
    });

    return Response.success(data, next);
}